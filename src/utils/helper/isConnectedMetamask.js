export const isConnectedMetamask = () => {
  const userWallet = localStorage.getItem('userWallet');
  if (userWallet) {
    return true;
  } else {
    return false;
  }
};
