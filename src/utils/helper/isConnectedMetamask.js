import detectEthereumProvider from '@metamask/detect-provider';
import Web3 from 'web3';
import { ENV } from '../../../constants';
import web3 from '../../../ethereum/web3';

export const isConnectedMetamaskUsingLocalStorageUsingLocalStorage = () => {
  const userWallet = localStorage.getItem('userWallet');
  if (userWallet) {
    return true;
  } else {
    return false;
  }
};

export const isConnectedMetamask = () => {
  return new Promise(async (res, rej) => {
    try {
      let testWeb3;
      // if (window.ethereum) {
      //   testWeb3 = new Web3(window.ethereum);
      // } else if (window.web3) {
      //   testWeb3 = new Web3(window.web3.currentProvider);
      // }
      testWeb3 = await detectEthereumProvider();
      if (testWeb3) {
        testWeb3 = new Web3(window.ethereum);
        let id = await web3.eth.getChainId();
        const accounts = await testWeb3.eth.getAccounts();
        if (accounts[0] && id === ENV.ETH_NETWORK_CODE) {
          return res('Connected');
        } else if (accounts[0] && id !== ENV.ETH_NETWORK_CODE) {
          return res('Please change your network!');
        } else {
          return res('Please connect your metamask');
        }
      }
    } catch (err) {
      rej(err?.message);
    }
  });
};
