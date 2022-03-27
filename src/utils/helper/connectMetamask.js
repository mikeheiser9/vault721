import web3 from '../../../ethereum/web3';
import Web3 from 'web3';
import detectEthereumProvider from '@metamask/detect-provider';
export const connectMetamask = () => {
  async function handleWalletConnect() {
    let testWeb3;
    testWeb3 = await detectEthereumProvider();
    if (testWeb3) {
      testWeb3 = new Web3(window.ethereum);
      let id = await web3.eth.getChainId();
      props.setChainId(id);
      const accounts = await testWeb3.eth.getAccounts();
      if (accounts[0] && id === ENV.ETH_NETWORK_CODE) {
        // setWalletAndStatus();
      } else if (accounts[0] && id !== ENV.ETH_NETWORK_CODE) {
        setConnectWalletModalVisible(false);
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: web3.utils.numberToHex(ENV.ETH_NETWORK_CODE) }], // chainId must be in hexadecimal numbers
        });
      } else {
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: web3.utils.numberToHex(ENV.ETH_NETWORK_CODE) }], // chainId must be in hexadecimal numbers
        });
      }
    } else {
      window.open(
        'https://metamask.app.link/dapp/efc6-103-215-158-90.ngrok.io',
        '_blank'
      );
    }
  }
};
