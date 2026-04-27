export const ENV = {
  ETH_NETWORK_CODE: parseInt(process.env.NEXT_PUBLIC_ETH_NETWORK_CODE, 10),
  ETH_NETWORK_NAME: process.env.NEXT_PUBLIC_ETH_NETWORK_NAME,
  INFURA_PROJECT_ID: process.env.NEXT_PUBLIC_INFURA_PROJECT_ID,
};

export const URL_LINKS = {
  BUSINESS: 'https://www.vault721.io/',
  TWITTER: 'https://twitter.com/vault721',
  ETHERSCAN: (function () {
    const code = ENV.ETH_NETWORK_CODE;
    if (!Number.isFinite(code)) {
      return 'https://sepolia.etherscan.io';
    }
    if (code === 1) {
      return `https://etherscan.io`;
    }
    if (code === 4) {
      return `https://rinkeby.etherscan.io`;
    }
    if (code === 11155111) {
      return `https://sepolia.etherscan.io`;
    }
    throw new Error(
      'Cannot determine Etherscan base URL from NEXT_PUBLIC_ETH_NETWORK_CODE.'
    );
  })(),
};
