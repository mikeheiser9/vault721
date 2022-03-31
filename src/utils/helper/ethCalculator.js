import Web3 from 'web3';

export const getCommission = (value) => {
  let commission = (value * 5) / 100;
  commission = Web3.utils.fromWei(commission + '', 'ether');
  return commission;
};
export const shouldSendETHBuyerSeller = (value) => {
  let commission = (value * 5) / 100;
  let ethValue = value - commission;
  ethValue = Web3.utils.fromWei(ethValue + '', 'ether');
  return ethValue;
};
