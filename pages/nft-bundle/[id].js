import { equalTo, onValue, orderByChild, query, ref } from 'firebase/database';
import { isArray, isObject } from 'lodash';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import AuctionBidFeed from '../../components/AuctionBidFeed';
import AuctionTimer from '../../components/AuctionTimer';
import NftBidTrack from '../../components/NftBidTrack';
import PlaceBidButton from '../../components/PlaceBidButton';
import VoneHeader from '../../components/VoneHeader';
import VoneFooter from '../../components/VoneFooter';
import { db } from '../../firebase';
import { fetchNFTByID } from '../../src/services/nft';
import {
  changeOwnerByIdAPI,
  setVaultDataIntoContractAPI,
} from '../../src/services/backendServices';
import { checkAuctionStage, getEthToDollarPrice } from '../../src/utils/helper';
import Web3 from 'web3';
import { vault721Abi } from '../../blockChainAssets/abi1/vault721';
import { erc1155 } from '../../blockChainAssets/abi1/erc1155';
import { erc721 } from '../../blockChainAssets/abi1/erc721';
import moment from 'moment';
import { fetchNftBundleById } from '../../src/services/bundle';
import { Pagination } from 'antd';
import { bundleApproveHelperFunc } from '../../src/utils/helper/bundleApproveHelper';

