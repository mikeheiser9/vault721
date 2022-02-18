import { useState, useEffect, useRef } from 'react';
import web3 from '../ethereum/web3';
import Web3 from 'web3';
import { ENV } from '../constants';
import { Modal } from 'antd';

export default function ButtonMetaMask(props) {
  const [connectWalletModalVisible, setConnectWalletModalVisible] =
    useState(false);
  const [wrongWalletModalVisible, setWrongWalletModalVisible] = useState(false);
  const statusRef = useRef(null);
  const [showDisconnect, setShowDisconnect] = useState(false);

  async function handleWalletDisconnect() {
    localStorage.removeItem('userWallet');
    localStorage.removeItem('walletAmount');
    props.setWalletAmount('');
    props.setWalletStatus('Connect Wallet');
    props.setAddress('');
  }

  async function handleWalletConnect() {
    let testWeb3;
    if (window.ethereum) {
      testWeb3 = new Web3(window.ethereum);
    } else if (window.web3) {
      testWeb3 = new Web3(window.web3.currentProvider);
    }
    if (testWeb3) {
      let id = await web3.eth.getChainId();
      props.setChainId(id);
      const accounts = await testWeb3.eth.getAccounts();
      if (accounts[0] && id === ENV.ETH_NETWORK_CODE) {
        setWalletAndStatus();
      } else if (accounts[0] && id !== ENV.ETH_NETWORK_CODE) {
        setWrongWalletModalVisible(true);
        setConnectWalletModalVisible(false);
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: web3.utils.numberToHex(ENV.ETH_NETWORK_CODE) }], // chainId must be in hexadecimal numbers
        });
        setWalletAndStatus();
      } else {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: web3.utils.numberToHex(ENV.ETH_NETWORK_CODE) }], // chainId must be in hexadecimal numbers
        });
        setWalletAndStatus();
      }
      props.setHasProvider(true);
    }
  }

  const setWalletAndStatus = async () => {
    setWrongWalletModalVisible(false);
    if (typeof window !== 'undefined' && typeof window.web3 !== 'undefined') {
      try {
        await window.ethereum.enable();
        const accounts = await web3.eth.getAccounts();
        if (accounts?.length > 0) {
          props.setAddress(accounts[0]);
          localStorage.setItem('userWallet', accounts[0]);
          props.setWalletStatus('Connected');
          const balance = web3.utils.fromWei(
            await web3.eth.getBalance(accounts[0]),
            'ether'
          );
          props.setWalletAmount(balance);
          localStorage.setItem('walletAmount', balance);
        }
        if (!accounts.length > 0) {
          localStorage.removeItem('userWallet');
          localStorage.removeItem('walletAmount');
          props.setWalletAmount('');
          props.setAddress('');
        }
        setConnectWalletModalVisible(false);
      } catch (err) {
        console.log(err);
      }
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
        let testWeb3;
        if (window.ethereum) {
          testWeb3 = new Web3(window.ethereum);
        } else if (window.web3) {
          testWeb3 = new Web3(window.web3.currentProvider);
        }
        props.setChainId(web3.utils.hexToNumber(chainId));
        const accounts = await testWeb3.eth.getAccounts();
        if (
          accounts[0] &&
          web3.utils.hexToNumber(chainId) === ENV.ETH_NETWORK_CODE
        ) {
          setWalletAndStatus();
        } else if (
          accounts[0] &&
          web3.utils.hexToNumber(chainId) !== ENV.ETH_NETWORK_CODE
        ) {
          setWrongWalletModalVisible(true);
          setConnectWalletModalVisible(false);
          props.setAddress('');
          props.setWalletStatus('Connect Wallet');
        }
      });

      window.ethereum.on('accountsChanged', (accounts) => {
        props.setAddress('');
        props.setWalletStatus('Connect Wallet');
      });
    }
  }, [props.hasProvider]);

  useEffect(() => {
    if (props.address === '' || web3.utils.hexToNumber(props.chainId) !== 1) {
      props.setWalletStatus('Connect Wallet');
    } else {
      props.setWalletStatus('Connected');
    }
  }, [props.chainId]);

  // metamask disconnect remove wallet from local storage
  useEffect(() => {
    window.ethereum &&
      window.ethereum.on('accountsChanged', (accounts) => {
        if (!accounts.length > 0) {
          localStorage.removeItem('userWallet');
          localStorage.removeItem('walletAmount');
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
        <span className='icon'>
          <svg
            xmlns='http://www.w3.org/2000/svg'
            id='Filled'
            viewBox='0 0 24 24'
            width='512'
            height='512'
          >
            <path d='M19,3H5A5.006,5.006,0,0,0,0,8H24A5.006,5.006,0,0,0,19,3Z' />
            <path d='M0,16a5.006,5.006,0,0,0,5,5H19a5.006,5.006,0,0,0,5-5V10H0Zm7-.5A1.5,1.5,0,1,1,5.5,14,1.5,1.5,0,0,1,7,15.5' />
          </svg>
        </span>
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
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width='16'
                      height='16'
                      viewBox='0 0 16 16'
                    >
                      <path
                        fill='#ffffff'
                        fillRule='evenodd'
                        d='M12.2929,5.292875 C12.6834,4.902375 13.3166,4.902375 13.7071,5.292875 C14.0976,5.683375 14.0976,6.316555 13.7071,6.707085 L8.70711,11.707085 C8.31658,12.097605 7.68342,12.097605 7.29289,11.707085 L2.29289,6.707085 C1.90237,6.316555 1.90237,5.683375 2.29289,5.292875 C2.68342,4.902375 3.31658,4.902375 3.70711,5.292875 L8,9.585765 L12.2929,5.292875 Z'
                      />
                    </svg>
                  </span>
                </span>
                <ul style={{ display: `${showDisconnect ? 'block' : 'none'}` }}>
                  <li onClick={() => handleWalletDisconnect()}>disconnect</li>
                </ul>
              </div>
            ) : (
              props.walletStatus
            )}
          </span>
        </div>

        {/* <div className={'primary-button'}>
          <span ref={statusRef}>
            {props.walletStatus === 'Connected'
              ? `${props.address.substring(0, 6)}....${props.address.substr(
                  -4
                )}`
              : props.walletStatus}
          </span>
        </div> */}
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
                {/* <path fill-rule="evenodd" clip-rule="evenodd" d="M6.00008 7.41423L1.70718 11.7071L0.292969 10.2929L4.58586 6.00001L0.292969 1.70712L1.70718 0.292908L6.00008 4.5858L10.293 0.292908L11.7072 1.70712L7.41429 6.00001L11.7072 10.2929L10.293 11.7071L6.00008 7.41423Z" fill="#CCCCCC" /> */}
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
        visible={wrongWalletModalVisible} //true
        // visible={true} //true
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
              Your wallet is connected to the wrong network. Please change it to
              the Ethereum mainnet to continue.
            </p>
          </div>
        </div>
      </Modal>
    </>
  );
}
