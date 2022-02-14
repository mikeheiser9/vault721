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
import { fetchNFTByTokenID } from '../../../src/services/nft';
import { getEthToDollarPrice } from '../../../src/utils/helper';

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
    return () => clearInterval(interval);
  }, []);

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

  //spinner
  let spinner = (
    <div className='site-spinner'>
      {/* <Spin size='large' /> */}
      <div class="spin-loader" aria-hidden="true"></div>
    </div>
  );

  return (
    <>
      {loading ? (
        spinner
      ) : (
        <>
          <section className="auction-asset-details-sec">
            <div className="container">
              <div className="row">
                <div className="col col-6">
                  <div className="auction-asset-details-item-wrapper">
                    <img src="https://via.placeholder.com/490x330" alt="" />
                  </div>
                  <div className="auction-asset-detail-about">
                    <h4>About</h4>
                    <p>I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. Feel free to drag and drop me anywhere you like on your page.</p>
                  </div>
                </div>
                <div className="col col-6">
                  <div className="auction-asset-info-wrapper">
                    <div className="auction-asset-info-title">
                      <h1>Item Name</h1>
                      <span className="desc">View on Etherscan >></span>
                    </div>
                    <div className="auction-asset-collection">
                      <label className="auction-asset-part-title">Collection</label>
                      <p>Bored Ape Yacht Club</p>
                    </div>
                    <div className="auction-asset-main-price">
                      <label className="auction-asset-part-title">Current bid -- Reserve price met!</label>
                      <h2 className="asset-main-price">1.23 ETH</h2>
                      <p>$2,000</p>
                    </div>
                    <div className="auction-asset-time-counter">
                      <label className="auction-asset-part-title">Auction ends in</label>
                      <h2 className="asset-main-time-count">12 34 56</h2>
                      <p>$2,000</p>
                    </div>
                    <div className="btn-wrapper">
                      <button>PACE A BID</button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row bidding-history-row">
                <div className="col col-10 mx-auto">
                  <div className="bidding-history-main-wrapper">
                    <div className="bidding-history-title">
                      <h3>Bidding history</h3>
                    </div>
                    <div className="bidding-history-listing">
                      <div className="bidding-history-item active">
                        <div className="inner">
                          <p className='desc-title'>Bid placed by YOU</p>
                          <p className='crypto-ex'>1.23 ETH</p>
                          <p className='date'>March 1st, 2021 at 1:23pm</p>
                          <p className="price">$2,000</p>
                        </div>
                      </div>
                      <div className="bidding-history-item">
                        <div className="inner">
                          <p className='desc-title'>Bid placed by YOU</p>
                          <p className='crypto-ex'>1.23 ETH</p>
                          <p className='date'>March 1st, 2021 at 1:23pm</p>
                          <p className="price">$2,000</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>


          <div className='d-none'>
            <div>
              <div>
                {nftDataObj.type === 'video/mp4' || nftDataObj.type === 'video/mov' ? (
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
                    <img className='events-img-cont-img' src={nftDataObj.url} alt={''} />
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
