import { Table, Space, Pagination, Button, Modal } from 'antd';
import { useRouter } from 'next/router';
import { useLayoutEffect, useState, useEffect } from 'react';
import { openNotificationWithIcon } from '../../../src/utils/helper';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import {
  onValue,
  orderByKey,
  query,
  ref,
  endAt,
  limitToLast,
  remove,
} from 'firebase/database';
import { db } from '../../../firebase';
import DashBoardWrapper from '../../../components/partials/admin/DashBoardWrapper';
const RSVP = () => {
  const router = useRouter();
  //loader
  const [loading, setLoading] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  //data state
  const [eventDataState, setEventDataState] = useState([]);
  const [eventDataKeyState, setEventDataKeyState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [totalEventDataCountState, setTotalEventDataCountState] = useState(1);
  const [deleteConfirmModalVisible, setDeleteConfirmModalVisible] =
    useState(false);
  const [eventIdToBeDeleted, setEventIdToBeDeleted] = useState(false);

  useEffect(() => {
    if (eventDataState.length === 0 && currentPageState > 1) {
      setCurrentPageState(currentPageState - 1);
      setTotalEventDataCountState(eventDataKeyState.length);
      getEvents(currentPageState - 1);
    }
  }, [eventDataState]);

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
      key: 'event_name',
    },
    {
      title: 'MAX Guests',
      dataIndex: 'max_guests',
      key: 'max_guests',
    },
    {
      title: 'Actions',
      key: 'action',
      width: '20%',
      render: (text) => (
        <Space size='middle'>
          <span
            onClick={() => {
              router.push({
                pathname: `/admin/rsvp/edit/${text.key}`,
              });
            }}
          >
            <EditOutlined className='edit-btn-icon' />
          </span>
          <span
            onClick={() => {
              setEventIdToBeDeleted(text.key);
              setDeleteConfirmModalVisible(true);
            }}
          >
            <DeleteOutlined className='delete-btn-icon' />
          </span>
          <span
            className='view-all-nft-btn'
            onClick={() => {
              router.push({
                pathname: `/admin/guest-user/${text.event_name}`,
              });
            }}
          >
            View-all-user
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
      const EventDataRef = ref(db, 'event-rsvp');
      onValue(
        EventDataRef,
        (snapshot) => {
          const size = snapshot.size;
          size === 0 && setLoading(false);
          size && setTotalEventDataCountState(size);
          let tempArray = [];
          snapshot.forEach(function (childSnapshot) {
            tempArray.push(childSnapshot.key);
          });
          tempArray = tempArray.reverse();
          setEventDataKeyState(tempArray);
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
    eventDataKeys = eventDataKeyState
  ) => {
    try {
      setLoading(true);
      const start = eventDataKeys[(currentPage - 1) * pageDataSize];
      if (!start) {
        setEventDataState([]);
        setLoading(false);
        return;
      }
      const eventRef = query(
        ref(db, 'event-rsvp'),
        orderByKey(),
        endAt(start),
        limitToLast(pageDataSize)
      );
      onValue(
        eventRef,
        (snapshot) => {
          const data = snapshot.val();
          let EventDataArray = Object.keys(data).map((key) => ({
            ...data[key],
            key: key,
          }));
          setEventDataState(EventDataArray);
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
      getEvents(page, pageSize);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.log(err.message);
    }
    setPageDataSizeState(pageSize);
    setCurrentPageState(page);
  };

  //for delete NFT
  const handleDeleteEvent = async () => {
    if (eventIdToBeDeleted) {
      try {
        setDeleteLoader(true);
        remove(ref(db, `event-rsvp/${eventIdToBeDeleted}`));
        const filteredData = eventDataState.filter(
          (data) => data.key !== eventIdToBeDeleted
        );
        setEventDataState(filteredData);
        setDeleteLoader(false);
        setDeleteConfirmModalVisible(false);
        openNotificationWithIcon('success', 'Successfully deleted');
      } catch (err) {
        console.log('err', err.message);
        setDeleteLoader(false);
        setDeleteConfirmModalVisible(false);
        openNotificationWithIcon('error', 'server error!');
      }
    }
  };

  return (
    <DashBoardWrapper>
      <Button
        type='primary'
        shape='round'
        icon={<PlusOutlined />}
        size='large'
        className='row'
        onClick={() => router.push('/admin/rsvp/add')}
      >
        Add new
      </Button>
      <Table
        className=''
        eventIdToBeDeleted
        columns={columns}
        dataSource={eventDataState.reverse()}
        loading={loading}
        pagination={false}
        locale={{
          emptyText: 'No data found!',
        }}
      />
      {eventDataState.length > 0 && (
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
      <Modal
        className='admin-modal'
        title='Are you sure you want to delete this Event RSVP ?'
        visible={deleteConfirmModalVisible}
        onOk={handleDeleteEvent}
        onCancel={() => {
          setDeleteConfirmModalVisible(false);
          setEventIdToBeDeleted(false);
        }}
        closable={false}
        okButtonProps={{
          loading: deleteLoader,
          disabled: deleteLoader,
        }}
      ></Modal>
    </DashBoardWrapper>
  );
};

export default RSVP;
