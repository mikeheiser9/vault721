import { useState, useEffect, useRef } from 'react';
import web3 from '../ethereum/web3';
import Web3 from 'web3';
import { ENV } from '../constants';
import { Modal } from 'antd';
import detectEthereumProvider from '@metamask/detect-provider';
import { ethEnabled } from '../src/utils/helper/ethEnabled';
import { normalizeChainId } from '../src/utils/normalizeChainId';
import { ensureEthereumChain } from '../ethereum/ensureEthereumChain';
import MetamaskNoticeModal from './MetamaskNoticeModal';

export default function ButtonMetaMask(props) {
  const [connectWalletModalVisible, setConnectWalletModalVisible] =
    useState(false);
  const [wrongWalletModalVisible, setWrongWalletModalVisible] = useState(false);
  const [noticeModalVisible, setNoticeModalVisible] = useState(false);
  const statusRef = useRef(null);
  const [showDisconnect, setShowDisconnect] = useState(false);

  const networkLabel =
    ENV.ETH_NETWORK_NAME ||
    (ENV.ETH_NETWORK_CODE === 1
      ? 'Ethereum mainnet'
      : `chain ID ${ENV.ETH_NETWORK_CODE}`);

  async function handleWalletDisconnect() {
    props.setWalletAmount('');
    props.setWalletStatus('Connect Wallet');
    props.setAddress('');
  }

  async function handleWalletConnect() {
    try {
      const isEthEnabled = await ethEnabled();
      let testWeb3;
      testWeb3 = await detectEthereumProvider();
      if (isEthEnabled && testWeb3) {
        testWeb3 = new Web3(window.ethereum);
        let id = await testWeb3.eth.getChainId();
        props.setChainId(id);
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts',
        });
        if (accounts[0] && id === ENV.ETH_NETWORK_CODE) {
          setWalletAndStatus();
        } else if (accounts[0] && id !== ENV.ETH_NETWORK_CODE) {
          setWrongWalletModalVisible(true);
          setConnectWalletModalVisible(false);
          await ensureEthereumChain();
          setWalletAndStatus();
        } else {
          await ensureEthereumChain();
          setWalletAndStatus();
        }
        props.setHasProvider(true);
      } else {
        setNoticeModalVisible(true);
        setConnectWalletModalVisible(false);
      }
    } catch (err) {
      console.log('error', err.message);
    }
  }

  const setWalletAndStatus = async () => {
    const isEthEnabled = await ethEnabled();
    let testWeb3;
    testWeb3 = await detectEthereumProvider();
    setWrongWalletModalVisible(false);
    if (
      isEthEnabled &&
      testWeb3 &&
      typeof window !== 'undefined' &&
      typeof window.web3 !== 'undefined'
    ) {
      try {
        testWeb3 = new Web3(window.ethereum);
        await window.ethereum.enable();
        const accounts = await window.ethereum.request({
          method: 'eth_requestAccounts',
        });
        if (accounts?.length > 0) {
          props.setAddress(accounts[0]);
          props.setWalletStatus('Connected');
          const balance = web3.utils.fromWei(
            await web3.eth.getBalance(accounts[0]),
            'ether'
          );
          props.setWalletAmount(balance);
        }
        if (accounts.length === 0) {
          props.setWalletAmount('');
          props.setAddress('');
        }
        setConnectWalletModalVisible(false);
      } catch (err) {
        console.log(err);
      }
    } else {
      setNoticeModalVisible(true);
    }
  };

  const handleConnectWalletModal = () => {
    if (props.walletStatus !== 'Connected') {
      setConnectWalletModalVisible(true);
    }
  };

  useEffect(() => {
    if (props.hasProvider) {
      window.ethereum.on('chainChanged', async (chainId) => {
        const isEthEnabled = await ethEnabled();
        let testWeb3;
        testWeb3 = await detectEthereumProvider();

        if (testWeb3 && isEthEnabled) {
          testWeb3 = new Web3(window.ethereum);
          const numeric = normalizeChainId(chainId);
          props.setChainId(numeric);
          const accounts = await window.ethereum.request({
            method: 'eth_requestAccounts',
          });
          if (accounts[0] && numeric === ENV.ETH_NETWORK_CODE) {
            setWalletAndStatus();
          } else if (accounts[0] && numeric !== ENV.ETH_NETWORK_CODE) {
            setWrongWalletModalVisible(true);
            setConnectWalletModalVisible(false);
            props.setAddress('');
            props.setWalletStatus('Connect Wallet');
          }
        } else {
          setNoticeModalVisible(true);
        }
      });
    }
  }, [props.hasProvider]);

  useEffect(() => {
    const id = normalizeChainId(props.chainId);
    const matches =
      props.address &&
      Number.isFinite(id) &&
      id === ENV.ETH_NETWORK_CODE;
    if (matches) {
      props.setWalletStatus('Connected');
    } else if (!props.address) {
      props.setWalletStatus('Connect Wallet');
    } else {
      props.setWalletStatus('Connect Wallet');
    }
  }, [props.chainId, props.address]);

  useEffect(() => {
    window.ethereum &&
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length === 0) {
          props.setWalletAmount('');
          props.setWalletStatus('Connect Wallet');
          props.setAddress('');
        } else {
          setWalletAndStatus();
        }
      });
  }, []);

  return (
    <>
      <a
        href='#'
        className='site-menu-link'
        onClick={() => handleConnectWalletModal()}
      >
        <div className={'primary-button'}>
          <span ref={statusRef}>
            {props.walletStatus === 'Connected' ? (
              <div>
                <span>
                  {props.address.substring(0, 6)}....
                  {props.address.substr(-4)}
                  <span
                    className='icon'
                    onClick={() => setShowDisconnect(!showDisconnect)}
                  >
                    <img src='../../images/down-arrow.png' alt='down-arrow' />
                  </span>
                </span>
                <ul
                  className='mobile-header-styles'
                  style={{
                    display: `${showDisconnect ? 'block' : 'none'}`,
                    position: 'absolute',
                  }}
                >
                  <li
                    onClick={() => handleWalletDisconnect()}
                    className={'dc-wallet-dd'}
                  >
                    Disconnect Wallet
                  </li>
                </ul>
              </div>
            ) : (
              props.walletStatus
            )}
          </span>
        </div>
      </a>

      <Modal
        visible={connectWalletModalVisible}
        onCancel={() => {
          setConnectWalletModalVisible(false);
        }}
        closable={false}
        footer={null}
        className='connect-wallet-modal common-modal'
      >
        <div>
          <div className='modal-title'>
            <h2>Connect your wallet</h2>
            <span
              className='icon'
              onClick={() => setConnectWalletModalVisible(false)}
            >
              <svg
                width='12'
                height='12'
                viewBox='0 0 12 12'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M6.00008 7.41423L1.70718 11.7071L0.292969 10.2929L4.58586 6.00001L0.292969 1.70712L1.70718 0.292908L6.00008 4.5858L10.293 0.292908L11.7072 1.70712L7.41429 6.00001L11.7072 10.2929L10.293 11.7071L6.00008 7.41423Z'
                  fill='#CCCCCC'
                />
              </svg>
            </span>
          </div>

          <div className='modal-content'>
            <p className='desc'>
              Connect your wallet to use this product. New to Ethereum? Learn
              more about wallets.
            </p>
            <button className='c-btn' onClick={() => handleWalletConnect()}>
              METAMASK
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        visible={wrongWalletModalVisible}
        onCancel={() => {
          setWrongWalletModalVisible(false);
        }}
        closable={false}
        footer={null}
        className='network-error-modal common-modal'
      >
        <div>
          <h2></h2>
          <p></p>

          <div className='modal-title'>
            <h2>Wrong network</h2>
            <span
              className='icon'
              onClick={() => setWrongWalletModalVisible(false)}
            >
              <svg
                width='12'
                height='12'
                viewBox='0 0 12 12'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path
                  fillRule='evenodd'
                  clipRule='evenodd'
                  d='M6.00008 7.41423L1.70718 11.7071L0.292969 10.2929L4.58586 6.00001L0.292969 1.70712L1.70718 0.292908L6.00008 4.5858L10.293 0.292908L11.7072 1.70712L7.41429 6.00001L11.7072 10.2929L10.293 11.7071L6.00008 7.41423Z'
                  fill='#CCCCCC'
                />
              </svg>
            </span>
          </div>

          <div className='modal-content'>
            <p className='desc'>
              Your wallet is connected to the wrong network. Switch to{' '}
              {networkLabel} in MetaMask to continue.
            </p>
          </div>
        </div>
      </Modal>

      <MetamaskNoticeModal
        noticeModalVisible={noticeModalVisible}
        setNoticeModalVisible={setNoticeModalVisible}
      />
    </>
  );
}
