import { useRouter } from 'next/router';
import { useEffect, useState, useLayoutEffect } from 'react';
import BaseSoldNftCardAuction from '../../components/BaseNftCardAuction';
import { isObject } from 'lodash';
import AuctionTimer from '../../components/AuctionTimer';
import { checkAuctionStage, getEthToDollarPrice } from '../../src/utils/helper';
import VoneHeader from '../../components/VoneHeader';
import VoneFooter from '../../components/VoneFooter';
import {
  endAt,
  equalTo,
  limitToFirst,
  limitToLast,
  onValue,
  orderByChild,
  orderByKey,
  query,
  ref,
  startAt,
} from 'firebase/database';
import { db } from '../../firebase';
import { fetchNftByEventName } from '../../src/services/nft';
import { replace, startCase } from 'lodash';
import { fetchNftBundleByEventName } from '../../src/services/bundle';
import BaseSoldNftBundleCardAuction from '../../components/BaseNftBundleCardAuction';
import { getAllPastEventCount } from '../../src/services/pastEvent';

//spinner
let spinner = (
  <div className='site-spinner'>
    <div className='spin-loader' aria-hidden='true'></div>
  </div>
);

const PastEvents = (props) => {
  const [eventDetail, setEventDetail] = useState(false);
  const [loading, setLoading] = useState(false);

  const [pastEventsDataKeyState, setPastEventsDataKeyState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(5);
  const [totalEventDataCountState, setTotalEventDataCountState] = useState(1);
  const [pastEventsDataState, setPastEventsDataState] = useState([]);
  const eventTitle = eventDetail.event_name;

  useLayoutEffect(() => {
    getAllPastEventCountFunc();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //fetch event details
  const getAllPastEventCountFunc = async () => {
    try {
      setLoading(true);
      const countData = await getAllPastEventCount();

      const size = countData.size;
      size === 0 && setLoading(false);
      size && setTotalEventDataCountState(size);

      let keyArray = countData.keyArray;

      console.log({ keyArray });
      setPastEventsDataKeyState(keyArray);
      keyArray.length > 0 && getPastEvents(undefined, undefined, keyArray);
    } catch (err) {
      console.log(err.message);
    }
  };

  const getPastEvents = (
    currentPage = currentPageState,
    pageDataSize = pageDataSizeState,
    pastEventsDataKeys = pastEventsDataKeyState
  ) => {
    try {
      currentPage = 2;
      setLoading(true);
      const start = pastEventsDataKeys[(2 - 1) * pageDataSize];
      if (!start) {
        setEventsDataState([]);
        setLoading(false);
        return;
      }

      console.log({ start });
      console.log({ pageDataSize });
      const eventRef = query(
        ref(db, 'pastEvents'),
        // orderByChild('event_date_time_stamp'),
        orderByKey(),
        // startAt('-MyCpG78CRie55uA2UEX'),
        endAt('-MyCozxMtMMSZGpNxWQF')
        // limitToLast(pageDataSize)
        // limitToFirst(pageDataSize)
      );
      onValue(
        eventRef,
        (snapshot) => {
          let data = [];
          snapshot.forEach(function (child) {
            data.push({ ...child.val(), key: child.key });
          });
          console.log({ data });
          //   if (data) {
          //     let pastEventDataArray = Object.keys(data).map((key) => ({
          //       ...data[key],
          //       key: key,
          //     }));
          //   setPastEventsDataState(data);
          //   }
        },
        {
          onlyOnce: true,
        }
      );
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.log('err', err.message);
      openNotificationWithIcon('error', 'server error!');
    }
  };

  return (
    <>
      {loading ? (
        spinner
      ) : (
        <>
          <VoneHeader {...props} />
          <section className='auction-section'>
            <div className='container'>
              <div className='row'>
                <div className='col col-12 mx-auto'>
                  <div className='auction-section-title'>
                    <h1 className='title'>
                      {startCase(replace(eventTitle, '-', ' '))}
                    </h1>
                    <label className='sub-title'>About the event</label>
                    {eventDetail?.event_image ? (
                      <img
                        className='title-img'
                        src={`${process.env.NEXT_PUBLIC_API_URL}${eventDetail?.event_image}`}
                        alt={'profile'}
                      />
                    ) : (
                      <img
                        className='title-img'
                        src={'../imgs/vone-hompage-assets/jimmy.png'}
                        alt={'profile'}
                      />
                    )}
                    {pastEventsDataState &&
                      Object.keys(pastEventsDataState).map((key, index) => (
                        <p key={index}>{pastEventsDataState[key].event_date}</p>
                      ))}
                    <p className='desc'>{eventDetail.event_description}</p>
                  </div>
                </div>
              </div>
              <div className='row'></div>
            </div>
          </section>
          <VoneFooter />
        </>
      )}
    </>
  );
};

export default PastEvents;
