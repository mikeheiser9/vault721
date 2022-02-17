import { equalTo, onValue, orderByChild, query, ref } from 'firebase/database';
import { isObject } from 'lodash';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import AuctionBidFeed from '../../../components/AuctionBidFeed';
import AuctionTimer from '../../../components/AuctionTimer';
import NftBidTrack from '../../../components/NftBidTrack';
import PlaceBidButton from '../../../components/PlaceBidButton';
import VoneHeader from '../../../components/VoneHeader';
import { db } from '../../../firebase';
import { fetchNFTByContractAddress } from '../../../src/services/nft';
import {
  changeOwnerByIdAPI,
  setIsApproveByOwnerAPI,
} from '../../../src/services/backendServices';
import {
  checkAuctionStage,
  getEthToDollarPrice,
} from '../../../src/utils/helper';
import Web3 from 'web3';
import { vault721Abi } from '../../../blockChainAssets/abi1/vault721';
import { erc1155 } from '../../../blockChainAssets/abi1/erc1155';
import { erc721 } from '../../../blockChainAssets/abi1/erc721';

const NftDetail = (props) => {
  const { address } = props;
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
  const router = useRouter();
  const { id, event, contractAddress } = router.query;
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

  useEffect(() => {
    contractAddress && id && fetchNftByEventNameFunc(contractAddress, id);
  }, [contractAddress, id]);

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
        // let ercContractAddress = '0x88b48f654c30e99bc2e4a1559b4dcf1ad93fa656';
        if (account) {
          if (nftDataObj.contractType === 'ERC1155') {
            const vault721 = new web3js.eth.Contract(
              erc1155,
              nftContractAddress
            );
            // vault721.methods
            //   .isApprovedForAll(account, adminContractAddress)
            //   .call()
            //   .then(async (res) => {
            //     if (res === true) {
            //       await setIsApproveByOwnerAPI(nftId);
            //     } else {
            // let contractAddress = '0x55e4cC68881884c90DcDdB997f73639dCa897666';
            // vault721.methods
            //   .isApprovedForAll(nftDataObj.owner_wallet, adminContractAddress)
            //   .call()
            //   .then(async (res) => {
            //     if (res === true) {
            //       await setIsApproveByOwnerAPI(nftId);
            //     } else {
            //       vault721.methods
            //         .setApprovalForAll(adminContractAddress, true)
            //         .send({ from: nftDataObj.owner_wallet })
            //         .then(async (res) => {
            //           await setIsApproveByOwnerAPI(nftId);
            //         })
            //         .catch((err) => {
            //           console.log(err.message);
            //         });
            //     }
            //   })
            //   .catch((err) => {
            //     console.log('error', err.message);
            //   });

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
                      vault721.methods
                        .isApprovedForAll(account, adminContractAddress)
                        .call()
                        .then(async (res) => {
                          if (res === true) {
                            await setIsApproveByOwnerAPI(nftId);
                            setApprovalLoading({
                              loading: true,
                              message: 'Your transaction has been completed.',
                            });
                          } else {
                            vault721.methods
                              .setApprovalForAll(adminContractAddress, true)
                              .send({ from: nftDataObj.owner_wallet })
                              .then(async (res) => {
                                console.log('aaaaaaaaaaaaaaaaaaaaaaaaaaa');
                                const response = await setIsApproveByOwnerAPI(
                                  nftId
                                );
                                console.log({ response });
                                setApprovalLoading({
                                  loading: true,
                                  message:
                                    'Your transaction has been completed.',
                                });
                              })
                              .catch((err) => {
                                console.log(err.message);
                                setApprovalLoading({
                                  loading: false,
                                  message:
                                    'Your transaction has been failed try again.',
                                });
                              });
                          }
                        })
                        .catch((err) => {
                          console.log('error', err.message);
                          setApprovalLoading({
                            loading: false,
                            message:
                              'Your transaction has been failed try again.',
                          });
                        });
                    })
                    .catch((err) => {
                      console.log('error', err.message);
                      setApprovalLoading({
                        loading: false,
                        message: 'Your transaction has been failed try again.',
                      });
                    });
                } else {
                  vault721.methods
                    .isApprovedForAll(account, adminContractAddress)
                    .call()
                    .then(async (res) => {
                      if (res === true) {
                        await setIsApproveByOwnerAPI(nftId);
                        setApprovalLoading({
                          loading: true,
                          message: 'Your transaction has been completed.',
                        });
                      } else {
                        vault721.methods
                          .setApprovalForAll(adminContractAddress, true)
                          .send({ from: nftDataObj.owner_wallet })
                          .then(async (res) => {
                            const response = await setIsApproveByOwnerAPI(
                              nftId
                            );
                            console.log({ response });
                            setApprovalLoading({
                              loading: true,
                              message: 'Your transaction has been completed.',
                            });
                          })
                          .catch((err) => {
                            console.log(err.message);
                            setApprovalLoading({
                              loading: false,
                              message:
                                'Your transaction has been failed try again.',
                            });
                          });
                      }
                    })
                    .catch((err) => {
                      console.log('error', err.message);
                      setApprovalLoading({
                        loading: false,
                        message: 'Your transaction has been failed try again.',
                      });
                    });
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
            vault721.methods
              .isApprovedForAll(account, adminContractAddress)
              .call()
              .then(async (res) => {
                if (res === true) {
                  await setIsApproveByOwnerAPI(nftId);
                  setApprovalLoading({
                    loading: true,
                    message: 'Your transaction has been completed.',
                  });
                } else {
                  vault721.methods
                    .setApprovalForAll(adminContractAddress, true)
                    .send({ from: nftDataObj.owner_wallet })
                    .then(async (res) => {
                      await setIsApproveByOwnerAPI(nftId);
                      setApprovalLoading({
                        loading: true,
                        message: 'Your transaction has been completed.',
                      });
                    })
                    .catch((err) => {
                      console.log(err.message);
                      setApprovalLoading({
                        loading: false,
                        message: 'Your transaction has been failed try again.',
                      });
                    });
                }
              })
              .catch((err) => {
                console.log('error', err.message);
                setApprovalLoading({
                  loading: false,
                  message: 'Your transaction has been failed try again.',
                });
              });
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
          console.log({ account });
          if (account) {
            const vault721 = new web3js.eth.Contract(
              vault721Abi,
              adminContractAddress
            );
            if (nftDataObj.contractType === 'ERC1155') {
              console.log('Erc1155');
              vault721.methods
                .claimERC1155(
                  contractAddress,
                  nftDataObj.owner_wallet,
                  nftDataObj.token_id,
                  1,
                  '0x00'
                )
                .send({
                  from: winnerData.bidder_wallet,
                  value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
                })
                .then(async (res) => {
                  // await changeOwnerById(nftId, winnerData.bidder_wallet);
                  // await setNftIsSoldById(nftId);
                  const response = await changeOwnerByIdAPI(
                    nftId,
                    winnerData.bidder_wallet
                  );
                  if (response.data.response_type === 'success') {
                    setApprovalLoading({
                      loading: true,
                      message: 'Your transaction has been completed.',
                    });
                    // setClaimBtnVisible(false);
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
              // vault721.methods
              //   .claimERC1155(
              //     1,
              //     0x00,
              //     `${nftContractAddress}_${tokenId}_${nftOwnerWallet}`.toLowerCase()
              //   )
              //   .send({
              //     from: account,
              //     value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
              //   })
              //   .then((res) => {
              //     console.log({ res });
              //   })
              //   .catch((err) => {
              //     console.log(err.message);
              //   });
              // vault721.methods
              //   .claimERC1155(
              //     1,
              //     0x00,
              //     `${nftContractAddress}_${tokenId}_${nftOwnerWallet}`.toLowerCase()
              //   )
              //   .send({
              //     from: account,
              //     value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
              //   })
              //   .then((res) => {
              //     console.log({ res });
              //   })
              //   .catch((err) => {
              //     console.log(err.message);
              //   });
            } else {
              console.log('ERC721');
              vault721.methods
                .claimERC721(
                  contractAddress,
                  nftDataObj.owner_wallet,
                  nftDataObj.token_id
                )
                .send({
                  from: winnerData.bidder_wallet,
                  value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
                })
                .then(async (res) => {
                  console.log(res);
                  // await changeOwnerById(nftId, winnerData.bidder_wallet);
                  // await setNftIsSoldById(nftId);
                  const response = await changeOwnerByIdAPI(
                    nftId,
                    winnerData.bidder_wallet
                  );
                  if (response.data.response_type === 'success') {
                    setApprovalLoading({
                      loading: true,
                      message: 'Your transaction has been completed.',
                    });
                    // setClaimBtnVisible(false);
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
            }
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
                        className='desc'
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
                        Own By :
                      </label>
                      <a href='#!'>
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
                            key={`${eventDetail.event_auction_end}_${eventDetail?.event_auction_start}`}
                          />
                        )}
                        {auctionStage &&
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
                              nftId={nftId}
                              address={address}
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
                                Approve For Sell NFT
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
                />
              )}
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default NftDetail;
