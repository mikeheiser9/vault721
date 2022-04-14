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
import { fetchNFTByID, setClaimToggleAPI } from '../../src/services/nft';
import { setVaultDataIntoContractAPI } from '../../src/services/backendServices';
import { checkAuctionStage, getEthToDollarPrice } from '../../src/utils/helper';
import Web3 from 'web3';
import { vault721Abi } from '../../blockChainAssets/abi1/vault721';
import moment from 'moment';
import { fetchNftBundleById } from '../../src/services/bundle';
import { Button, Modal, Pagination } from 'antd';
import { bundleApproveHelperFunc } from '../../src/utils/helper/bundleApproveHelper';
import detectEthereumProvider from '@metamask/detect-provider';
import { ethEnabled } from '../../src/utils/helper/ethEnabled';
import web3 from '../../ethereum/web3';

const NftBundleDetail = (props) => {
  const { address, walletAmount } = props;
  const [nftDataObj, setNftDataObj] = useState(false);
  const [eventDetail, setEventDetail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nftBundleId, setNftBundleId] = useState(false);
  const [nftBundleDataState, setNftBundleDataState] = useState({});
  const [liveEthPriceInDollar, setLiveEthPriceInDollar] = useState(false);

  //visible
  const [approveVisible, setApproveVisible] = useState(false);
  const [claimBtnVisible, setClaimBtnVisible] = useState(false);
  const [placeBidBtnVisible, setPlaceBidBtnVisible] = useState(true);

  const [winnerData, setWinnerData] = useState(false);
  const [auctionStage, setAuctionStage] = useState('');
  const [claimId, setClaimId] = useState(null);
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
  const [noticeModalVisible, setNoticeModalVisible] = useState(false);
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
        if (stage === 'AUCTION_ON_GOING') {
          setAuctionNotStarted(false);
        }
        // if (stage === 'AUCTION_ON_GOING' && auctionNotStarted) {
        //   setAuctionNotStarted(false);
        // }
        if (stage === 'AUCTION_ENDED') {
          setAuctionStage(stage);
          clearInterval(auctionInterval);
          fetchWinnerData(nftBundleId);
        }
      }, 1000);
    }
    return () => {
      clearInterval(auctionInterval);
    };
  }, [nftBundleId, eventDetail]);

  const fetchWinnerData = (nftBundleId) => {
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
      if (isObject(nftBundleData) && Object.values(nftBundleData)[0].is_sold) {
        setPlaceBidBtnVisible(false);
      }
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
    try {
      setApprovalLoading({
        loading: true,
        message: 'Transaction is in progress.',
      });
      const approveResult = await bundleApproveHelperFunc(
        nftArrayState,
        address
      );
      if (approveResult === 'web3-not-support') {
        setNoticeModalVisible(true);
      } else if (approveResult) {
        const data = await setVaultDataIntoContractAPI({
          buyer_address: winnerData.bidder_wallet,
          bid_amount: winnerData.bid_amount,
          nftId: nftBundleId,
          tableName: 'bundles',
          nftObjArray: approveResult.filterByContract,
        });
        if (data.data.response_type === 'success') {
          setApprovalLoading({
            loading: true,
            message: 'Your transaction has been completed.',
          });
        } else {
          setApprovalLoading({
            loading: false,
            message: data.data.message,
          });
        }
      } else {
        setApprovalLoading({
          loading: false,
          message: 'Your transaction has been failed try again.',
        });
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
      //for enable ETH
      const isEthEnabled = await ethEnabled();

      let contractKeyObj = {};
      let quantityObj = {};
      let typeObj = {};
      let contractArr = [];
      let quantityArr = [];
      let typeArr = [];
      let tokenIdArr = [];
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

      const adminContractAddress =
        process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
      if (address) {
        setClaimLoading({
          loading: true,
          message: 'Transaction is in process.',
        });
        const testWeb3 = await detectEthereumProvider();
        if (isEthEnabled && testWeb3 && typeof web3 !== 'undefined') {
          const web3js = new Web3(window.ethereum);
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
              .claimNFTs(
                contractArr,
                nftArrayState[0].owner_wallet,
                tokenIdArr,
                typeArr,
                quantityArr,
                '0x00',
                claimId
              )
              .send({
                from: winnerData.bidder_wallet,
                value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
              })
              .then(async (res) => {
                const claimResult = await setClaimToggleAPI(
                  nftBundleId,
                  'bundles'
                );
                if (claimResult?.data?.response_type === 'success') {
                  setClaimLoading({
                    loading: true,
                    message: 'Your transaction has been completed.',
                  });
                } else {
                  throw 'error';
                }
              })
              .catch((err) => {
                console.log(err.message);
                setClaimLoading({
                  loading: false,
                  message: 'Your transaction has been failed try again.',
                });
              });
          }
        } else {
          setNoticeModalVisible(true);
          // window.location.assign(
          //   `https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`
          // );
        }
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  const checkApprovedOrNot = async () => {
    try {
      const nftRef = ref(db, `bundles/${nftBundleId}/is_approved`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          const nftClaimIdRef = ref(db, `bundles/${nftBundleId}/claim_id`);
          onValue(nftClaimIdRef, (snapshot) => {
            const claimIdData = snapshot.val();
            if (claimIdData) {
              setClaimId(claimIdData);
            }
          });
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
      // const nftRef = ref(db, `bundles/${nftBundleId}/is_sold`);
      const nftRef = ref(db, `bundles/${nftBundleId}/claimed`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          setClaimBtnVisible(true);
          setPlaceBidBtnVisible(false);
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
                        playsInline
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
                      {nftBundleDataState.collections &&
                        Object.keys(nftBundleDataState.collections).map(
                          (collection, index) => <p key={index}>{collection}</p>
                        )}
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
                        {placeBidBtnVisible &&
                          auctionStage &&
                          auctionStage !== 'AUCTION_ENDED' &&
                          auctionStage !== 'AUCTION_NOT_STARTED' &&
                          isArray(nftArrayState) &&
                          nftArrayState.find(
                            (nft) =>
                              nft.owner_wallet.toLowerCase() !==
                              address?.toLowerCase()
                          ) && (
                            <PlaceBidButton
                              eventAuctionStart={
                                eventDetail?.event_auction_start
                              }
                              eventAuctionEnd={eventDetail?.event_auction_end}
                              nftDataObj={nftBundleDataState}
                              address={address}
                              nftId={nftBundleId}
                              bidData={bidData}
                              walletAmount={walletAmount}
                              tableName='bundles'
                            />
                          )}
                        {isArray(nftArrayState) &&
                          nftArrayState.find(
                            (nft) =>
                              nft.owner_wallet.toLowerCase() ===
                              address?.toLowerCase()
                          ) &&
                          approveVisible && (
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
                  key={bidData}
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
          {/* notice */}
          <Modal
            visible={noticeModalVisible}
            onCancel={() => {
              setNoticeModalVisible(false);
            }}
            closable={false}
            footer={null}
            className='network-error-modal common-modal'
          >
            <div>
              <h2></h2>
              <p></p>

              <div className='modal-title'>
                <h2>Web3 not supported!</h2>
                <span
                  className='icon'
                  onClick={() => setNoticeModalVisible(false)}
                >
                  <svg
                    width='12'
                    height='12'
                    viewBox='0 0 12 12'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                  >
                    <path
                      fillRule='evenodd'
                      clipRule='evenodd'
                      d='M6.00008 7.41423L1.70718 11.7071L0.292969 10.2929L4.58586 6.00001L0.292969 1.70712L1.70718 0.292908L6.00008 4.5858L10.293 0.292908L11.7072 1.70712L7.41429 6.00001L11.7072 10.2929L10.293 11.7071L6.00008 7.41423Z'
                      fill='#CCCCCC'
                    />
                  </svg>
                </span>
              </div>

              <div className='modal-content'>
                <p className='desc'>
                  It looks like you are not using a web3 compatible browser.
                  Would you like to open this site in your Metamask browser?
                </p>
              </div>
              <div className='metamask-btn-wrapper'>
                <Button className='modal-metamask-btn'>
                  <a
                    rel='noreferrer'
                    target={'_blank'}
                    href={`https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`}
                  >
                    Connect MetaMask
                  </a>
                </Button>
              </div>
            </div>
          </Modal>
        </>
      )}
      <VoneFooter />
    </>
  );
};

export default NftBundleDetail;
