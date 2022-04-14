import { Table, Space, Button } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useLayoutEffect, useState } from 'react';
import { openNotificationWithIcon } from '../../../src/utils/helper';
import Modal from 'antd/lib/modal/Modal';
import { onValue, orderByKey, query, ref, remove } from 'firebase/database';
import { db } from '../../../firebase';
import DashBoardWrapper from '../../../components/partials/admin/DashBoardWrapper';
import { fetchAllNftBundle } from '../../../src/services/bundle';
import { isObject } from 'lodash';

const Nft = () => {
  const router = useRouter();
  //loader
  const [loading, setLoading] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  //data state
  const [nftsDataState, setNftsDataState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [nftIdToBeDeleted, setNftIdToBeDeleted] = useState(false);
  //handle modal
  const [deleteConfirmModalVisible, setDeleteConfirmModalVisible] =
    useState(false);
  const [allBundleNFTData, setAllBundleNFTData] = useState([]);

  const columns = [
    {
      title: 'No',
      render: (text, record, index) => {
        return `${(currentPageState - 1) * pageDataSizeState + index + 1}`;
      },
    },
    {
      title: 'Collection Name',
      dataIndex: 'collection_name',
      key: 'collection_name',
    },
    {
      title: 'Token ID',
      dataIndex: 'token_id',
      key: 'token_id',
    },
    {
      title: 'Artist Name',
      dataIndex: 'artist_name',
      key: 'artist_name',
    },
    {
      title: 'Starting Bid',
      dataIndex: 'starting_bid',
      key: 'starting_bid',
      sorter: (a, b) => a.starting_bid - b.starting_bid,
    },
    {
      title: 'Reserve Price',
      dataIndex: 'reserve_price',
      key: 'reserve_price',
      sorter: (a, b) => a.reserve_price - b.reserve_price,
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
                pathname: `/admin/nft/edit/${text.key}`,
              });
            }}
          >
            <EditOutlined className='edit-btn-icon' />
          </span>
          <span
            onClick={() => {
              setNftIdToBeDeleted(text.key);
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
    getNfts();
    getAllBundles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getAllBundles = async () => {
    try {
      let nftObjects = {};
      const allBundleData = await fetchAllNftBundle();
      if (allBundleData && isObject(allBundleData)) {
        Object.values(allBundleData).map((e) => {
          nftObjects = { ...nftObjects, ...e.nft_bundle };
        });
      }
      nftObjects && setAllBundleNFTData(Object.values(nftObjects));
    } catch (err) {
      console.log('err', err.message);
    }
  };

  const getNfts = () => {
    try {
      setLoading(true);
      let nftRef;
      nftRef = query(ref(db, 'nft-data'), orderByKey());
      onValue(
        nftRef,
        (snapshot) => {
          const nftDataArray = [];
          snapshot.forEach((child) => {
            nftDataArray.push({ ...child.val(), key: child.key });
          });
          setNftsDataState(nftDataArray);
          setLoading(false);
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

  //for delete NFT
  const handleDeleteNft = async () => {
    if (nftIdToBeDeleted) {
      try {
        if (allBundleNFTData && allBundleNFTData.includes(nftIdToBeDeleted)) {
          setDeleteConfirmModalVisible(false);
          openNotificationWithIcon('error', 'This NFT is attach to Bundle');
          return;
        }
        setDeleteLoader(true);
        await remove(ref(db, `nft-data/${nftIdToBeDeleted}`));
        const filteredData = nftsDataState.filter(
          (data) => data.key !== nftIdToBeDeleted
        );
        setNftsDataState(filteredData);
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
        onClick={() => router.push('/admin/nft/add')}
      >
        Add new
      </Button>
      <Table
        className=''
        columns={columns}
        dataSource={nftsDataState.reverse()}
        loading={loading}
        locale={{
          emptyText: 'No data found!',
        }}
        onChange={handleChange}
      />
      <Modal
        className='admin-modal'
        title='Are you sure you want to delete this NFT ?'
        visible={deleteConfirmModalVisible}
        onOk={handleDeleteNft}
        onCancel={() => {
          setDeleteConfirmModalVisible(false);
          setNftIdToBeDeleted(false);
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

export default Nft;
