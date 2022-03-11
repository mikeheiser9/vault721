import {
  endAt,
  equalTo,
  limitToLast,
  onValue,
  orderByChild,
  query,
  ref,
  startAt,
} from 'firebase/database';
import { isObject } from 'lodash';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import AuctionBidFeed from '../../../components/AuctionBidFeed';
import AuctionTimer from '../../../components/AuctionTimer';
import NftBidTrack from '../../../components/NftBidTrack';
import PlaceBidButton from '../../../components/PlaceBidButton';
import VoneHeader from '../../../components/VoneHeader';
import VoneFooter from '../../../components/VoneFooter';
import { db } from '../../../firebase';
import { fetchNFTByContractAddress } from '../../../src/services/nft';
import {
  changeOwnerByIdAPI,
  setVaultDataIntoContractAPI,
} from '../../../src/services/backendServices';
import {
  checkAuctionStage,
  getEthToDollarPrice,
} from '../../../src/utils/helper';
import Web3 from 'web3';
import { vault721Abi } from '../../../blockChainAssets/abi1/vault721';
import { erc1155 } from '../../../blockChainAssets/abi1/erc1155';
import { erc721 } from '../../../blockChainAssets/abi1/erc721';
import moment from 'moment';

const NftDetail = (props) => {
  const { address, walletAmount } = props;
  const [nftDataObj, setNftDataObj] = useState(false);
  const [eventDetail, setEventDetail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nftId, setNftId] = useState(false);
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

  //---------------------------------------------------------------

  const getEvents = () => {
    return new Promise(async (resolve, reject) => {
      try {
        const eventDataRef = query(
          ref(db, 'events'),
          orderByChild('event_auction_end_time_stamp'),
          startAt(new Date().getTime() - 60 * 60 * 1000),
          endAt(new Date().getTime())
        );
        onValue(
          eventDataRef,
          async (snapshot) => {
            const data = snapshot.val();
            resolve(data);
          },
          {
            onlyOnce: true,
          }
        );
      } catch (err) {
        reject(err.message);
      }
    });
  };

  // useEffect(() => {
  //   setInterval(async () => {
  //     console.log('running a task every 5 second');
  //     const eventDataByTime = await getEvents();
  //     console.log({ eventDataByTime });

  //     let allCollectionArray = [];
  //     eventDataByTime &&
  //       Object.keys(eventDataByTime).map((key) => {
  //         Object.values(eventDataByTime[key].vault_collections).map((name) => {
  //           allCollectionArray = [
  //             ...allCollectionArray,
  //             {
  //               collection_name: name.vault_collection_name,
  //               eventEndTime: eventDataByTime[key].event_auction_end_time_stamp,
  //             },
  //           ];
  //         });
  //       });
  //     const nftByEventArray = [];
  //     allCollectionArray &&
  //       isArray(allCollectionArray) &&
  //       allCollectionArray.map((collection) => {
  //         if (collection.eventEndTime < new Date().getTime()) {
  //           nftByEventArray.push(
  //             new Promise((resolve, reject) => {
  //               try {
  //                 const nftRef = query(
  //                   ref(db, 'nft-data'),
  //                   orderByChild(
  //                     `vault_collections/${collection.collection_name}/vault_collection_name`
  //                   ),
  //                   equalTo(collection.collection_name)
  //                 );
  //                 onValue(
  //                   nftRef,
  //                   (snapshot) => {
  //                     const data = snapshot.val();
  //                     console.log({ data });
  //                     resolve(data);
  //                   },
  //                   {
  //                     onlyOnce: true,
  //                   }
  //                 );
  //               } catch (err) {
  //                 reject(err);
  //               }
  //             })
  //           );
  //         }
  //       });
  //     const nftBundleByEventArray = [];
  //     allCollectionArray &&
  //       isArray(allCollectionArray) &&
  //       allCollectionArray.map((collection) => {
  //         if (collection.eventEndTime < new Date().getTime()) {
  //           nftByEventArray.push(
  //             new Promise((resolve, reject) => {
  //               try {
  //                 const nftRef = query(
  //                   ref(db, 'bundles'),
  //                   orderByChild(`collections/${collection.collection_name}`),
  //                   equalTo(collection.collection_name)
  //                 );
  //                 onValue(
  //                   nftRef,
  //                   (snapshot) => {
  //                     const data1 = snapshot.val();
  //                     console.log({ data1 });
  //                     resolve(data1);
  //                   },
  //                   {
  //                     onlyOnce: true,
  //                   }
  //                 );
  //               } catch (err) {
  //                 reject(err);
  //               }
  //             })
  //           );
  //         }
  //       });

  //     Promise.all(nftByEventArray)
  //       .then((res) => {
  //         let allNftAndBundleNftArray = {};
  //         console.log({ res });
  //         isArray(res) &&
  //           res.forEach((nftArray) => {
  //             if (nftArray) {
  //               console.log({ nftArray });
  //               allNftAndBundleNftArray = {
  //                 ...allNftAndBundleNftArray,
  //                 ...nftArray,
  //               };
  //             }
  //           });
  //         // let tempMergeObj = {};
  //         // console.log({ allNftAndBundleNftArray });
  //         // isArray(allNftAndBundleNftArray) &&
  //         //   res.map((d) => {
  //         //     tempMergeObj = { ...tempMergeObj, ...d };
  //         //   });
  //         let tempDuplicateRemoveObj = {};
  //         Object.keys(allNftAndBundleNftArray).map((key) => {
  //           if (!tempDuplicateRemoveObj[key]) {
  //             tempDuplicateRemoveObj = {
  //               ...tempDuplicateRemoveObj,
  //               [key]: allNftAndBundleNftArray[key],
  //             };
  //           }
  //         });
  //         let nftBundleArray = [];
  //         let nftArray = [];
  //         Object.keys(tempDuplicateRemoveObj).filter((key) => {
  //           if (tempDuplicateRemoveObj[key].nft_type === 'bundle_nft') {
  //             nftBundleArray.push({ ...tempDuplicateRemoveObj[key], key });
  //           } else {
  //             nftArray.push({ ...tempDuplicateRemoveObj[key], key });
  //           }
  //         });

  //         nftBundleArray.forEach((nftBundle) => {
  //           if (nftBundle.active_bids) {
  //             const highestBidValue = Math.max.apply(
  //               Math,
  //               Object.values(nftBundle.active_bids).map(function (o) {
  //                 return o.bid_amount;
  //               })
  //             );
  //             //if bundle nft bid value met the its nfts sell canceled
  //             if (highestBidValue >= nftBundle.bundle_reserve_price) {
  //               console.log(nftBundle.nft_bundle);
  //             }
  //           }
  //         });
  //         console.log({ nftBundleArray });

  //         return;
  //         isObject(tempDuplicateRemoveObj) &&
  //           setHighestBidderFunc(tempDuplicateRemoveObj);
  //       })
  //       .then((err) => {
  //         console.log(err?.message ? err?.message : err);
  //       });
  //   }, 5000);
  // }, []);

  //set highest bid
  const setHighestBidderFunc = (nftData) => {
    try {
      Object.keys(nftData).map((d) => {
        if (!nftData[d]?.winning_bid && !nftData[d]?.is_call_winner_func) {
          const nftRef1 = query(
            ref(db, `nft-data/${d}/active_bids`),
            orderByChild(`bid_amount`),
            limitToLast(1)
          );
          onValue(
            nftRef1,
            async (snapshot) => {
              let data = snapshot.val();
              if (data) {
                data = Object.values(data)?.[0];
                const bid_amount = data.bid_amount;
                if (bid_amount >= nftData[d].reserve_price) {
                  const { contract_address, token_id, owner_wallet } =
                    nftData[d];
                  const bidder_wallet = data.bidder_wallet;
                  const timestamp = data.timestamp;
                  try {
                    const nftWinnerFuncRef = ref(
                      dbWrite,
                      `nft-data/${d}/is_call_winner_func`
                    );
                    set(nftWinnerFuncRef, true);
                  } catch (err) {
                    console.log('error', err.message);
                  }
                  // setWinnerInAdminBlockChain(
                  //   nftVaultKey,
                  //   bidder_wallet,
                  //   bid_amount,
                  //   contract_address,
                  //   token_id,
                  //   owner_wallet,
                  //   timestamp,
                  //   d
                  // );
                }
              }
            },
            {
              onlyOnce: true,
            }
          );
        }
      });
    } catch (err) {
      console.log(err);
    }
  };

  //----------------------------------------------

  const [bidData, setBidData] = useState(false);
  const [auctionNotStarted, setAuctionNotStarted] = useState(false);

  const router = useRouter();
  const { id, event, contractAddress } = router.query;

  useEffect(() => {
    contractAddress && id && fetchNftByEventNameFunc(contractAddress, id);
  }, [contractAddress, id]);

  useEffect(() => {
    if (eventDetail && nftId) {
      setAuctionNotStarted(
        moment(eventDetail.event_auction_start).isAfter(
          moment(new Date()).format()
        )
      );
      nftId && fetchActiveBidsByNftIdFunc(nftId);
    }
  }, [eventDetail, nftId]);

  const fetchActiveBidsByNftIdFunc = async (nftId) => {
    try {
      const nftRef = ref(db, `nft-data/${nftId}/active_bids`);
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
    if (nftId && eventDetail) {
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
          checkAuctionEndOrNot(nftId);
        }
      }, 1000);
    }
    return () => {
      clearInterval(auctionInterval);
    };
  }, [nftId, eventDetail]);

  const checkAuctionEndOrNot = (nftId) => {
    try {
      const nftRef = ref(db, `nft-data/${nftId}/winning_bid`);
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
  const fetchNftByEventNameFunc = async (contractAddress, id) => {
    try {
      setLoading(true);
      const data = await fetchNFTByContractAddress(contractAddress, id);
      if (data?.data && data?.key) {
        setNftId(data?.key);
        setNftDataObj(data?.data);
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
    } catch (err) {
      console.log('error', err.message);
      setLoading(false);
    }
  };

  const approveForAll = async () => {
    const adminContractAddress =
      process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
    const nftVaultKey =
      `${contractAddress}_${nftDataObj.token_id}_${nftDataObj.owner_wallet}_${winnerData.bidder_wallet}`.toLowerCase();
    if (address) {
      setApprovalLoading({
        loading: true,
        message: 'Transaction is in progress.',
      });
      if (typeof web3 !== 'undefined') {
        const web3js = new Web3(web3.currentProvider);
        const accounts = await ethereum.request({
          method: 'eth_requestAccounts',
        });
        let account = accounts[0];
        let nftContractAddress = contractAddress;
        if (account) {
          if (nftDataObj.contractType === 'ERC1155') {
            const vault721 = new web3js.eth.Contract(
              erc1155,
              nftContractAddress
            );
            vault721.methods
              .exists(nftDataObj.token_id)
              .call()
              .then((res) => {
                if (!res) {
                  vault721.methods
                    .mint(
                      nftDataObj.owner_wallet,
                      nftDataObj.token_id,
                      1,
                      '0x00'
                    )
                    .send({ from: nftDataObj.owner_wallet })
                    .then((res) => {
                      callApprovalForContract(
                        vault721,
                        adminContractAddress,
                        nftVaultKey
                      );
                    })
                    .catch((err) => {
                      console.log('error', err.message);
                      setApprovalLoading({
                        loading: false,
                        message: 'Your transaction has been failed try again.',
                      });
                    });
                } else {
                  callApprovalForContract(
                    vault721,
                    adminContractAddress,
                    nftVaultKey
                  );
                }
              })
              .catch((err) => {
                console.log('error', err.message);
                setApprovalLoading({
                  loading: false,
                  message: 'Your transaction has been failed try again.',
                });
              });
          } else {
            const vault721 = new web3js.eth.Contract(
              erc721,
              nftContractAddress
            );
            callApprovalForContract(
              vault721,
              adminContractAddress,
              nftVaultKey
            );
          }
        }
      } else {
        // Handle the case where the user doesn't have Metamask installed
        // Probably show them a message prompting them to install Metamask
      }
    } else {
      console.log('please connect metamask');
    }
  };

  const callApprovalForContract = (
    vault721,
    adminContractAddress,
    nftVaultKey
  ) => {
    vault721.methods
      .setApprovalForAll(adminContractAddress, true)
      .send({ from: nftDataObj.owner_wallet })
      .then(async (res) => {
        const data = await setVaultDataIntoContractAPI({
          nftVaultKey,
          bid_amount: winnerData.bid_amount,
          nftId,
          tableName: 'nft-data',
        });
        if (data?.data?.response_type === 'success') {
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
  };

  const claimNFTFunc = async () => {
    try {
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
            let type = '';
            if (nftDataObj.contractType === 'ERC1155') {
              type = '1155';
            } else {
              type = '721';
            }
            vault721.methods
              .claimBundle(
                [contractAddress],
                nftDataObj.owner_wallet,
                [[nftDataObj.token_id]],
                [type],
                [[1]],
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
            // const nftVaultKey =
            //   `${contractAddress}_${nftDataObj.token_id}_${nftDataObj.owner_wallet}_${winnerData.bidder_wallet}`.toLowerCase();
            // if (nftDataObj.contractType === 'ERC1155') {
            //   vault721.methods
            //     .claimERC1155(
            //       nftVaultKey,
            //       contractAddress,
            //       nftDataObj.owner_wallet,
            //       1,
            //       nftDataObj.token_id,
            //       '0x00'
            //     )
            //     .send({
            //       from: winnerData.bidder_wallet,
            //       value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
            //     })
            //     .then(async (res) => {
            //       const response = await changeOwnerByIdAPI(
            //         nftId,
            //         winnerData.bidder_wallet
            //       );
            //       if (response.data.response_type === 'success') {
            //         setApprovalLoading({
            //           loading: true,
            //           message: 'Your transaction has been completed.',
            //         });
            //       } else {
            //         throw new Error();
            //       }
            //     })
            //     .catch((err) => {
            //       console.log(err.message);
            //       setApprovalLoading({
            //         loading: false,
            //         message: 'Your transaction has been failed try again.',
            //       });
            //     });
            // } else {
            //   console.log('ERC721');
            //   const nftVaultKey =
            //     `${contractAddress}_${nftDataObj.token_id}_${nftDataObj.owner_wallet}_${winnerData.bidder_wallet}`.toLowerCase();
            //   vault721.methods
            //     .claimERC721(
            //       nftVaultKey,
            //       contractAddress,
            //       nftDataObj.owner_wallet,
            //       nftDataObj.token_id
            //     )
            //     .send({
            //       from: winnerData.bidder_wallet,
            //       value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
            //     })
            //     .then(async (res) => {
            //       console.log(res);
            //       const response = await changeOwnerByIdAPI(
            //         nftId,
            //         winnerData.bidder_wallet
            //       );
            //       if (response.data.response_type === 'success') {
            //         setApprovalLoading({
            //           loading: true,
            //           message: 'Your transaction has been completed.',
            //         });
            //       } else {
            //         throw new Error();
            //       }
            //     })
            //     .catch((err) => {
            //       console.log(err.message);
            //       setApprovalLoading({
            //         loading: false,
            //         message: 'Your transaction has been failed try again.',
            //       });
            //     });
            // }
          }
        } else {
          // Handle the case where the user doesn't have Metamask installed
          // Probably show them a message prompting them to install Metamask
        }
      } else {
        console.log('please connect metamask');
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  const checkApprovedOrNot = () => {
    try {
      const nftRef = ref(db, `nft-data/${nftId}/is_approved`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          setClaimBtnVisible(true);
          // setApproveVisible(false);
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
      const nftRef = ref(db, `nft-data/${nftId}/is_sold`);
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
                  <div className='auction-asset-detail-about'>
                    <h4>About</h4>
                    <p>{nftDataObj.collection_description}</p>
                  </div>
                </div>
                <div className='col col-6'>
                  <div className='auction-asset-info-wrapper'>
                    <div className='auction-asset-info-title'>
                      <h1
                        title={`${nftDataObj.collection_name}#${nftDataObj.token_id}`}
                      >{`${nftDataObj.collection_name}#${nftDataObj.token_id}`}</h1>
                      <a
                        href={` https://etherscan.io/token/${nftDataObj.contract_address}?a=${nftDataObj.token_id}`}
                        target={'_blank'}
                        rel='noreferrer'
                        className='desc nft-page-link'
                      >{`View on Etherscan >>`}</a>
                    </div>
                    <div className='auction-asset-collection'>
                      <label className='auction-asset-part-title'>
                        Collection
                      </label>
                      <p>{nftDataObj.collection_name}</p>
                    </div>
                    <div className='auction-asset-own-by'>
                      <label className='auction-asset-part-title'>
                        Owned By :
                      </label>
                      <a href='#!' className='nft-page-link'>
                        {`${nftDataObj.owner_wallet}`.toLowerCase() ===
                        `${address}`.toLowerCase()
                          ? 'You'
                          : nftDataObj.owner_wallet}
                      </a>
                    </div>
                    {nftDataObj && eventDetail && nftId && (
                      <NftBidTrack
                        nftDataObj={nftDataObj}
                        liveEthPriceInDollar={liveEthPriceInDollar}
                        eventDetail={eventDetail}
                        nftId={nftId}
                        type='nft-data'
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
                        {auctionStage &&
                          auctionStage !== 'AUCTION_ENDED' &&
                          auctionStage !== 'AUCTION_NOT_STARTED' && //--new
                          nftDataObj &&
                          nftDataObj.owner_wallet?.toLowerCase() !==
                            address?.toLowerCase() && (
                            <PlaceBidButton
                              eventAuctionStart={
                                eventDetail?.event_auction_start
                              }
                              eventAuctionEnd={eventDetail?.event_auction_end}
                              nftDataObj={nftDataObj}
                              nftId={nftId}
                              address={address}
                              bidData={bidData}
                              walletAmount={walletAmount}
                              tableName='nft-data'
                            />
                          )}
                        {nftDataObj &&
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
                          )}
                        {claimBtnVisible &&
                          nftDataObj &&
                          winnerData &&
                          winnerData.bidder_wallet?.toLowerCase() ===
                            address?.toLowerCase() &&
                          contractAddress && (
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
                  nftId={nftId}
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

export default NftDetail;
