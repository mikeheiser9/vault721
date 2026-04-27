import Web3 from 'web3';
import { ENV } from '../constants';
import { getSepoliaAddChainParams } from './sepoliaChain';

/**
 * Ask MetaMask to switch to ENV.ETH_NETWORK_CODE; on Sepolia, add the chain if missing (4902).
 */
export async function ensureEthereumChain() {
  if (typeof window === 'undefined' || !window.ethereum) {
    return;
  }
  const hex = Web3.utils.numberToHex(ENV.ETH_NETWORK_CODE);
  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: hex }],
    });
  } catch (err) {
    if (err.code === 4902 && ENV.ETH_NETWORK_CODE === 11155111) {
      const add = getSepoliaAddChainParams();
      if (!add.rpcUrls?.length) {
        throw new Error(
          'Sepolia RPC not configured: set NEXT_PUBLIC_SEPOLIA_RPC_URL or NEXT_PUBLIC_INFURA_PROJECT_ID.'
        );
      }
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [add],
      });
      return;
    }
    throw err;
  }
}