const NftBundleDetail = (props) => {
  const { address, walletAmount } = props;
  const [nftDataObj, setNftDataObj] = useState(false);
  const [eventDetail, setEventDetail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nftBundleId, setNftBundleId] = useState(false);
  const [nftBundleDataState, setNftBundleDataState] = useState({});
  const [liveEthPriceInDollar, setLiveEthPriceInDollar] = useState(false);
  const [approveVisible, setApproveVisible] = useState(false);
  const [claimBtnVisible, setClaimBtnVisible] = useState(false);
  const [winnerData, setWinnerData] = useState(false);
  const [auctionStage, setAuctionStage] = useState('');
  const [approvalLoading, setApprovalLoading] = useState({
    loading: false,
    message: '',
  });
  const [claimLoading, setClaimLoading] = useState({
    loading: false,
    message: '',
  });
  const [bidData, setBidData] = useState(false);
  const [auctionNotStarted, setAuctionNotStarted] = useState(false);
  const router = useRouter();
  const { id, event, contractAddress } = router.query;

  //------------
  const [nftArrayState, setNftArrayState] = useState([]);
  //------------
  useEffect(() => {
    id && fetchNftBundleByEventNameFunc(id);
  }, [id]);

  useEffect(() => {
    if (eventDetail && nftBundleId) {
      setAuctionNotStarted(
        moment(eventDetail.event_auction_start).isAfter(
          moment(new Date()).format()
        )
      );
      nftBundleId && fetchActiveBidsByNftBundleIdFunc(nftBundleId);
    }
  }, [eventDetail, nftBundleId]);

  const fetchActiveBidsByNftBundleIdFunc = async (nftBundleId) => {
    try {
      const nftRef = ref(db, `bundles/${nftBundleId}/active_bids`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        data && setBidData(data);
      });
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      convertEthToDollar();
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    let auctionInterval;
    if (nftBundleId && eventDetail) {
      let stage;
      auctionInterval = setInterval(() => {
        stage = checkAuctionStage(
          eventDetail.event_auction_start,
          eventDetail.event_auction_end
        );
        setAuctionStage(stage);
        if (stage === 'AUCTION_ENDED') {
          setAuctionStage(stage);
          clearInterval(auctionInterval);
          checkAuctionEndOrNot(nftBundleId);
        }
      }, 1000);
    }
    return () => {
      clearInterval(auctionInterval);
    };
  }, [nftBundleId, eventDetail]);

  const checkAuctionEndOrNot = (nftBundleId) => {
    try {
      const nftRef = ref(db, `bundles/${nftBundleId}/winning_bid`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        if (data && isObject(data)) {
          setWinnerData(data);
          checkApprovedOrNot();
          checkSoldOrNot();
        } else {
          setWinnerData(false);
        }
      });
    } catch (err) {
      console.log('error', err.message);
    }
  };

  const convertEthToDollar = async () => {
    const data = await getEthToDollarPrice();
    data?.data && data?.data?.USD && setLiveEthPriceInDollar(data?.data?.USD);
  };

  //for fetch nft by event name
  const fetchNftBundleByEventNameFunc = async (id) => {
    try {
      setLoading(true);
      const nftBundleData = await fetchNftBundleById(id);
      isObject(nftBundleData) &&
        setNftBundleDataState(Object.values(nftBundleData)[0]);
      let nftPromiseArray = [];
      Object.keys(Object.values(nftBundleData)[0].nft_bundle).forEach(
        async (key) => {
          nftPromiseArray.push(
            new Promise(async (res, rej) => {
              const data = await fetchNFTByID(key);
              if (data) {
                res(Object.values(data)[0]);
              }
            })
          );
        }
      );

      Promise.all(nftPromiseArray)
        .then((nftArray) => {
          setNftArrayState(nftArray);
          if (nftArray && nftBundleData && isObject(nftBundleData)) {
            setNftBundleId(Object.keys(nftBundleData)[0]);
            setNftDataObj(nftArray[0]);
          }
          const eventRef = query(
            ref(db, 'events'),
            orderByChild(`event_name`),
            equalTo(event.trim())
          );
          onValue(eventRef, (snapshot) => {
            const data = snapshot.val();
            if (isObject(data)) {
              setEventDetail(Object.values(data)[0]);
            }
            setLoading(false);
          });
        })
        .catch((err) => {
          console.log('error', err.message);
        });
    } catch (err) {
      console.log('error', err.message);
      setLoading(false);
    }
  };

  const approveForAll = async () => {
    // try {
    //   if (typeof web3 !== 'undefined') {
    //     const web3js = new Web3(web3.currentProvider);
    //     const accounts = await ethereum.request({
    //       method: 'eth_requestAccounts',
    //     });
    //     //admin contract
    //     const adminContractAddress =
    //       process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
    //     const vault721 = new web3js.eth.Contract(
    //       erc1155,
    //       '0x88b48f654c30e99bc2e4a1559b4dcf1ad93fa656'
    //     );
    //     vault721.methods
    //       .isApprovedForAll(
    //         '0x08A487B0859ACae3922c5799D2249A8cDdC1f64A',
    //         adminContractAddress
    //       )
    //       .call()
    //       .then((response) => {
    //         console.log({ response });
    //       })
    //       .catch((err) => {
    //         reject(err);
    //         console.log(err.message);
    //       });
    //   }
    // } catch (err) {
    //   console.log('error');
    // }
    // return;
    // -----------------------
    try {
      setApprovalLoading({
        loading: true,
        message: 'Transaction is in progress.',
      });
      const approveResult = await bundleApproveHelperFunc(
        nftArrayState,
        address
      );
      if (approveResult) {
        const data = await setVaultDataIntoContractAPI({
          buyer_address: winnerData.bidder_wallet,
          bid_amount: winnerData.bid_amount,
          nftId: nftBundleId,
          tableName: 'bundles',
        });
        if (data) {
          setApprovalLoading({
            loading: true,
            message: 'Your transaction has been completed.',
          });
        } else {
          throw new Error();
        }
      } else {
        throw new Error();
      }
    } catch (err) {
      setApprovalLoading({
        loading: false,
        message: 'Your transaction has been failed try again.',
      });
      console.log('error', err?.message ?? err);
    }
  };

  const claimNFTFunc = async () => {
    try {
      let contractKeyObj = {};
      let quantityObj = {};
      let typeObj = {};

      let contractArr = [];
      let quantityArr = [];
      let typeArr = [];
      let tokenIdArr = [];
      console.log(nftArrayState[0].owner_wallet);
      nftArrayState.forEach((nft) => {
        if (contractKeyObj[nft.contract_address]) {
          contractKeyObj[nft.contract_address] = [
            ...contractKeyObj[nft.contract_address],
            nft.token_id,
          ];
          quantityObj[nft.contract_address] = [
            ...quantityObj[nft.contract_address],
            1,
          ];
        } else {
          if (nft.contractType === 'ERC721') {
            typeObj[nft.contract_address] = '721';
          } else {
            typeObj[nft.contract_address] = '1155';
          }
          contractKeyObj[nft.contract_address] = [nft.token_id];
          quantityObj[nft.contract_address] = [1];
        }
      });
      Object.keys(contractKeyObj).forEach((key) => {
        contractArr.push(key);
        quantityArr.push(quantityObj[key]);
        tokenIdArr.push(contractKeyObj[key]);
        typeArr.push(typeObj[key]);
      });
      // console.log({ contractKeyObj });
      console.log({ contractArr, quantityArr, typeArr, tokenIdArr });

      const adminContractAddress =
        process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
      if (address) {
        setClaimLoading({
          loading: true,
          message: 'Transaction is in process.',
        });
        if (typeof web3 !== 'undefined') {
          const web3js = new Web3(web3.currentProvider);
          const accounts = await ethereum.request({
            method: 'eth_requestAccounts',
          });
          let account = accounts[0];
          if (account) {
            const vault721 = new web3js.eth.Contract(
              vault721Abi,
              adminContractAddress
            );
            const nftVaultKey =
              `${contractAddress}_${nftDataObj.token_id}_${nftDataObj.owner_wallet}_${winnerData.bidder_wallet}`.toLowerCase();
            // if (nftDataObj.contractType === 'ERC1155') {
            vault721.methods
              .claimBundle(
                contractArr,
                nftArrayState[0].owner_wallet,
                tokenIdArr,
                typeArr,
                quantityArr,
                '0x00',
                2
              )
              .send({
                from: winnerData.bidder_wallet,
                value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
              })
              .then(async (res) => {
                const response = await changeOwnerByIdAPI(
                  nftBundleId,
                  winnerData.bidder_wallet
                );
                if (response.data.response_type === 'success') {
                  setApprovalLoading({
                    loading: true,
                    message: 'Your transaction has been completed.',
                  });
                } else {
                  throw new Error();
                }
              })
              .catch((err) => {
                console.log(err.message);
                setApprovalLoading({
                  loading: false,
                  message: 'Your transaction has been failed try again.',
                });
              });
            // }
          }
        }
      }
    } catch (err) {
      console.log(err.message);
    }
    // try {
    //   const adminContractAddress =
    //     process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
    //   if (address) {
    //     setClaimLoading({
    //       loading: true,
    //       message: 'Transaction is in process.',
    //     });
    //     if (typeof web3 !== 'undefined') {
    //       const web3js = new Web3(web3.currentProvider);
    //       const accounts = await ethereum.request({
    //         method: 'eth_requestAccounts',
    //       });
    //       let account = accounts[0];
    //       if (account) {
    //         const vault721 = new web3js.eth.Contract(
    //           vault721Abi,
    //           adminContractAddress
    //         );
    //         const nftVaultKey =
    //           `${contractAddress}_${nftDataObj.token_id}_${nftDataObj.owner_wallet}_${winnerData.bidder_wallet}`.toLowerCase();
    //         if (nftDataObj.contractType === 'ERC1155') {
    //           vault721.methods
    //             .claimERC1155(
    //               nftVaultKey,
    //               contractAddress,
    //               nftDataObj.owner_wallet,
    //               1,
    //               nftDataObj.token_id,
    //               '0x00'
    //             )
    //             .send({
    //               from: winnerData.bidder_wallet,
    //               value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
    //             })
    //             .then(async (res) => {
    //               const response = await changeOwnerByIdAPI(
    //                 nftBundleId,
    //                 winnerData.bidder_wallet
    //               );
    //               if (response.data.response_type === 'success') {
    //                 setApprovalLoading({
    //                   loading: true,
    //                   message: 'Your transaction has been completed.',
    //                 });
    //               } else {
    //                 throw new Error();
    //               }
    //             })
    //             .catch((err) => {
    //               console.log(err.message);
    //               setApprovalLoading({
    //                 loading: false,
    //                 message: 'Your transaction has been failed try again.',
    //               });
    //             });
    //         } else {
    //           console.log('ERC721');
    //           const nftVaultKey =
    //             `${contractAddress}_${nftDataObj.token_id}_${nftDataObj.owner_wallet}_${winnerData.bidder_wallet}`.toLowerCase();
    //           vault721.methods
    //             .claimERC721(
    //               nftVaultKey,
    //               contractAddress,
    //               nftDataObj.owner_wallet,
    //               nftDataObj.token_id
    //             )
    //             .send({
    //               from: winnerData.bidder_wallet,
    //               value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
    //             })
    //             .then(async (res) => {
    //               console.log(res);
    //               const response = await changeOwnerByIdAPI(
    //                 nftBundleId,
    //                 winnerData.bidder_wallet
    //               );
    //               if (response.data.response_type === 'success') {
    //                 setApprovalLoading({
    //                   loading: true,
    //                   message: 'Your transaction has been completed.',
    //                 });
    //               } else {
    //                 throw new Error();
    //               }
    //             })
    //             .catch((err) => {
    //               console.log(err.message);
    //               setApprovalLoading({
    //                 loading: false,
    //                 message: 'Your transaction has been failed try again.',
    //               });
    //             });
    //         }
    //       }
    //     } else {
    //       // Handle the case where the user doesn't have Metamask installed
    //       // Probably show them a message prompting them to install Metamask
    //     }
    //   } else {
    //     console.log('please connect metamask');
    //   }
    // } catch (err) {
    //   console.log(err.message);
    // }
  };

  const newApproveForSale = async () => {
    try {
      const adminContractAddress =
        process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
      if (address) {
        if (typeof web3 !== 'undefined') {
          const web3js = new Web3(web3.currentProvider);
          const accounts = await ethereum.request({
            method: 'eth_requestAccounts',
          });
          let account = accounts[0];
          if (account) {
            const vault721 = new web3js.eth.Contract(
              vault721Abi,
              adminContractAddress
            );
            vault721.methods
              .newApproveSale(2)
              .send({
                from: account,
              })
              .then(async (res) => {
                console.log({ res });
              })
              .catch((err) => {
                console.log(err.message);
              });
          }
        }
      } else {
        console.log('please connect metamask');
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  const checkApprovedOrNot = async () => {
    try {
      const nftRef = ref(db, `nft-data/${nftBundleId}/is_approved`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          setClaimBtnVisible(true);
          setApprovalLoading({
            loading: true,
            message: 'Your transaction has been completed.',
          });
        } else {
          setApproveVisible(true);
        }
      });
    } catch (err) {}
  };

  const checkSoldOrNot = () => {
    try {
      const nftRef = ref(db, `nft-data/${nftBundleId}/is_sold`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          setClaimBtnVisible(true);
          setClaimLoading({
            loading: true,
            message: 'Your transaction has been completed.',
          });
        }
      });
    } catch (err) {}
  };

  const onChangePage = async (page) => {
    setNftDataObj(nftArrayState[page - 1]);
  };

  //spinner
  let spinner = (
    <div className='site-spinner'>
      <div className='spin-loader' aria-hidden='true'></div>
    </div>
  );

  return (
    <>
      <VoneHeader {...props} />
      {loading ? (
        spinner
      ) : (
        <>
          {/* <div className='bradcrumb-wrapper'>
            <div className='container'>
              <div className='row'>
                <div className='col col-12'>
                  <ul className='bradcrumb-listing'>
                    <li className='bradcrumb-item'>
                      <a href='#!' className='bradcrumb-link'>
                        Collation Name
                      </a>
                    </li>
                    <li className='bradcrumb-item'>
                      <a href='#!' className='bradcrumb-link'>
                        Item name
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div> */}

          <section className='auction-asset-details-sec'>
            <div className='container'>
              <div className='row'>
                <div className='col col-6'>
                  <div className='auction-asset-details-item-wrapper'>
                    {nftDataObj.type === 'video/mp4' ||
                    nftDataObj.type === 'video/mov' ? (
                      <video
                        src={nftDataObj.url}
                        type={'video/mp4'}
                        autoPlay
                        muted
                        loop
                      />
                    ) : (
                      <img
                        className='events-img-cont-img'
                        src={nftDataObj.url}
                        alt={''}
                      />
                    )}
                  </div>
                  <Pagination
                    className='cs-pagination'
                    size='small'
                    total={nftArrayState.length}
                    pageSize={1}
                    responsive={true}
                    onChange={onChangePage}
                  />
                  <div className='auction-asset-detail-about'>
                    <h4>About</h4>
                    <p>{nftBundleDataState.bundle_description}</p>
                  </div>
                </div>
                <div className='col col-6'>
                  <div className='auction-asset-info-wrapper'>
                    <div className='auction-asset-info-title'>
                      <h1>{nftBundleDataState.bundle_name}</h1>
                    </div>
                    <div className='auction-asset-collection'>
                      <label className='auction-asset-part-title'>
                        Collection(s)
                      </label>
                      {Object.keys(nftBundleDataState.collections).map(
                        (collection, index) => (
                          <p key={index}>{collection}</p>
                        )
                      )}
                      {/* <p>{nftDataObj.collection_name}</p> */}
                    </div>
                    {nftDataObj && eventDetail && nftBundleId && (
                      <NftBidTrack
                        nftDataObj={nftDataObj}
                        liveEthPriceInDollar={liveEthPriceInDollar}
                        eventDetail={eventDetail}
                        nftId={nftBundleId}
                        type='bundles'
                      />
                    )}
                    {eventDetail && (
                      <>
                        {auctionStage !== 'AUCTION_ENDED' && (
                          <AuctionTimer
                            eventAuctionStart={eventDetail?.event_auction_start}
                            eventAuctionEnd={eventDetail?.event_auction_end}
                            page='nft'
                            eventDetail={eventDetail}
                            key={`${eventDetail.event_auction_end}_${eventDetail?.event_auction_start}_${auctionStage}`}
                            liveAuctionStage={auctionStage}
                          />
                        )}
                        {auctionStage && auctionStage !== 'AUCTION_ENDED' && (
                          <PlaceBidButton
                            eventAuctionStart={eventDetail?.event_auction_start}
                            eventAuctionEnd={eventDetail?.event_auction_end}
                            nftDataObj={nftBundleDataState}
                            address={address}
                            nftId={nftBundleId}
                            bidData={bidData}
                            walletAmount={walletAmount}
                            tableName='bundles'
                          />
                        )}
                        {/* {auctionStage &&
                          auctionStage !== 'AUCTION_ENDED' &&
                          nftDataObj &&
                          nftDataObj.owner_wallet?.toLowerCase() !==
                            address?.toLowerCase() && (
                            <PlaceBidButton
                              eventAuctionStart={
                                eventDetail?.event_auction_start
                              }
                              eventAuctionEnd={eventDetail?.event_auction_end}
                              nftDataObj={nftDataObj}
                              nftBundleId={nftBundleId}
                              address={address}
                              bidData={bidData}
                              walletAmount={walletAmount}
                            />
                          )} */}
                        {isArray(nftArrayState) &&
                          nftArrayState.find(
                            (nft) =>
                              nft.owner_wallet.toLowerCase() ===
                              address?.toLowerCase()
                          ) && (
                            // approveVisible && (
                            <div className='btn-wrapper'>
                              <button
                                onClick={() => approveForAll()}
                                disabled={approvalLoading.loading}
                                className={`${
                                  approvalLoading.loading && 'disable-approval'
                                }`}
                              >
                                Approve Sale of Your NFT
                              </button>
                              <p>{approvalLoading.message}</p>
                            </div>
                          )}
                        <div className='btn-wrapper'>
                          <button
                            onClick={() => approveForAll()}
                            disabled={approvalLoading.loading}
                            className={`${
                              approvalLoading.loading && 'disable-approval'
                            }`}
                          >
                            Approve Sale of Your NFT
                          </button>
                          <p>{approvalLoading.message}</p>
                        </div>

                        <div className='btn-wrapper'>
                          <button onClick={() => newApproveForSale()}>
                            NewApproveForSale
                          </button>
                        </div>
                        {/* {nftDataObj &&
                          nftDataObj.owner_wallet?.toLowerCase() ===
                            address?.toLowerCase() &&
                          approveVisible &&
                          contractAddress && (
                            <div className='btn-wrapper'>
                              <button
                                onClick={() => approveForAll()}
                                disabled={approvalLoading.loading}
                                className={`${
                                  approvalLoading.loading && 'disable-approval'
                                }`}
                              >
                                Approve Sale of Your NFT
                              </button>
                              <p>{approvalLoading.message}</p>
                            </div>
                          )} */}
                        {claimBtnVisible &&
                          nftDataObj &&
                          winnerData &&
                          winnerData.bidder_wallet?.toLowerCase() ===
                            address?.toLowerCase() && (
                            <div className='btn-wrapper'>
                              <button
                                onClick={() => claimNFTFunc()}
                                disabled={claimLoading.loading}
                                className={`${
                                  claimLoading.loading && 'disable-claim'
                                }`}
                              >
                                Claim
                              </button>
                              <p>{claimLoading.message}</p>
                            </div>
                          )}
                      </>
                    )}
                  </div>
                </div>
              </div>
              {eventDetail && nftDataObj && (
                <AuctionBidFeed
                  nftDataObj={nftDataObj}
                  nftBundleId={nftBundleId}
                  liveEthPriceInDollar={liveEthPriceInDollar}
                  eventDetail={eventDetail}
                  address={address}
                  bidData={bidData}
                  auctionNotStarted={auctionNotStarted}
                />
              )}
            </div>
          </section>
        </>
      )}
      <VoneFooter />
    </>
  );
};

export default NftBundleDetail;
