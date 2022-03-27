import { Table, Space, Pagination, Button } from 'antd';
import { useRouter } from 'next/router';
import { useLayoutEffect, useState, useEffect } from 'react';
import { openNotificationWithIcon } from '../../../src/utils/helper';
import {
  onValue,
  orderByKey,
  query,
  ref,
  endAt,
  limitToLast,
} from 'firebase/database';
import { db } from '../../../firebase';
import DashBoardWrapper from '../../../components/partials/admin/DashBoardWrapper';
const ApproveEvent = ({ setAdminWallet, adminWallet }) => {
  const router = useRouter();
  //loader
  const [loading, setLoading] = useState(false);
  //data state
  const [eventsDataState, setEventsDataState] = useState([]);
  const [eventsDataKeyState, setEventsDataKeyState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [totalEventDataCountState, setTotalEventDataCountState] = useState(1);

  useEffect(() => {
    if (eventsDataState.length === 0 && currentPageState > 1) {
      setCurrentPageState(currentPageState - 1);
      setTotalEventDataCountState(eventsDataKeyState.length);
      getEvents(currentPageState - 1);
    }
  }, [eventsDataState]);

  const columns = [
    {
      title: 'No',
      render: (text, record, index) => {
        return `${(currentPageState - 1) * pageDataSizeState + index + 1}`;
      },
    },
    {
      title: 'Event Name',
      dataIndex: 'event_name',
      key: 'collection_name',
    },
    {
      title: 'Venue Name',
      dataIndex: 'venue_name',
      key: 'collection_name',
    },
    {
      title: 'Event Auction Start',
      dataIndex: 'event_auction_start',
      key: 'collection_name',
    },
    {
      title: 'Event Auction End',
      dataIndex: 'event_auction_end',
      key: 'collection_name',
    },
    {
      title: 'Actions',
      width: '10%',
      key: 'action',
      render: (text) => (
        <Space size='middle'>
          <span
            className='view-all-nft-btn'
            onClick={() => {
              router.push({
                pathname: `/admin/approve-nft/nft/${text.event_name}`,
              });
            }}
          >
            View all NFT
          </span>
        </Space>
      ),
    },
  ];

  useLayoutEffect(() => {
    getAllEventCount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //get all Event data count
  const getAllEventCount = () => {
    try {
      setLoading(true);
      const eventDataRef = ref(db, 'events');
      onValue(
        eventDataRef,
        (snapshot) => {
          const size = snapshot.size;
          size === 0 && setLoading(false);
          size && setTotalEventDataCountState(size);
          let tempArray = [];
          snapshot.forEach(function (childSnapshot) {
            tempArray.push(childSnapshot.key);
          });
          tempArray = tempArray.reverse();
          setEventsDataKeyState(tempArray);
          tempArray.length > 0 && getEvents(undefined, undefined, tempArray);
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

  const getEvents = (
    currentPage = currentPageState,
    pageDataSize = pageDataSizeState,
    eventsDataKeys = eventsDataKeyState
  ) => {
    try {
      setLoading(true);
      const start = eventsDataKeys[(currentPage - 1) * pageDataSize];
      if (!start) {
        setEventsDataState([]);
        setLoading(false);
        return;
      }
      const eventRef = query(
        ref(db, 'events'),
        orderByKey(),
        endAt(start),
        limitToLast(pageDataSize)
      );
      onValue(
        eventRef,
        (snapshot) => {
          const data = snapshot.val();
          let eventDataArray = Object.keys(data).map((key) => ({
            ...data[key],
            key: key,
          }));
          setEventsDataState(eventDataArray);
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

  const onChangePage = async (page, pageSize) => {
    try {
      await getEvents(page, pageSize);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.log(err.message);
    }
    setPageDataSizeState(pageSize);
    setCurrentPageState(page);
  };

  return (
    <DashBoardWrapper
      setAdminWallet={setAdminWallet}
      adminWallet={adminWallet}
      btnVisible={true}
    >
      <Table
        className=''
        columns={columns}
        dataSource={eventsDataState.reverse()}
        loading={loading}
        pagination={false}
        locale={{
          emptyText: 'No data found!',
        }}
      />
      {eventsDataState.length > 0 && (
        <Pagination
          showSizeChanger
          onChange={onChangePage}
          current={currentPageState}
          total={totalEventDataCountState}
          pageSizeOptions={['10', '20', '50']}
          responsive={true}
          showTotal={(totalEventDataCountState, range) =>
            `${range[0]}-${range[1]} of  ${totalEventDataCountState} items`
          }
        />
      )}
    </DashBoardWrapper>
  );
};

export default ApproveEvent;
