import { Spin } from 'antd';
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
import { fetchNFTByTokenID } from '../../../src/services/nft';
import { standardErc721ABI } from '../../../contracts/abi/standardErc721';
import {
  checkAuctionStage,
  getEthToDollarPrice,
} from '../../../src/utils/helper';

const NftDetail = (props) => {
  const [nftDataObj, setNftDataObj] = useState(false);
  const [eventDetail, setEventDetail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nftId, setNftId] = useState(false);
  const [liveEthPriceInDollar, setLiveEthPriceInDollar] = useState(false);
  const [approveVisible, setApproveVisible] = useState(false);
  const router = useRouter();
  const { id, event } = router.query;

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

        if (stage === 'AUCTION_ENDED') {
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
        data && isObject(data)
          ? setApproveVisible(true)
          : setApproveVisible(false);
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
    id && fetchNftByEventNameFunc(id);
  }, [id]);

  //for fetch nft by event name
  const fetchNftByEventNameFunc = async (id) => {
    try {
      setLoading(true);
      const data = await fetchNFTByTokenID(id);
      if (data && isObject(data)) {
        setNftId(Object.keys(data)[0]);
        setNftDataObj(Object.values(data)[0]);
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

  //smart contract approve for all
  const approveForAll = () => {
    const contractAddress = process.env.NEXT_PUBLIC_ERC721_CONTRACT_ADDRESS;
    const wallet = localStorage.getItem('userWallet');
    if (wallet) {
    } else {
    }

    return;
    // let account;
    // let valut721;
    // let web3js;
    // let ercContractAddres = '0x257faced0901b99a3103219955ae2e7d151d3992';
    // valut721 = new web3js.eth.Contract(standardErc721ABI, ercContractAddres);
    // valut721.methods
    //   .setApprovalForAll(contractAddress, true)
    //   .send({ from: account })
    //   .then((res) => {
    //     console.log({ res });
    //     // transfer();
    //   });
  };

  //spinner
  let spinner = (
    <div className='spinner'>
      <Spin size='large' />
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
                      <h1>{`${nftDataObj.collection_name}#${nftDataObj.token_id}`}</h1>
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
                    {nftDataObj && (
                      <NftBidTrack
                        nftDataObj={nftDataObj}
                        liveEthPriceInDollar={liveEthPriceInDollar}
                      />
                    )}
                    {eventDetail && (
                      <>
                        <AuctionTimer
                          eventAuctionStart={eventDetail?.event_auction_start}
                          eventAuctionEnd={eventDetail?.event_auction_end}
                        />
                        {/* <div className='auction-asset-time-counter'>
                          <label className='auction-asset-part-title'>
                            Auction ends in
                          </label>
                          <h2 className='asset-main-time-count'>12 34 56</h2>
                          <p>$2,000</p>
                        </div> */}
                        <PlaceBidButton
                          eventAuctionStart={eventDetail?.event_auction_start}
                          eventAuctionEnd={eventDetail?.event_auction_end}
                        />
                        {approveVisible && (
                          <div className='btn-wrapper'>
                            <button onClick={() => approveForAll()}>
                              Approve For Sell NFT
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
              <AuctionBidFeed
                nftDataObj={nftDataObj}
                nftId={nftId}
                liveEthPriceInDollar={liveEthPriceInDollar}
              />
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default NftDetail;
