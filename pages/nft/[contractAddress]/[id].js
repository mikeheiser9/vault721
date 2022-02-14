import { Spin } from 'antd';
import { equalTo, onValue, orderByChild, query, ref } from 'firebase/database';
import { isObject } from 'lodash';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import AuctionBidFeed from '../../../components/AuctionBidFeed';
import AuctionTimer from '../../../components/AuctionTimer';
import NftBidTrack from '../../../components/NftBidTrack';
import PlaceBidButton from '../../../components/PlaceBidButton';
import { db } from '../../../firebase';
import {
  fetchNFTByTokenID,
  fetchWinningBidByNftId,
} from '../../../src/services/nft';
import {
  checkAuctionStage,
  getEthToDollarPrice,
} from '../../../src/utils/helper';

const NftDetail = () => {
  const [nftDataObj, setNftDataObj] = useState(false);
  const [eventDetail, setEventDetail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nftId, setNftId] = useState(false);
  const [liveEthPriceInDollar, setLiveEthPriceInDollar] = useState(false);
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
    console.log('gfgffffffffffffff');
    let auctionInterval;
    if (nftId && eventDetail) {
      let stage;
      auctionInterval = setInterval(() => {
        // checkAuctionEndOrNot(nftId);
        stage = checkAuctionStage(
          eventDetail.event_auction_start,
          eventDetail.event_auction_end:
        );
        console.log({ stage });
        if (stage === 'AUCTION_ENDED') {
          clearInterval(auctionInterval);
        }
      }, 1000);
    }
    return () => {
      clearInterval(auctionInterval);
    };
  }, [nftId]);

  const checkAuctionEndOrNot = async (nftId) => {
    try {
      // const data = await fetchWinningBidByNftId(nftId);
      console.log({ data });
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
    console.log('aaaaaaaaaaa');
  };

  //spinner
  let spinner = (
    <div className='spinner'>
      <Spin size='large' />
    </div>
  );

  return (
    <>
      {loading ? (
        spinner
      ) : (
        <>
          <section className='auction-asset-details-sec d-none'>
            <div className='container'>
              <div className='row'>
                <div className='col col-6'>
                  <div className='auction-asset-details-item-wrapper'>
                    <img src='https://via.placeholder.com/490x330' alt='' />
                  </div>
                </div>
                <div className='col col-6'>
                  <div className='auction-asset-info-wrapper'>
                    <div className='auction-asset-info-title'>
                      <h1>Item Name</h1>
                      <span className='desc'>{`View on Etherscan >>`}</span>
                    </div>
                    <div className='auction-asset-collection'>
                      <label className='auction-asset-part-title'>
                        Collection
                      </label>
                      <p>Bored Ape Yacht Club</p>
                    </div>
                    <div className='auction-asset-main-price'>
                      <label className='auction-asset-part-title'>
                        Current bid -- Reserve price met!
                      </label>
                      <h2 className='asset-main-price'>1.23 ETH</h2>
                      <p>Bored Ape Yacht Club</p>
                    </div>
                    <div className='btn-wrapper'>
                      <button>PACE A BID</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div>
            <div>
              <div>
                {nftDataObj.type === 'video/mp4' ||
                nftDataObj.type === 'video/mov' ? (
                  <div className='events-vid-cont'>
                    <video
                      src={nftDataObj.url}
                      type={'video/mp4'}
                      autoPlay
                      muted
                      loop
                    />
                  </div>
                ) : (
                  <div className='events-img-cont'>
                    <img
                      className='events-img-cont-img'
                      src={nftDataObj.url}
                      alt={''}
                    />
                  </div>
                )}
              </div>
              <div>
                <h4>About</h4>
                <div>{nftDataObj.collection_description}</div>
              </div>
            </div>
            <div>
              <h1>{`${nftDataObj.collection_name}#${nftDataObj.token_id}`}</h1>
              <a
                href={` https://etherscan.io/token/${nftDataObj.contract_address}?a=${nftDataObj.token_id}`}
                target={'_blank'}
                rel='noreferrer'
              >
                View on Etherscan
              </a>
              <span>Collection</span>
              <h5>{nftDataObj.collection_name}</h5>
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
                  <PlaceBidButton
                    eventAuctionStart={eventDetail?.event_auction_start}
                    eventAuctionEnd={eventDetail?.event_auction_end}
                  />
                  <button onClick={() => approveForAll()}>
                    Approve For all
                  </button>
                </>
              )}
              <AuctionBidFeed
                nftDataObj={nftDataObj}
                nftId={nftId}
                liveEthPriceInDollar={liveEthPriceInDollar}
              />
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default NftDetail;
