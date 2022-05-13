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

const BidderEmail = () => {
  const router = useRouter();
  //loader
  const [loading, setLoading] = useState(false);
  //data state
  const [nftsDataState, setNftsDataState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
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
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: 'Bidder Wallet',
      dataIndex: 'bidder_wallet',
      key: 'bidder_wallet',
    },
    {
      title: 'Contract Address',
      dataIndex: 'contract_address',
      key: 'contract_address',
    },
    {
      title: 'Bid Amount',
      dataIndex: 'bid_amount',
      key: 'bid_amount',
    },
  ];

  useLayoutEffect(() => {
    getNfts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getNfts = () => {
    try {
      setLoading(true);
      let nftRef;
      nftRef = query(ref(db, 'nft-data'), orderByKey());
      onValue(
        nftRef,
        async (snapshot) => {
          const nftDataArray = [];
          snapshot.forEach((child) => {
            nftDataArray.push({ ...child.val(), key: child.key });
          });
          let bidderData = [];
          nftDataArray.forEach((obj, index1) => {
            if (obj?.active_bids && Object(obj?.active_bids)) {
              Object.values(obj?.active_bids).forEach((bidObj, index2) => {
                if (bidObj?.email) {
                  bidderData.push({
                    ...bidObj,
                    key: `${index1}${index2}`,
                    contract_address: obj.contract_address,
                  });
                }
              });
            }
          });
          const allBundleData = await fetchAllNftBundle();
          Object.values(allBundleData).map((obj) => {
            if (obj?.active_bids && Object(obj?.active_bids)) {
              Object.values(obj?.active_bids).forEach((bidObj, index2) => {
                if (bidObj?.email) {
                  bidderData.push({
                    ...bidObj,
                    key: `${index1}${index2}`,
                    contract_address: 'bundle',
                  });
                }
              });
            }
          });
          setNftsDataState(bidderData);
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

  return (
    <DashBoardWrapper>
      <Table
        className=''
        columns={columns}
        dataSource={nftsDataState.reverse()}
        loading={loading}
        locale={{
          emptyText: 'No data found!',
        }}
      />
    </DashBoardWrapper>
  );
};

export default BidderEmail;
