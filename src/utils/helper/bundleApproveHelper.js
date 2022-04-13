import detectEthereumProvider from '@metamask/detect-provider';
import { isArray } from 'lodash';
import Web3 from 'web3';
import { erc1155 } from '../../../blockChainAssets/abi1/erc1155';
import { erc721 } from '../../../blockChainAssets/abi1/erc721';
import web3 from '../../../ethereum/web3';
import { openNotificationWithIcon } from '../helper';
import { ethEnabled } from './ethEnabled';

export const bundleApproveHelperFunc = async (nftArrayState, address) => {
  return new Promise(async (mainResolve, mainReject) => {
    try {
      //for enable ETH
      const isEthEnabled = await ethEnabled();

      let flag = true;
      const testWeb3 = await detectEthereumProvider();
      if (isEthEnabled && testWeb3 && typeof web3 !== 'undefined') {
        const web3js = new Web3(window.ethereum);
        const accounts = await ethereum.request({
          method: 'eth_requestAccounts',
        });
        let account = accounts[0];
        if (account) {
          flag = false;
          //admin contract
          const adminContractAddress =
            process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
          //filet NFT's by owner
          const filteredNftArray = nftArrayState.filter(
            (nft) => nft.owner_wallet.toLowerCase() === address?.toLowerCase()
          );
          //filter NFT's by 1155 type
          let filterBy1155NFT = filteredNftArray.filter(
            (nft) => nft.contractType === 'ERC1155'
          );
          //filter NFT's by contract
          let filterByContract = filteredNftArray.reduce((unique, o) => {
            if (
              !unique.some(
                (obj) =>
                  obj.contract_address === o.contract_address &&
                  obj.contractType === o.contractType
              )
            ) {
              unique.push(o);
            }
            return unique;
          }, []);

          //check only 1155 nfts exits or not
          let checkNFTExistOrNotPromiseArray = [];

          filterBy1155NFT.forEach((obj) => {
            checkNFTExistOrNotPromiseArray.push(
              new Promise((resolve, reject) => {
                const vault721 = new web3js.eth.Contract(
                  erc1155,
                  obj.contract_address
                );
                vault721.methods
                  .exists(obj.token_id)
                  .call()
                  .then((response) => {
                    resolve({
                      ...obj,
                      exist: response,
                    });
                  })
                  .catch((err) => {
                    reject(err);
                    console.log(err.message);
                  });
              })
            );
          });

          //check only 1155 nfts exits or not
          Promise.all(checkNFTExistOrNotPromiseArray)
            .then((result) => {
              let notExistNftArray = [];
              if (result && isArray(result)) {
                notExistNftArray = result.filter((obj) => !obj?.exist);

                //----- 1155 NFT store by its key(contract) and values(contracts ids array)
                let NFT1155Obj = {};
                notExistNftArray.forEach((obj) => {
                  if (!NFT1155Obj[obj.contract_address]?.tokenIds) {
                    NFT1155Obj[obj.contract_address] = {
                      tokenIds: [],
                      amounts: [],
                    };
                  }
                  NFT1155Obj[obj.contract_address] = {
                    tokenIds: [
                      ...NFT1155Obj[obj.contract_address].tokenIds,
                      obj.token_id,
                    ],
                    amounts: [...NFT1155Obj[obj.contract_address]?.amounts, 1],
                    owner_wallet: obj.owner_wallet,
                  };
                });

                //for mint array using batch mint----------------start
                let mintNftsPromiseArray = [];
                Object.keys(NFT1155Obj).forEach(async (key) => {
                  mintNftsPromiseArray.push(
                    new Promise(async (resolve, reject) => {
                      try {
                        const vault721 = new web3js.eth.Contract(erc1155, key);
                        const mintResult = await vault721.methods
                          .batchMint(
                            NFT1155Obj[key].owner_wallet,
                            NFT1155Obj[key].tokenIds,
                            NFT1155Obj[key].amounts,
                            '0x00'
                          )
                          .send({ from: NFT1155Obj[key].owner_wallet });
                        resolve(mintResult);
                      } catch (err) {
                        reject(err);
                        console.log('error', err.message);
                      }
                    })
                  );
                });
                Promise.all(mintNftsPromiseArray)
                  .then((result) => {
                    let approveNFTPromiseArray = [];
                    filterByContract.forEach((obj) => {
                      approveNFTPromiseArray.push(
                        new Promise(async (resolve, reject) => {
                          try {
                            if (obj.contractType === 'ERC721') {
                              const vault721 = new web3js.eth.Contract(
                                erc721,
                                obj.contract_address
                              );
                              const approveResult = await vault721.methods
                                .setApprovalForAll(adminContractAddress, true)
                                .send({ from: obj.owner_wallet });
                              resolve(approveResult);
                            } else {
                              const vault721 = new web3js.eth.Contract(
                                erc1155,
                                obj.contract_address
                              );
                              const approveResult = await vault721.methods
                                .setApprovalForAll(adminContractAddress, true)
                                .send({ from: obj.owner_wallet });
                              resolve(approveResult);
                            }
                          } catch (err) {
                            reject(err);
                          }
                        })
                      );
                    });
                    Promise.all(approveNFTPromiseArray)
                      .then((result) => {
                        mainResolve({ result, filterByContract });
                      })
                      .catch((err) => {
                        console.log('error', err?.message);
                      });
                  })
                  .catch((err) => {
                    console.log('error', err.message);
                  });
                //for mint array using batch mint----------------end
              }
            })
            .catch((err) => {
              console.log('error', err.message);
            });
        }
      } else {
        mainResolve('web3-not-support');
        // window.location.assign(
        //   `https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`
        // );
      }
      //something went wrong show the notification
      if (flag) {
        openNotificationWithIcon('error', 'Something went wrong!');
        mainReject('Something went wrong!');
      }
    } catch (err) {
      mainReject(err);
    }
  });
};
