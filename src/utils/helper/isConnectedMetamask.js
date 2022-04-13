import detectEthereumProvider from '@metamask/detect-provider';
import Web3 from 'web3';
import { ENV } from '../../../constants';
import web3 from '../../../ethereum/web3';
import { ethEnabled } from './ethEnabled';

export const isConnectedMetamask = () => {
  return new Promise(async (res, rej) => {
    try {
      //for enable ETH
      const isEthEnabled = await ethEnabled();
      let testWeb3;
      testWeb3 = await detectEthereumProvider();
      if (testWeb3 && isEthEnabled) {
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
        return res({ msg: 'web3-not-found' });
        // window.location.assign(
        //   `https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`
        // );
      }
    } catch (err) {
      rej(err?.message);
    }
  });
};
