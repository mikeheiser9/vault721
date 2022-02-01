import { Table, Space, Pagination } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { useRouter } from 'next/router';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { openNotificationWithIcon } from '../../../src/utils/helper';
import Modal from 'antd/lib/modal/Modal';
import {
  onValue,
  orderByKey,
  query,
  ref,
  startAt,
  limitToFirst,
  remove,
} from 'firebase/database';
import { db } from '../../../firebase';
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

  const nftDataKeyRef = useRef();
  nftDataKeyRef.current = nftsDataKeyState;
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
      title: 'Artist Name',
      dataIndex: 'artist_name',
      key: 'collection_name',
    },
    {
      title: 'Auction Start',
      dataIndex: 'auction_start',
      key: 'collection_name',
    },
    {
      title: 'Auction End',
      dataIndex: 'auction_end',
      key: 'collection_name',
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //get all NFT data count
  const getAllNftCount = () => {
    return new Promise(async (resolve, reject) => {
      try {
        setLoading(true);
        const nftDataRef = ref(db, 'nft-data');
        onValue(nftDataRef, (snapshot) => {
          const size = snapshot.size;
          size && setTotalNftDataCountState(size);
          let tempArray = [];
          snapshot.forEach(function (childSnapshot) {
            tempArray.push(childSnapshot.key);
          });
          setNftsDataKeyState(tempArray);
          tempArray.length > 0 && getNfts();
        });
        resolve();
      } catch (err) {
        console.log('err', err.message);
        reject(err.message);
        openNotificationWithIcon('error', 'server error!');
      }
    });
  };
  const getNfts = useCallback(
    (currentPage = currentPageState, pageDataSize = pageDataSizeState) => {
      try {
        setLoading(true);
        const start = nftDataKeyRef.current[(currentPage - 1) * pageDataSize];
        const recentPostsRef = query(
          ref(db, 'nft-data'),
          orderByKey(),
          startAt(start),
          limitToFirst(pageDataSize)
        );
        onValue(recentPostsRef, (snapshot) => {
          const data = snapshot.val();
          let nftDataArray = Object.keys(data).map((key) => ({
            ...data[key],
            key: key,
          }));
          console.log({ nftDataArray });
          setNftsDataState(nftDataArray);
        });
        setLoading(false);
      } catch (err) {
        setLoading(false);
        console.log('err', err.message);
        openNotificationWithIcon('error', 'server error!');
      }
    },
    [currentPageState, pageDataSizeState]
  );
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
        setDeleteLoader(true);
        await remove(ref(db, `nft-data/${nftIdToBeDeleted}`));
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
    <>
      <Table
        className=''
        columns={columns}
        dataSource={nftsDataState}
        loading={loading}
        pagination={false}
        locale={{
          emptyText: 'No data found!',
        }}
      />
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
      <Modal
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
    </>
  );
};

export default Nft;
