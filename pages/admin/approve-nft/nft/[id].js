import { useRef } from 'react';
import { Table, Space, Pagination, Button } from 'antd';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import { fetchNftByEventName } from '../../../../src/services/nft';
import detectEthereumProvider from '@metamask/detect-provider';
import Web3 from 'web3';
import { vault721Abi } from '../../../../blockChainAssets/abi1/vault721';
import { fetchNftBundleByEventName } from '../../../../src/services/bundle';
import { isObject } from 'lodash';

const ApproveNFT = () => {
  const router = useRouter();
  let id = router.query.id;
  //loader
  const [loading, setLoading] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);

  const btnLoadingRef = useRef(btnLoading);

  //data state
  const [nftsDataState, setNftsDataState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [totalNftDataCountState, setTotalNftDataCountState] = useState(1);
  const [currentPageNftsDataState, setCurrentPageNftsDataState] = useState([]);

  const columns = [
    {
      title: 'No',
      render: (text, record, index) => {
        return `${(currentPageState - 1) * pageDataSizeState + index + 1}`;
      },
    },
    {
      title: 'NFT Name',
      dataIndex: 'nft_name',
      key: 'nft_name',
    },

    {
      title: 'NFT Type',
      dataIndex: 'nft_type',
      key: 'nft_type',
    },
    {
      title: 'Actions',
      width: '10%',
      key: 'action',
      render: (text) => (
        <Space size='middle'>
          <Button
            disabled={btnLoadingRef.current}
            className='nft-approve-btn'
            onClick={() => approveSellNFT(text.claim_id)}
          >
            Approve
          </Button>
          <Button
            disabled={btnLoadingRef.current}
            className='nft-reject-btn'
            onClick={() => rejectSellNFT()}
          >
            Reject
          </Button>
        </Space>
      ),
    },
  ];

  useEffect(() => {
    id && fetchNftByEventNameFunc(id);
  }, [id]);

  //for fetch nft by event name
  const fetchNftByEventNameFunc = async (
    id,
    currentPage = currentPageState,
    pageDataSize = pageDataSizeState
  ) => {
    try {
      setLoading(true);
      let nftData = await fetchNftByEventName(id);
      let bundleData = await fetchNftBundleByEventName(id);
      if (!isObject(nftData)) {
        nftData = {};
      }
      if (!isObject(bundleData)) {
        bundleData = {};
      }
      const nftAndBundleData = { ...nftData, ...bundleData };
      const start = (currentPage - 1) * pageDataSize;
      let nftDataArray = Object.keys(nftAndBundleData).map((key) => ({
        ...nftAndBundleData[key],
        key: key,
      }));
      let filterData = nftDataArray.filter((nft) => nft.claimed);
      filterData = filterData.map((nft) => {
        if (nft.nft_type === 'bundle_nft') {
          return {
            ...nft,
            nft_name: nft.bundle_name,
          };
        } else {
          return {
            ...nft,
            nft_name: `${nft.collection_name}#${nft.token_id}`,
          };
        }
      });
      setTotalNftDataCountState(filterData.length);
      const tempCurrentPageData = filterData.slice(
        start,
        currentPage * pageDataSize
      );
      setCurrentPageNftsDataState(tempCurrentPageData);
      setNftsDataState(filterData);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      console.log('err', err.message);
      openNotificationWithIcon('error', 'server error!');
    }
  };

  //pagination
  const onChangePage = async (page, pageSize) => {
    try {
      const start = (page - 1) * pageSize;
      const tempCurrentPageData = nftsDataState.slice(start, page * pageSize);
      setCurrentPageNftsDataState(tempCurrentPageData);
    } catch (err) {
      console.log(err.message);
    }
    setPageDataSizeState(pageSize);
    setCurrentPageState(page);
  };

  //approve sell NFT's by owner
  const approveSellNFT = async (claimId) => {
    setBtnLoading(true);
    btnLoadingRef.current = true;
    const adminContractAddress =
      process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;

    const testWeb3 = await detectEthereumProvider();
    if (testWeb3 && typeof web3 !== 'undefined') {
      const web3js = new Web3(web3.currentProvider);
      const accounts = await ethereum.request({
        method: 'eth_requestAccounts',
      });
      let account = accounts[0];
      if (
        account &&
        account.toLowerCase() ===
          process.env.NEXT_PUBLIC_ADMIN_WALLET.toLowerCase()
      ) {
        const vault721 = new web3js.eth.Contract(
          vault721Abi,
          adminContractAddress
        );
        vault721.methods
          .newApproveSale(claimId)
          .send({ from: process.env.NEXT_PUBLIC_ADMIN_WALLET })
          .then(async (response) => {
            console.log({ response });
            setBtnLoading(false);
            btnLoadingRef.current = false;
          })
          .catch((err) => {
            console.log('error', err.message);
            setBtnLoading(false);
            btnLoadingRef.current = false;
          });
      } else {
        openNotificationWithIcon('error', 'Admin wallet not match!');
        setBtnLoading(false);
        btnLoadingRef.current = false;
      }
    } else {
      setBtnLoading(false);
      btnLoadingRef.current = false;
      window.open(
        'https://metamask.app.link/dapp/efc6-103-215-158-90.ngrok.io',
        '_blank'
      );
    }
  };

  const rejectSellNFT = () => [];

  return (
    <DashBoardWrapper>
      <Table
        className=''
        columns={columns}
        dataSource={currentPageNftsDataState}
        loading={loading}
        pagination={false}
        locale={{
          emptyText: 'No data found!',
        }}
      />
      {currentPageNftsDataState.length > 0 && (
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
    </DashBoardWrapper>
  );
};

export default ApproveNFT;
