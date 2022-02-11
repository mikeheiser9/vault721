import { useRouter } from 'next/router';
import { useEffect } from 'react';
import BaseSoldNftCardAuction from '../../components/BaseNftCardAuction';
import { isObject } from 'lodash';
import { fetchNftByEventName } from '../../src/services/nft';
import { fetchEventByEventName } from '../../src/services/event';
import { useState } from 'react/cjs/react.development';
import { Spin } from 'antd';
import AuctionTimer from '../../components/AuctionTimer';
import axios from 'axios';
import { getEthToDollarPrice } from '../../src/utils/helper';

//spinner
let spinner = (
  <div className='spinner'>
    <Spin size='large' />
  </div>
);

const Events = (props) => {
  const router = useRouter();
  const { id } = router.query;
  const [nftDataObj, setNftDataObj] = useState({});
  const [eventDetail, setEventDetail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [liveEthPriceInDollar, setLiveEthPriceInDollar] = useState(false);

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
    setLoading(true);
    id &&
      Promise.all([fetchNftByEventNameFunc(id), fetchEventByEventNameFunc(id)])
        .then(() => {
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
  }, [id]);

  //for fetch nft by event name
  const fetchNftByEventNameFunc = async (id) => {
    return new Promise(async (res, rej) => {
      try {
        const data = await fetchNftByEventName(id);
        data && isObject(data) && setNftDataObj(data);
        res();
      } catch (err) {
        rej(err);
      }
    });
  };

  //fetch event details
  const fetchEventByEventNameFunc = async (id) => {
    return new Promise(async (res, rej) => {
      try {
        const data = await fetchEventByEventName(id);
        data && isObject(data) && setEventDetail(Object.values(data)[0]);
        res();
      } catch (err) {
        rej(err);
      }
    });
  };

  return (
    <>
      {loading ? (
        spinner
      ) : (
        <>

          <section className="auction-section-banner">

          </section>

          <section className="auction-section">
            <div className="container">
              <div className="row">
                <div className="col col-12">
                  <div className="auction-section-title">
                    <h1 className='title'>YACHT WEEK</h1>
                    <label className='sub-title'>// About the event</label>
                    <img className='title-img' src="https://via.placeholder.com/150" alt="" />
                    <p className="desc">I'm a paragraph. Click here to add your own text and edit me. It’s easy. Just click “Edit Text” or double click me to add your own content and make changes to the font. Feel free to drag and drop me anywhere you like on your page.</p>
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col col-10 mx-auto">
                  <div className="auction-status-wrapper">
                    <h4 className="auction-status-title">Auction Starts in</h4>
                    <p className='auction-status-time'>1 hr 27 min 45 seconds</p>
                  </div>
                </div>
                <div className="col col-3">
                  <div className="auction-card">
                    <div className="card-header">
                      <div className="auction-card-title">
                        <span>Starting Bid</span>
                      </div>
                      <div className="auction-card-price">
                        <p><span>10 ETH</span><span>| $2000</span></p>
                      </div>
                    </div>
                    <div className="card-body">
                      <div className="auction-asset-wrapper">
                        <img src="https://via.placeholder.com/500" alt="" />
                      </div>
                      <div className="auction-asset-details">
                        <p>Item Name</p>
                      </div>
                      <div className="auction-asset-colletion-wrap">
                        <p>Collection Floor </p>
                        <p>10 ETH</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col col-3">
                  <div className="auction-card">
                    <div className="card-header">
                      <div className="auction-card-title">
                        <span>Starting Bid</span>
                      </div>
                      <div className="auction-card-price">
                        <p><span>10 ETH</span><span>| $2000</span></p>
                      </div>
                    </div>
                    <div className="card-body">
                      <div className="auction-asset-wrapper">
                        <img src="https://via.placeholder.com/500" alt="" />
                      </div>
                      <div className="auction-asset-details">
                        <p>Item Name</p>
                      </div>
                      <div className="auction-asset-colletion-wrap">
                        <p>Collection Floor </p>
                        <p>10 ETH</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col col-3">
                  <div className="auction-card">
                    <div className="card-header">
                      <div className="auction-card-title">
                        <span>Starting Bid</span>
                      </div>
                      <div className="auction-card-price">
                        <p><span>10 ETH</span><span>| $2000</span></p>
                      </div>
                    </div>
                    <div className="card-body">
                      <div className="auction-asset-wrapper">
                        <img src="https://via.placeholder.com/500" alt="" />
                      </div>
                      <div className="auction-asset-details">
                        <p>Item Name</p>
                      </div>
                      <div className="auction-asset-colletion-wrap">
                        <p>Collection Floor </p>
                        <p>10 ETH</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col col-3">
                  <div className="auction-card">
                    <div className="card-header">
                      <div className="auction-card-title">
                        <span>Starting Bid</span>
                      </div>
                      <div className="auction-card-price">
                        <p><span>10 ETH</span><span>| $2000</span></p>
                      </div>
                    </div>
                    <div className="card-body">
                      <div className="auction-asset-wrapper">
                        <img src="https://via.placeholder.com/500" alt="" />
                      </div>
                      <div className="auction-asset-details">
                        <p>Item Name</p>
                      </div>
                      <div className="auction-asset-colletion-wrap">
                        <p>Collection Floor </p>
                        <p>10 ETH</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className={'vOne-events-cont'}>
            <div className={'vOne-events-top-banner'} >{console.log(props)}</div>
            <div className={'vOne-events-info-cont'}>
              <h1>{eventDetail.event_name}</h1>
              <h4>About the event</h4>
              <img
                src={'../imgs/vone-hompage-assets/jimmy.png'}
                alt={'profile'}
              />
              <p>{eventDetail.event_description}</p>
            </div>
            <AuctionTimer
              eventAuctionStart={eventDetail.event_auction_start}
              eventAuctionEnd={eventDetail.event_auction_end}
            />
            <div className='vOne-events-cards'>
              {Object.values(nftDataObj).map((value, index) => (
                <BaseSoldNftCardAuction
                  listPrice={value.starting_bid}
                  dollars={liveEthPriceInDollar}
                  floor={value.reserve_price}
                  collection={value.collection_name}
                  url={value.url}
                  extension={value.type}
                  key={index}
                  tokenId={value.token_id}
                  contractAddress={value.contract_address}
                  nftData={value}
                  eventDetail={eventDetail}
                />
              ))}
            </div>
          </div>


        </>


      )}
    </>
  );
};

export default Events;

// export async function getServerSideProps(props) {
//   // Fetch data from external API
// //   const res = await fetch(`https://.../data`)
// //   const data = await res.json()

//   // Pass data to the page via props
//   return { props: { props.eventDummy } }
// }
