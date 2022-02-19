import React from 'react';
import { Menu, Dropdown, Tag } from 'antd';
import { useRouter } from 'next/router';
import Image from 'next/image';
import defaultProfile from '../../public/images/defaultProfile.jpg';
import { auth } from '../../firebase';
import { signOut } from 'firebase/auth';
import { ENV } from '../../constants/index';
import Web3 from 'web3';
import detectEthereumProvider from '@metamask/detect-provider';

function Header({ setAdminWallet }) {
  const user = localStorage.getItem('user');
  const router = useRouter();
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
    let testWeb3;
    // if (window.ethereum) {
    //   testWeb3 = new Web3(window.ethereum);
    // } else if (window.web3) {
    //   testWeb3 = new Web3(window.web3.currentProvider);
    // }
    testWeb3 = await detectEthereumProvider();
    if (testWeb3) {
      testWeb3 = new Web3(window.ethereum);
      let id = await testWeb3.eth.getChainId();
      const accounts = await testWeb3.eth.getAccounts();
      if (accounts[0] && id === ENV.ETH_NETWORK_CODE) {
        setWalletAndStatus();
      } else if (accounts[0] && id !== ENV.ETH_NETWORK_CODE) {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: testWeb3.utils.numberToHex(ENV.ETH_NETWORK_CODE) }], // chainId must be in hexadecimal numbers
        });
        setWalletAndStatus();
      } else {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: testWeb3.utils.numberToHex(ENV.ETH_NETWORK_CODE) }], // chainId must be in hexadecimal numbers
        });
        setWalletAndStatus();
      }
    }
  };

  const setWalletAndStatus = async () => {
    let testWeb3;
    testWeb3 = await detectEthereumProvider();
    if (typeof window !== 'undefined' && typeof window.web3 !== 'undefined') {
      try {
        let testWeb3 = new Web3(window.ethereum);
        await window.ethereum.enable();
        testWeb3 = new Web3(window.ethereum);
        const accounts = await testWeb3.eth.getAccounts();
        if (accounts?.length > 0) {
          const balance = testWeb3.utils.fromWei(
            await testWeb3.eth.getBalance(accounts[0]),
            'ether'
          );
          setAdminWallet(accounts[0]);
          // localStorage.setItem('userWallet', accounts[0]);
          // localStorage.setItem('walletAmount', balance);
        }
        if (!accounts.length > 0) {
          // localStorage.removeItem('userWallet');
          // localStorage.removeItem('walletAmount');
        }
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div className='App header__container'>
      <div className='header__user-info-group-container justify-content-end'>
        {/* <button
          style={{ background: 'black' }}
          onClick={() => connectMetamask()}
        >
          Connect Metamask
        </button>{' '} */}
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
    </div>
  );
}

export default Header;
