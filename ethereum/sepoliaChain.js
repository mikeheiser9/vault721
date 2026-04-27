/**
 * MetaMask wallet_addEthereumChain params for Sepolia (chain 11155111).
 * Uses NEXT_PUBLIC_INFURA_PROJECT_ID when NEXT_PUBLIC_SEPOLIA_RPC_URL is unset.
 */
export function getSepoliaAddChainParams() {
  const rpc =
    process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL ||
    (process.env.NEXT_PUBLIC_INFURA_PROJECT_ID
      ? `https://sepolia.infura.io/v3/${process.env.NEXT_PUBLIC_INFURA_PROJECT_ID}`
      : '');

  return {
    chainId: '0xaa36a7',
    chainName: 'Sepolia',
    nativeCurrency: {
      name: 'Sepolia Ether',
      symbol: 'ETH',
      decimals: 18,
    },
    rpcUrls: rpc ? [rpc] : [],
    blockExplorerUrls: ['https://sepolia.etherscan.io'],
  };
}
