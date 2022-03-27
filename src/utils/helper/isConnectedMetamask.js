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
      testWeb3 = await detectEthereumProvider();
      if (testWeb3) {
        testWeb3 = new Web3(window.ethereum);
        let id = await web3.eth.getChainId();
        const accounts = await testWeb3.eth.getAccounts();
        const balance = web3.utils.fromWei(
          await web3.eth.getBalance(accounts[0]),
          'ether'
        );
        if (accounts[0] && id === ENV.ETH_NETWORK_CODE) {
          return res({ msg: 'Connected', account: accounts[0], balance });
        } else if (accounts[0] && id !== ENV.ETH_NETWORK_CODE) {
          return res({ msg: 'Please change your network!' });
        } else {
          return res({ msg: 'Please connect your metamask' });
        }
      } else {
        window.open(
          'https://metamask.app.link/dapp/efc6-103-215-158-90.ngrok.io',
          '_blank'
        );
      }
    } catch (err) {
      rej(err?.message);
    }
  });
};
