import React, { useEffect, useState } from 'react';
import { Menu, Dropdown, Tag, Button, Modal } from 'antd';
import { useRouter } from 'next/router';
import Image from 'next/image';
import defaultProfile from '../../public/images/defaultProfile.jpg';
import { auth } from '../../firebase';
import { signOut } from 'firebase/auth';
import web3 from '../../ethereum/web3';
import { ENV } from '../../constants/index';
import Web3 from 'web3';
import detectEthereumProvider from '@metamask/detect-provider';
import { isConnectedMetamask } from '../../src/utils/helper/isConnectedMetamask';
import { ethEnabled } from '../../src/utils/helper/ethEnabled';
import MetamaskNoticeModal from '../MetamaskNoticeModal';

function Header({
  setAdminWallet = false,
  adminWallet = false,
  btnVisible = false,
}) {
  const user = localStorage.getItem('user');
  const router = useRouter();
  const [noticeModalVisible, setNoticeModalVisible] = useState(false);

  useEffect(() => {
    btnVisible && checkMetamaskIsConnected();
    btnVisible &&
      window.ethereum &&
      window.ethereum.on('accountsChanged', (accounts) => {
        if (!accounts.length > 0) {
          setAdminWallet({ address: '', amount: '' });
        } else {
          checkMetamaskIsConnected();
        }
      });
  }, []);

  const checkMetamaskIsConnected = async () => {
    const result = await isConnectedMetamask();
    if (result.msg === 'Connected') {
      const wallet = result.account;
      const useWalletAmount = result.balance;
      if (wallet && useWalletAmount) {
        setAdminWallet({ address: wallet, amount: useWalletAmount });
      }
    }
  };

  const logOut = () => {
    try {
      signOut(auth)
        .then(() => {
          router.push('/admin/login');
          // Sign-out successful.
        })
        .catch((error) => {
          console.log({ error });
          // An error happened.
        });
    } catch (err) {
      console.log(err.message);
    }
  };

  // Mini Components
  const avatarMenu = (
    <Menu>
      <Menu.Item key={'1'}>
        <Tag
          className='user-cta__btn--logout'
          color='red'
          onClick={() => {
            logOut();
          }}
        >
          logout
        </Tag>
      </Menu.Item>
    </Menu>
  );

  const connectMetamask = async () => {
    //for enable ETH
    const isEthEnabled = await ethEnabled();
    let testWeb3;
    testWeb3 = await detectEthereumProvider();
    if (isEthEnabled && testWeb3) {
      testWeb3 = new Web3(window.ethereum);
      let id = await web3.eth.getChainId();
      // const accounts = await testWeb3.eth.getAccounts();
      const accounts = await ethereum.request({
        method: 'eth_requestAccounts',
      });
      if (accounts[0] && id === ENV.ETH_NETWORK_CODE) {
        setWalletAndStatus();
      } else if (accounts[0] && id !== ENV.ETH_NETWORK_CODE) {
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
    } else {
      setNoticeModalVisible(true);
      // window.location.assign(
      //   `https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`
      // );
    }
  };

  const setWalletAndStatus = async () => {
    //for enable ETH
    const isEthEnabled = await ethEnabled();
    let testWeb3;
    testWeb3 = await detectEthereumProvider();
    if (
      isEthEnabled &&
      testWeb3 &&
      typeof window !== 'undefined' &&
      typeof window.web3 !== 'undefined'
    ) {
      try {
        await window.ethereum.enable();
        testWeb3 = new Web3(window.ethereum);
        // const accounts = await testWeb3.eth.getAccounts();
        const accounts = await ethereum.request({
          method: 'eth_requestAccounts',
        });
        if (accounts?.length > 0) {
          const balance = web3.utils.fromWei(
            await web3.eth.getBalance(accounts[0]),
            'ether'
          );
          setAdminWallet({ address: accounts[0], amount: balance });
        }
        if (!accounts.length > 0) {
        }
      } catch (err) {
        console.log(err);
      }
    } else {
      setNoticeModalVisible(true);
      // window.location.assign(
      //   `https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`
      // );
    }
  };
  return (
    <div className='App header__container'>
      <div className='header__user-info-group-container justify-content-end'>
        {btnVisible && (
          <button
            style={{ background: 'black' }}
            onClick={() => connectMetamask()}
          >
            {adminWallet.address
              ? `${adminWallet.address.substring(
                  0,
                  6
                )}...${adminWallet.address.substr(-4)}`
              : 'Connect Metamask'}
          </button>
        )}
        <span className='user-name'>{user}</span>
        <Dropdown
          overlay={avatarMenu}
          trigger={['click']}
          getPopupContainer={(trigger) => trigger.parentNode}
        >
          <a
            className='ant-dropdown-link'
            href='/logout'
            onClick={(e) => e.preventDefault()}
          >
            <div className='avatar sb-avatar'>
              <Image
                className='avatar sb-avatar__image'
                src={defaultProfile}
                alt=''
              />
            </div>
          </a>
        </Dropdown>
      </div>
      {/* notice */}
      <MetamaskNoticeModal
        noticeModalVisible={noticeModalVisible}
        setNoticeModalVisible={setNoticeModalVisible}
      />
    </div>
  );
}

export default Header;
