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
import { fetchAllNftBundle } from '../../../src/services/bundle';
import { isObject } from 'lodash';

const Nft = () => {
  const router = useRouter();
  //loader
  const [loading, setLoading] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  //data state
  const [nftsDataState, setNftsDataState] = useState([]);
  const [nftsDataKeyState, setNftsDataKeyState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [totalNftDataCountState, setTotalNftDataCountState] = useState(1);
  const [nftIdToBeDeleted, setNftIdToBeDeleted] = useState(false);
  //handle modal
  const [deleteConfirmModalVisible, setDeleteConfirmModalVisible] =
    useState(false);
  const [allBundleNFTData, setAllBundleNFTData] = useState([]);

  useEffect(() => {
    if (nftsDataState.length === 0 && currentPageState > 1) {
      setCurrentPageState(currentPageState - 1);
      setTotalNftDataCountState(nftsDataKeyState.length);
      getNfts(currentPageState - 1);
    }
  }, [nftsDataState]);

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
    getAllNftCount();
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

  //get all NFT data count
  const getAllNftCount = () => {
    try {
      setLoading(true);
      const nftDataRef = ref(db, 'nft-data');

      // const nftDataRef = query(
      //   ref(db, 'nft-data'),
      //   orderByChild('starting_bid')
      // );

      onValue(
        nftDataRef,
        (snapshot) => {
          const size = snapshot.size;
          size === 0 && setLoading(false);
          size && setTotalNftDataCountState(size);
          let tempArray = [];
          snapshot.forEach(function (childSnapshot) {
            tempArray.push(childSnapshot.key);
          });
          tempArray = tempArray.reverse();
          setNftsDataKeyState(tempArray);
          tempArray.length > 0 && getNfts(undefined, undefined, tempArray);
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      console.log('err', err.message);
      setLoading(false);
      openNotificationWithIcon('error', 'server error!');
    }
  };

  const getNfts = (
    currentPage = currentPageState,
    pageDataSize = pageDataSizeState,
    nftsDataKeys = nftsDataKeyState
  ) => {
    try {
      setLoading(true);
      const start = nftsDataKeys[(currentPage - 1) * pageDataSize];
      if (!start) {
        setNftsDataState([]);
        setLoading(false);
        return;
      }
      // const nftRef = query(
      //   ref(db, 'nft-data'),
      //   orderByChild('starting_bid'),
      //   endAt(start),
      //   limitToLast(pageDataSize)
      // );
      const nftRef = query(
        ref(db, 'nft-data'),
        orderByKey(),
        endAt(start),
        limitToLast(pageDataSize)
      );
      onValue(
        nftRef,
        (snapshot) => {
          const nftDataArray = [];
          snapshot.forEach((child) => {
            nftDataArray.push({ ...child.val(), key: child.key });
          });
          setNftsDataState(nftDataArray);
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
      await getNfts(page, pageSize);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.log(err.message);
    }
    setPageDataSizeState(pageSize);
    setCurrentPageState(page);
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
        let tempNftsDataKeys = nftsDataKeyState.filter(
          (key) => key !== nftIdToBeDeleted
        );
        setNftsDataKeyState(tempNftsDataKeys);
        setTotalNftDataCountState(tempNftsDataKeys.length);
        getNfts(undefined, undefined, tempNftsDataKeys);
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
        onClick={() => router.push('/admin/nft/add')}
      >
        Add new
      </Button>
      <Table
        className=''
        columns={columns}
        dataSource={nftsDataState.reverse()}
        loading={loading}
        pagination={false}
        locale={{
          emptyText: 'No data found!',
        }}
      />
      {nftsDataState.length > 0 && (
        <Pagination
          showSizeChanger
          onChange={onChangePage}
          current={currentPageState}
          total={totalNftDataCountState}
          pageSizeOptions={['10', '20', '50']}
          responsive={true}
          showTotal={(totalNftDataCountState, range) =>
            `${range[0]}-${range[1]} of  ${totalNftDataCountState} items`
          }
        />
      )}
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
