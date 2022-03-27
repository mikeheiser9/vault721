import { useState, useLayoutEffect, Fragment } from 'react';

import VoneHeader from '../../components/VoneHeader';
import VoneFooter from '../../components/VoneFooter';
import Slider from 'react-slick';
import { onValue, ref } from 'firebase/database';
import { db } from '../../firebase';
import { Pagination } from 'antd';
import PastEventCarousel from '../../components/PastEventCarousel';

//spinner
let spinner = (
  <div className='site-spinner'>
    <div className='spin-loader' aria-hidden='true'></div>
  </div>
);

const PastEvents = (props) => {
  const [loading, setLoading] = useState(false);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(5);
  const [totalPastEventDataCountState, setTotalPastEventDataCountState] =
    useState(1);
  const [pastEventsDataState, setPastEventsDataState] = useState([]);
  const [pastEventsCurrentPageDataState, setPastEventsCurrentPageDataState] =
    useState([]);

  useLayoutEffect(() => {
    getPastEvents(undefined, undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getPastEvents = (
    currentPage = currentPageState,
    pageDataSize = pageDataSizeState
  ) => {
    try {
      setLoading(true);
      const start = (currentPage - 1) * pageDataSize;
      const eventRef = ref(db, 'pastEvents');
      onValue(
        eventRef,
        (snapshot) => {
          const data = snapshot.val();
          let pastEventDataArray = Object.keys(data).map((key) => ({
            ...data[key],
            key: key,
          }));
          let sortData = pastEventDataArray.sort(
            (a, b) => b.event_date_time_stamp - a.event_date_time_stamp
          );
          setTotalPastEventDataCountState(sortData.length);
          const tempCurrentPageData = sortData.slice(
            start,
            currentPage * pageDataSize
          );
          setPastEventsCurrentPageDataState(tempCurrentPageData);
          setPastEventsDataState(sortData);
          setLoading(false);
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      setLoading(false);
      console.log('err', err.message);
      openNotificationWithIcon('error', 'server error!');
    }
  };

  const onChangePage = async (page, pageSize) => {
    try {
      const start = (page - 1) * pageSize;
      const tempCurrentPageData = pastEventsDataState.slice(
        start,
        page * pageSize
      );
      setPastEventsCurrentPageDataState(tempCurrentPageData);
    } catch (err) {
      console.log(err.message);
    }
    setPageDataSizeState(pageSize);
    setCurrentPageState(page);
  };

  return (
    <>
      {loading ? (
        spinner
      ) : (
        <>
          <VoneHeader {...props} />
          <section className='past-events-section auction-section'>
            <div className='container'>
              <div className='row'>
                <div className='col-12'>
                  <div className='main-title'>
                    <label>PREVIOUS EVENTS</label>
                  </div>
                </div>
              </div>
              {pastEventsCurrentPageDataState.length > 0 &&
                pastEventsCurrentPageDataState.map((event, index) => (
                  <PastEventCarousel key={index} event={event} index={index} />
                ))}
            </div>
            <div className='container'>
              <Pagination
                className='cs-pagination'
                size='small'
                pageSize={5}
                responsive={true}
                onChange={onChangePage}
                current={currentPageState}
                total={totalPastEventDataCountState}
              />
            </div>
          </section>
          <VoneFooter />
        </>
      )}
    </>
  );
};

export default PastEvents;
