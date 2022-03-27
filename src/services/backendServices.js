import axios from 'axios';
const API_URI = process.env.NEXT_PUBLIC_API_URL;
export const placeBidByIdAPI = (
  nftId,
  bidValue,
  ownerWalletAddress,
  tableName
) => {
  try {
    const response = axios.post(`${API_URI}placeBid/${nftId}`, {
      bid_amount: bidValue,
      bidder_wallet: ownerWalletAddress,
      tableName: tableName,
    });
    return response;
  } catch (err) {
    console.log('error', err.message);
  }
};

export const setIsApproveByOwnerAPI = (nftId) => {
  try {
    const response = axios.post(`${API_URI}setApproveByOwner/${nftId}`);
    return response;
  } catch (err) {
    console.log('error', err.message);
  }
};

// set change owner by id
export const changeOwnerByIdsAPI = (nftIds, owner_wallet, bundleId) => {
  try {
    const response = axios.post(`${API_URI}setNftSoldAndOwnerByIds`, {
      owner_wallet,
      ids: nftIds,
      bundleId,
    });
    return response;
  } catch (err) {
    rej(err.message);
  }
};

// set vaultData in blockChain
export const setVaultDataIntoContractAPI = (reqBody) => {
  try {
    const response = axios.post(`${API_URI}setVaultDataIntoContract/`, reqBody);
    return response;
  } catch (err) {
    rej(err.message);
  }
};

// his function call by admin and sell nft
export const approveForSellByAdminAPI = (clamId) => {
  try {
    const response = axios.post(`${API_URI}approveForSellByAdmin/${clamId}`);
    return response;
  } catch (err) {
    rej(err.message);
  }
};
