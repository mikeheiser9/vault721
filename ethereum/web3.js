import Web3 from 'web3';
import { ENV } from '../constants';

let web3;

const getProviderUrl = () => {
  if (ENV.ETH_NETWORK_CODE === 1) {
    return `https://mainnet.infura.io/v3/${ENV.INFURA_PROJECT_ID}`;
  } else if (ENV.ETH_NETWORK_CODE === 4) {
    return `https://rinkeby.infura.io/v3/${ENV.INFURA_PROJECT_ID}`;
  } else {
    throw new Error('Unknown Network provided!!!! Check configuration');
  }
};

if (typeof window !== 'undefined' && typeof window.web3 !== 'undefined') {
  const provider = window.ethereum;
  web3 = new Web3(provider);
} else {
  web3 = new Web3(getProviderUrl());
}

export default web3;
