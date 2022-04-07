import { Table, Space, Button } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useLayoutEffect, useState } from 'react';
import { openNotificationWithIcon } from '../../../src/utils/helper';
import Modal from 'antd/lib/modal/Modal';
import { onValue, orderByKey, query, ref, remove } from 'firebase/database';
import { db } from '../../../firebase';
import DashBoardWrapper from '../../../components/partials/admin/DashBoardWrapper';
const Bundle = () => {
  const router = useRouter();
  //loader
  const [loading, setLoading] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  //data state
  const [bundlesDataState, setBundlesDataState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [bundleIdToBeDeleted, setBundleIdToBeDeleted] = useState(false);
  //handle modal
  const [deleteConfirmModalVisible, setDeleteConfirmModalVisible] =
    useState(false);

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
    getBundles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getBundles = () => {
    try {
      setLoading(true);
      let bundleRef;
      bundleRef = query(ref(db, 'bundles'), orderByKey());
      onValue(
        bundleRef,
        (snapshot) => {
          let bundleDataArray = [];
          snapshot.forEach(function (childSnapshot) {
            bundleDataArray.push({
              ...childSnapshot.val(),
              key: childSnapshot.key,
            });
          });
          setBundlesDataState(bundleDataArray);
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

  //for delete Bundle
  const handleDeleteBundle = async () => {
    if (bundleIdToBeDeleted) {
      try {
        setDeleteLoader(true);
        await remove(ref(db, `bundles/${bundleIdToBeDeleted}`));
        const filteredData = bundlesDataState.filter(
          (data) => data.key !== bundleIdToBeDeleted
        );
        setBundlesDataState(filteredData);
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

  const handleChange = (page) => {
    setCurrentPageState(page.current);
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
        dataSource={bundlesDataState}
        loading={loading}
        locale={{
          emptyText: 'No data found!',
        }}
        onChange={handleChange}
      />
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
