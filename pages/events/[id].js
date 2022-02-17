import { useRouter } from 'next/router';
import { useEffect } from 'react';
import BaseSoldNftCardAuction from '../../components/BaseNftCardAuction';
import { isObject } from 'lodash';
import { fetchNftByEventName } from '../../src/services/nft';
import { fetchEventByEventName } from '../../src/services/event';
import { useState } from 'react/cjs/react.development';
import { Spin } from 'antd';
import AuctionTimer from '../../components/AuctionTimer';
import { getEthToDollarPrice } from '../../src/utils/helper';
import VoneHeader from '../../components/VoneHeader';

//spinner
let spinner = (
  <div className='site-spinner'>
    {/* <Spin size='large' /> */}
    <div className='spin-loader' aria-hidden='true'></div>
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
          <VoneHeader {...props} />
          <section className='auction-section-banner'></section>
          <section className='auction-section'>
            <div className='container'>
              <div className='row'>
                <div className='col col-12 mx-auto'>
                  <div className='auction-section-title'>
                    <h1 className='title'>{eventDetail.event_name}</h1>
                    <label className='sub-title'>About the event</label>
                    <img
                      className='title-img'
                      src={'../imgs/vone-hompage-assets/jimmy.png'}
                      alt={'profile'}
                    />
                    <p className='desc'>{eventDetail.event_description}</p>
                  </div>
                </div>
              </div>
              <div className='row'>
                {eventDetail && (
                  <AuctionTimer
                    eventAuctionStart={eventDetail.event_auction_start}
                    eventAuctionEnd={eventDetail.event_auction_end}
                    page='event'
                  />
                )}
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
          </section>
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
