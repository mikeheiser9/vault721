import { Table, Space, Pagination, Button } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useLayoutEffect, useRef, useState, useEffect } from 'react';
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
const Bundle = () => {
  const router = useRouter();
  //loader
  const [loading, setLoading] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  //data state
  const [bundlesDataState, setBundlesDataState] = useState([]);
  const [bundlesDataKeyState, setBundlesDataKeyState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [totalBundleDataCountState, setTotalBundleDataCountState] = useState(1);
  const [bundleIdToBeDeleted, setBundleIdToBeDeleted] = useState(false);
  //handle modal
  const [deleteConfirmModalVisible, setDeleteConfirmModalVisible] =
    useState(false);

  useEffect(() => {
    if (bundlesDataState.length === 0 && currentPageState > 1) {
      setCurrentPageState(currentPageState - 1);
      setTotalBundleDataCountState(bundlesDataKeyState.length);
      getBundles(currentPageState - 1);
    }
  }, [bundlesDataState]);

  const columns = [
    {
      title: 'No',
      render: (text, record, index) => {
        return `${(currentPageState - 1) * pageDataSizeState + index + 1}`;
      },
    },
    {
      title: 'Bundle Name',
      dataIndex: 'bundle_name',
      key: 'bundle_name',
    },
    {
      title: 'Bundle Reserve Price',
      dataIndex: 'bundle_reserve_price',
      key: 'bundle_reserve_price',
      sorter: (a, b) => a.bundle_reserve_price - b.bundle_reserve_price,
    },
    {
      title: 'Starting Bid',
      dataIndex: 'starting_bid',
      key: 'starting_bid',
      sorter: (a, b) => a.starting_bid - b.starting_bid,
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
                pathname: `/admin/bundle/edit/${text.key}`,
              });
            }}
          >
            <EditOutlined className='edit-btn-icon' />
          </span>
          <span
            onClick={() => {
              setBundleIdToBeDeleted(text.key);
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
    getAllBundleCount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //get all Bundle data count
  const getAllBundleCount = () => {
    try {
      setLoading(true);
      const bundleDataRef = ref(db, 'bundles');
      onValue(
        bundleDataRef,
        (snapshot) => {
          const size = snapshot.size;
          size === 0 && setLoading(false);
          size && setTotalBundleDataCountState(size);
          let tempArray = [];
          snapshot.forEach(function (childSnapshot) {
            tempArray.push(childSnapshot.key);
          });
          tempArray = tempArray.reverse();
          setBundlesDataKeyState(tempArray);
          tempArray.length > 0 && getBundles(undefined, undefined, tempArray);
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

  const getBundles = (
    currentPage = currentPageState,
    pageDataSize = pageDataSizeState,
    bundlesDataKeys = bundlesDataKeyState
  ) => {
    try {
      setLoading(true);
      const start = bundlesDataKeys[(currentPage - 1) * pageDataSize];
      if (!start) {
        setBundlesDataState([]);
        setLoading(false);
        return;
      }
      const bundleRef = query(
        ref(db, 'bundles'),
        orderByKey(),
        endAt(start),
        limitToLast(pageDataSize)
      );
      onValue(
        bundleRef,
        (snapshot) => {
          const data = snapshot.val();
          let bundleDataArray = Object.keys(data).map((key) => ({
            ...data[key],
            key: key,
          }));
          setBundlesDataState(bundleDataArray);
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
      await getBundles(page, pageSize);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.log(err.message);
    }
    setPageDataSizeState(pageSize);
    setCurrentPageState(page);
  };

  //for delete Bundle
  const handleDeleteBundle = async () => {
    if (bundleIdToBeDeleted) {
      try {
        setDeleteLoader(true);
        await remove(ref(db, `bundles/${bundleIdToBeDeleted}`));
        let tempBundlesDataKeys = bundlesDataKeyState.filter(
          (key) => key !== bundleIdToBeDeleted
        );
        setBundlesDataKeyState(tempBundlesDataKeys);
        setTotalBundleDataCountState(tempBundlesDataKeys.length);
        getBundles(undefined, undefined, tempBundlesDataKeys);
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
        onClick={() => router.push('/admin/bundle/add')}
      >
        Add new
      </Button>
      <Table
        className=''
        columns={columns}
        dataSource={bundlesDataState.reverse()}
        loading={loading}
        pagination={false}
        locale={{
          emptyText: 'No data found!',
        }}
      />
      {bundlesDataState.length > 0 && (
        <Pagination
          showSizeChanger
          onChange={onChangePage}
          current={currentPageState}
          total={totalBundleDataCountState}
          pageSizeOptions={['10', '20', '50']}
          responsive={true}
          showTotal={(totalBundleDataCountState, range) =>
            `${range[0]}-${range[1]} of  ${totalBundleDataCountState} items`
          }
        />
      )}
      <Modal
        className='admin-modal'
        title='Are you sure you want to delete this Bundle ?'
        visible={deleteConfirmModalVisible}
        onOk={handleDeleteBundle}
        onCancel={() => {
          setDeleteConfirmModalVisible(false);
          setBundleIdToBeDeleted(false);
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

export default Bundle;
