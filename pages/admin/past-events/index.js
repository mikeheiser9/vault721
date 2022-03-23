import { Table, Space, Pagination, Button } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useLayoutEffect, useState, useEffect } from 'react';
import { openNotificationWithIcon } from '../../../src/utils/helper';
import Modal from 'antd/lib/modal/Modal';
import {
  onValue,
  orderByKey,
  query,
  ref,
  remove,
  endAt,
  limitToLast,
} from 'firebase/database';
import { db } from '../../../firebase';
import DashBoardWrapper from '../../../components/partials/admin/DashBoardWrapper';
const PastEvent = () => {
  const router = useRouter();
  //loader
  const [loading, setLoading] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  //data state
  const [pastEventsDataState, setPastEventsDataState] = useState([]);
  const [pastEventsDataKeyState, setPastEventsDataKeyState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [totalPastEventDataCountState, setTotalPastEventDataCountState] =
    useState(1);
  const [pastEventIdToBeDeleted, setPastEventIdToBeDeleted] = useState(false);
  //handle modal
  const [deleteConfirmModalVisible, setDeleteConfirmModalVisible] =
    useState(false);

  useEffect(() => {
    if (pastEventsDataState.length === 0 && currentPageState > 1) {
      setCurrentPageState(currentPageState - 1);
      setTotalPastEventDataCountState(pastEventsDataKeyState.length);
      getPastEvents(currentPageState - 1);
    }
  }, [pastEventsDataState]);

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
      title: 'Event Date',
      dataIndex: 'event_date',
      key: 'event_date',
    },
    {
      title: 'Actions',
      width: '10%',
      key: 'action',
      render: (text) => (
        <Space size='middle'>
          <span
            onClick={() => {
              router.push({
                pathname: `/admin/past-events/edit/${text.key}`,
              });
            }}
          >
            <EditOutlined className='edit-btn-icon' />
          </span>
          <span
            onClick={() => {
              setPastEventIdToBeDeleted(text.key);
              setDeleteConfirmModalVisible(true);
            }}
          >
            <DeleteOutlined className='delete-btn-icon' />
          </span>
        </Space>
      ),
    },
  ];

  useLayoutEffect(() => {
    getAllPastEventCount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //get all PastEvent data count
  const getAllPastEventCount = () => {
    try {
      setLoading(true);
      const pastEventDataRef = ref(db, 'pastEvents');
      onValue(
        pastEventDataRef,
        (snapshot) => {
          const size = snapshot.size;
          size === 0 && setLoading(false);
          size && setTotalPastEventDataCountState(size);
          let tempArray = [];
          snapshot.forEach(function (childSnapshot) {
            tempArray.push(childSnapshot.key);
          });
          tempArray = tempArray.reverse();
          setPastEventsDataKeyState(tempArray);
          tempArray.length > 0 &&
            getPastEvents(undefined, undefined, tempArray);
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

  const getPastEvents = (
    currentPage = currentPageState,
    pageDataSize = pageDataSizeState,
    pastEventsDataKeys = pastEventsDataKeyState
  ) => {
    try {
      setLoading(true);
      const start = pastEventsDataKeys[(currentPage - 1) * pageDataSize];
      if (!start) {
        setPastEventsDataState([]);
        setLoading(false);
        return;
      }
      const pastEventRef = query(
        ref(db, 'pastEvents'),
        orderByKey(),
        endAt(start),
        limitToLast(pageDataSize)
      );
      onValue(
        pastEventRef,
        (snapshot) => {
          const data = snapshot.val();
          let pastEventDataArray = Object.keys(data).map((key) => ({
            ...data[key],
            key: key,
          }));
          setPastEventsDataState(pastEventDataArray);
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
      await getPastEvents(page, pageSize);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.log(err.message);
    }
    setPageDataSizeState(pageSize);
    setCurrentPageState(page);
  };

  //for delete PastEvent
  const handleDeletePastEvent = async () => {
    if (pastEventIdToBeDeleted) {
      try {
        setDeleteLoader(true);
        await remove(ref(db, `pastEvents/${pastEventIdToBeDeleted}`));
        let tempPastEventsDataKeys = pastEventsDataKeyState.filter(
          (key) => key !== pastEventIdToBeDeleted
        );
        setPastEventsDataKeyState(tempPastEventsDataKeys);
        setTotalPastEventDataCountState(tempPastEventsDataKeys.length);
        getPastEvents(undefined, undefined, tempPastEventsDataKeys);
        setDeleteLoader(false);
        setDeleteConfirmModalVisible(false);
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
        onClick={() => router.push('/admin/past-events/add')}
      >
        Add new
      </Button>
      <Table
        className=''
        columns={columns}
        dataSource={pastEventsDataState.reverse()}
        loading={loading}
        pagination={false}
        locale={{
          emptyText: 'No data found!',
        }}
      />
      {pastEventsDataState.length > 0 && (
        <Pagination
          showSizeChanger
          onChange={onChangePage}
          current={currentPageState}
          total={totalPastEventDataCountState}
          pageSizeOptions={['10', '20', '50']}
          responsive={true}
          showTotal={(totalPastEventDataCountState, range) =>
            `${range[0]}-${range[1]} of  ${totalPastEventDataCountState} items`
          }
        />
      )}
      <Modal
        className='admin-modal'
        title='Are you sure you want to delete this PastEvent ?'
        visible={deleteConfirmModalVisible}
        onOk={handleDeletePastEvent}
        onCancel={() => {
          setDeleteConfirmModalVisible(false);
          setPastEventIdToBeDeleted(false);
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

export default PastEvent;
