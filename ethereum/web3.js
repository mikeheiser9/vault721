import Web3 from 'web3';
import { ENV } from '../constants';

let web3;

const getProviderUrl = () => {
  const code = ENV.ETH_NETWORK_CODE;
  if (!Number.isFinite(code)) {
    return (
      process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL ||
      (ENV.INFURA_PROJECT_ID
        ? `https://sepolia.infura.io/v3/${ENV.INFURA_PROJECT_ID}`
        : 'https://rpc.sepolia.org')
    );
  }
  if (code === 1) {
    return `https://mainnet.infura.io/v3/${ENV.INFURA_PROJECT_ID}`;
  }
  if (code === 4) {
    return `https://rinkeby.infura.io/v3/${ENV.INFURA_PROJECT_ID}`;
  }
  if (code === 11155111) {
    if (process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL) {
      return process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL;
    }
    return `https://sepolia.infura.io/v3/${ENV.INFURA_PROJECT_ID}`;
  }
  throw new Error('Unknown network: set NEXT_PUBLIC_ETH_NETWORK_CODE (e.g. 11155111 for Sepolia).');
};

if (typeof window !== 'undefined' && typeof window.web3 !== 'undefined') {
  const provider = window.ethereum;
  web3 = new Web3(provider);
} else {
  web3 = new Web3(getProviderUrl());
}

export default web3;
