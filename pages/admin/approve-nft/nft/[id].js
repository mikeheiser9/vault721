import { useRef } from 'react';
import { Table, Space, Pagination, Button, Modal } from 'antd';
import { useRouter } from 'next/router';
import { useState, useEffect } from 'react';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import {
  fetchNftByEventName,
  setRejectToggleAPI,
} from '../../../../src/services/nft';
import detectEthereumProvider from '@metamask/detect-provider';
import Web3 from 'web3';
import { vault721Abi } from '../../../../blockChainAssets/abi1/vault721';
import { fetchNftBundleByEventName } from '../../../../src/services/bundle';
import { isObject } from 'lodash';
import { changeOwnerByIdsAPI } from '../../../../src/services/backendServices';
import {
  getCommission,
  shouldSendETHBuyerSeller,
} from '../../../../src/utils/helper/ethCalculator';
import { ethEnabled } from '../../../../src/utils/helper/ethEnabled';
import MetamaskNoticeModal from '../../../../components/MetamaskNoticeModal';
import web3 from '../../../../ethereum/web3';

const ApproveNFT = ({ setAdminWallet, adminWallet }) => {
  const router = useRouter();
  let id = router.query.id;
  //loader
  const [loading, setLoading] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [currentBtnLoading, setCurrentBtnLoading] = useState({
    type: '',
    loading: false,
    id: '',
  });
  const btnLoadingRef = useRef(btnLoading);
  const currentBtnLoadingRef = useRef(currentBtnLoading);

  //data state
  const [nftsDataState, setNftsDataState] = useState([]);
  const [currentPageState, setCurrentPageState] = useState(1);
  const [pageDataSizeState, setPageDataSizeState] = useState(10);
  const [totalNftDataCountState, setTotalNftDataCountState] = useState(1);
  const [currentPageNftsDataState, setCurrentPageNftsDataState] = useState([]);
  const [tableRandomKey, setTableRandomKey] = useState(1);

  const [reviewModalVisible, setReviewModalVisible] = useState(false);
  const [noticeModalVisible, setNoticeModalVisible] = useState(false);
  const [currentNFTData, setCurrentNFTData] = useState({
    claimId: '',
    data: '',
  });
  const [currentNFTvaultData, setCurrentNFTvaultData] = useState({});
  const [currentNFTTableData, setCurrentNFTTableData] = useState([]);

  //columns
  const columns = [
    {
      title: 'No',
      render: (text, record, index) => {
        return `${(currentPageState - 1) * pageDataSizeState + index + 1}`;
      },
      width: '5%',
    },
    {
      title: 'NFT Name',
      dataIndex: 'nft_name',
      key: 'nft_name',
      width: '40%',
    },
    {
      title: 'NFT Type',
      dataIndex: 'nft_type',
      key: 'nft_type',
      width: '10%',
      render: (text) => (
        <Space size='middle'>
          {text === 'single_nft' ? 'Single' : 'Bundle'}
        </Space>
      ),
    },
    {
      title: 'Transaction Status',
      dataIndex: 'is_sold',
      key: 'is_sold',
      render: (text, data) => (
        <Space size='middle'>
          {data.is_sold ? (
            <span className='approved status'>Approved</span>
          ) : data.rejected ? (
            <span className='rejected status'>Rejected</span>
          ) : (
            <span className='pending status'>Pending...</span>
          )}
        </Space>
      ),
      width: '10%',
    },
    {
      title: 'View on Etherscan',
      dataIndex: 'transaction_hash',
      key: 'transaction_hash',
      width: '15%',
      disable: true,
      render: (text) => (
        <Space size='middle'>
          <Button className='etherscan-link' disabled={text ? false : true}>
            <a
              rel='noreferrer'
              target='_blank'
              href={`${
                text
                  ? process.env.NEXT_PUBLIC_ETHERSCAN_TX_HASH_URL + text
                  : '#'
              }`}
            >
              View on Etherscan
            </a>
          </Button>
        </Space>
      ),
    },
    {
      title: 'Actions',
      width: '20%',
      key: 'action',
      render: (text) => (
        <Space size='middle'>
          <Button
            disabled={btnLoadingRef.current}
            // disabled={btnLoadingRef.current || text.is_sold || text.rejected}
            className='nft-approve-btn'
            onClick={() => {
              setCurrentNFTData({ claimId: text.claim_id, data: text });
              //  approveSellNFT(text.claim_id, text)
              // setReviewModalVisible(true);
              getDataFromSmartContractByClaimID(text.claim_id);
            }}
            loading={
              currentBtnLoadingRef.current.id == text.claim_id &&
              currentBtnLoadingRef.current.type === 'approve'
            }
          >
            Review & Confirm
          </Button>
          <Button
            disabled={btnLoadingRef.current || text.is_sold || text.rejected}
            className='nft-reject-btn'
            onClick={() => rejectSellNFT(text.claim_id, text)}
            loading={
              currentBtnLoadingRef.current.id == text.claim_id &&
              currentBtnLoadingRef.current.type === 'reject'
            }
          >
            Reject
          </Button>
        </Space>
      ),
    },
  ];

  const vaultDataColumns = [
    {
      title: 'Contract Address',
      dataIndex: 'contract_address',
      key: 'contract_address',
    },

    {
      title: 'TokenID',
      dataIndex: 'token_id',
      key: 'token_id',
    },
  ];

  useEffect(() => {
    id && fetchNftByEventNameFunc(id);
  }, [id]);

  //for fetch nft by event name
  const fetchNftByEventNameFunc = async (
    EventName = id,
    currentPage = currentPageState,
    pageDataSize = pageDataSizeState,
    key,
    type,
    transaction_hash,
    status
  ) => {
    try {
      setLoading(true);
      let nftData = await fetchNftByEventName(EventName);
      let bundleData = await fetchNftBundleByEventName(EventName);

      //maintain the status of nft
      if (key && type === 'single_nft') {
        nftData[key].transaction_hash = transaction_hash;
        if (status === 'reject') {
          nftData[key].rejected = true;
        } else {
          nftData[key].is_sold = true;
        }
      } else if (key && type === 'bundle_nft') {
        if (status === 'reject') {
          bundleData[key].rejected = true;
        } else {
          bundleData[key].is_sold = true;
        }
        bundleData[key].transaction_hash = transaction_hash;
      }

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
      // let filterData = nftDataArray.filter(
      //   (nft) => nft.claimed && !nft.is_sold
      // );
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
      // console.log({ tempCurrentPageData });
      setCurrentPageNftsDataState(tempCurrentPageData);
      setTableRandomKey(Math.random());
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

  //get data from contract using cliamID
  const getDataFromSmartContractByClaimID = async (claimId) => {
    //for enable ETH
    const isEthEnabled = await ethEnabled();

    setBtnLoading(true);
    btnLoadingRef.current = true;
    setCurrentBtnLoading({ type: 'approve', id: claimId });
    currentBtnLoadingRef.current = {
      type: 'approve',
      id: claimId,
    };
    const adminContractAddress =
      process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;

    const testWeb3 = await detectEthereumProvider();
    if (isEthEnabled && testWeb3 && typeof web3 !== 'undefined') {
      const web3js = new Web3(window.ethereum);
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
          .getVaultDataByClaimId(claimId)
          .call({ from: process.env.NEXT_PUBLIC_ADMIN_WALLET })
          .then(async (response) => {
            setCurrentNFTvaultData(response);
            let tempTableData = [];
            for (let i = 0; i < response.nftContracts.length; i++) {
              for (let j = 0; j < response.tokenIds[i].length; j++) {
                tempTableData.push({
                  contract_address: response.nftContracts[i],
                  token_id: response.tokenIds[i][j],
                  key: `${i}_${j}`,
                });
              }
            }
            setCurrentNFTTableData(tempTableData);
            setReviewModalVisible(true);
            setBtnLoading(false);
            btnLoadingRef.current = false;
            setCurrentBtnLoading({
              type: 'approve',
              id: '',
            });
            currentBtnLoadingRef.current = {
              type: 'approve',
              id: '',
            };
          })
          .catch((err) => {
            console.log('error', err.message);
            setBtnLoading(false);
            btnLoadingRef.current = false;
            setCurrentBtnLoading({
              type: 'approve',
              id: '',
            });
            currentBtnLoadingRef.current = {
              type: 'approve',
              id: '',
            };
          });
      } else {
        openNotificationWithIcon('error', 'Admin wallet not match!');
        setBtnLoading(false);
        btnLoadingRef.current = false;
        setCurrentBtnLoading({ type: 'approve', id: '' });
        currentBtnLoadingRef.current = {
          type: 'approve',
          id: '',
        };
      }
    } else {
      setBtnLoading(false);
      btnLoadingRef.current = false;
      setCurrentBtnLoading({ type: 'approve', id: '' });
      currentBtnLoadingRef.current = {
        type: 'approve',
        id: '',
      };
      setNoticeModalVisible(true);
      // window.location.assign(
      //   `https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`
      // );
    }
  };

  //approve sell NFT's by owner
  const approveSellNFT = async (claimId, data) => {
    //for enable ETH

    const isEthEnabled = await ethEnabled();

    let nftKeys = [];
    let nftBundleId = false;
    if (data.nft_type === 'bundle_nft') {
      nftKeys = Object.keys(data.nft_bundle);
      nftBundleId = data.key;
    } else {
      nftKeys = [data.key];
    }

    setBtnLoading(true);
    btnLoadingRef.current = true;
    setCurrentBtnLoading({ type: 'approve', id: claimId });
    currentBtnLoadingRef.current = {
      type: 'approve',
      id: claimId,
    };

    const adminContractAddress =
      process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;

    const testWeb3 = await detectEthereumProvider();
    if (isEthEnabled && testWeb3 && typeof web3 !== 'undefined') {
      const web3js = new Web3(window.ethereum);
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
          .NFTSaleByAdmin(claimId)
          .send({ from: process.env.NEXT_PUBLIC_ADMIN_WALLET })
          .then(async (res) => {
            console.log({ res });
            const transaction_hash = res.transactionHash;
            const response = await changeOwnerByIdsAPI(
              nftKeys,
              data.winning_bid.bidder_wallet,
              nftBundleId,
              transaction_hash
            );
            if (response.data.response_type === 'success') {
              openNotificationWithIcon('success', 'Nft Transfer successfully');
              fetchNftByEventNameFunc(
                undefined,
                undefined,
                undefined,
                data.key,
                data.nft_type,
                transaction_hash,
                'approve'
              );
            }
            setBtnLoading(false);
            btnLoadingRef.current = false;
            setCurrentBtnLoading({
              type: 'approve',
              id: '',
            });
            currentBtnLoadingRef.current = {
              type: 'approve',
              id: '',
            };
          })
          .catch((err) => {
            console.log('error', err.message);
            setBtnLoading(false);
            btnLoadingRef.current = false;
            setCurrentBtnLoading({
              type: 'approve',
              id: '',
            });
            currentBtnLoadingRef.current = {
              type: 'approve',
              id: '',
            };
          });
      } else {
        openNotificationWithIcon('error', 'Admin wallet not match!');
        setBtnLoading(false);
        btnLoadingRef.current = false;
        setCurrentBtnLoading({ type: 'approve', id: '' });
        currentBtnLoadingRef.current = {
          type: 'approve',
          id: '',
        };
      }
    } else {
      setBtnLoading(false);
      btnLoadingRef.current = false;
      setCurrentBtnLoading({ type: 'approve', id: '' });
      currentBtnLoadingRef.current = {
        type: 'approve',
        id: '',
      };
      setNoticeModalVisible(true);
      // window.location.assign(
      //   `https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`
      // );
    }
  };

  //reject NFT by owner
  const rejectSellNFT = async (claimId, data) => {
    //for enable ETH
    const isEthEnabled = await ethEnabled();

    let tableName = 'nft-data';
    if (data.nft_type === 'bundle_nft') {
      tableName = 'bundles';
    }

    setBtnLoading(true);
    btnLoadingRef.current = true;

    setCurrentBtnLoading({ type: 'reject', id: claimId });
    currentBtnLoadingRef.current = {
      type: 'approve',
      id: claimId,
    };

    const adminContractAddress =
      process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;

    const testWeb3 = await detectEthereumProvider();
    if (isEthEnabled && testWeb3 && typeof web3 !== 'undefined') {
      const web3js = new Web3(window.ethereum);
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
          .rejectSale(claimId)
          .send({ from: process.env.NEXT_PUBLIC_ADMIN_WALLET })
          .then(async (res) => {
            console.log({ res });
            const transaction_hash = res.transactionHash;
            const response = await setRejectToggleAPI(
              data.key,
              tableName,
              transaction_hash
            );
            if (response.data.response_type === 'success') {
              openNotificationWithIcon('success', 'Nft rejected successfully');
              fetchNftByEventNameFunc(
                undefined,
                undefined,
                undefined,
                data.key,
                data.nft_type,
                transaction_hash,
                'reject'
              );
            }
            setBtnLoading(false);
            btnLoadingRef.current = false;
            setCurrentBtnLoading({
              type: 'reject',
              id: '',
            });
            currentBtnLoadingRef.current = {
              type: 'approve',
              id: '',
            };
          })
          .catch((err) => {
            console.log('error', err.message);
            setBtnLoading(false);
            btnLoadingRef.current = false;
            setCurrentBtnLoading({
              type: 'reject',
              id: '',
            });
            currentBtnLoadingRef.current = {
              type: 'approve',
              id: '',
            };
          });
      } else {
        openNotificationWithIcon('error', 'Admin wallet not match!');
        setBtnLoading(false);
        btnLoadingRef.current = false;
        setCurrentBtnLoading({ type: 'reject', id: '' });
        currentBtnLoadingRef.current = {
          type: 'approve',
          loading: false,
          id: claimId,
        };
      }
    } else {
      setBtnLoading(false);
      btnLoadingRef.current = false;
      setCurrentBtnLoading({ type: 'reject', id: '' });
      currentBtnLoadingRef.current = {
        type: 'approve',
        loading: false,
        id: claimId,
      };
      setNoticeModalVisible(true);
      // window.location.assign(
      //   `https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`
      // );
    }
  };

  return (
    <DashBoardWrapper
      setAdminWallet={setAdminWallet}
      adminWallet={adminWallet}
      btnVisible={true}
    >
      <Table
        key={tableRandomKey}
        className='approve-nft-inner-table'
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
      <Modal
        className='nft-detail-modal'
        title='Review'
        visible={reviewModalVisible}
        onCancel={() => setReviewModalVisible(false)}
        okText='Approve NFT'
        onOk={() => {
          approveSellNFT(currentNFTData.claimId, currentNFTData.data);
          setReviewModalVisible(false);
        }}
        cancelButtonProps={{ style: { display: 'none' } }}
        closable={true}
        okButtonProps={{
          disabled:
            currentNFTData.data?.is_sold || currentNFTData.data?.rejected,
          className: 'approve-nft-btn',
        }}
      >
        {currentNFTvaultData.totalPrice && (
          <>
            <div className='info-bar-wrap'>
              <div className='info-bar'>
                <label>Owner</label>
                <span>{currentNFTvaultData.owner}</span>
              </div>
              <div className='info-bar'>
                <label>Buyer</label>
                <span>{currentNFTvaultData.buyer}</span>
              </div>
              <div className='info-bar'>
                <label>Total ETH to be transferred from buyer to owner </label>
                <span>
                  {shouldSendETHBuyerSeller(currentNFTvaultData.totalPrice)}
                </span>
              </div>
              <div className='info-bar'>
                <label>Total ETH to be transferred to VAULT wallet</label>
                <span>{getCommission(currentNFTvaultData.totalPrice)}</span>
              </div>
            </div>
            <Table
              className=''
              columns={vaultDataColumns}
              dataSource={currentNFTTableData}
              pagination={false}
              locale={{
                emptyText: 'No data found!',
              }}
            />
          </>
        )}
      </Modal>
      {/* notice */}
      <MetamaskNoticeModal
        noticeModalVisible={noticeModalVisible}
        setNoticeModalVisible={setNoticeModalVisible}
      />
    </DashBoardWrapper>
  );
};

export default ApproveNFT;
