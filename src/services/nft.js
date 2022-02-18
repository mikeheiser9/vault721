import { isObject, map } from 'lodash';
import {
  onValue,
  ref,
  orderByChild,
  equalTo,
  query,
  orderByKey,
  set,
  push,
  serverTimestamp,
  limitToLast,
} from 'firebase/database';
import { db } from '../../firebase';
import { fetchEventByEventName } from './event';
import axios from 'axios';
//fetch single nft by Id
export const fetchNFTByID = (ID) => {
  return new Promise((res, rej) => {
    try {
      if (ID) {
        const nftRef = query(
          ref(db, 'nft-data'),
          orderByKey(),
          equalTo(ID.trim())
        );
        onValue(
          nftRef,
          (snapshot) => {
            const data = snapshot.val();
            res(data);
          },
          {
            onlyOnce: true,
          }
        );
      } else {
        return rej('please send ID');
      }
    } catch (err) {
      rej(err.message);
    }
  });
};

//fetch single nft by contract
export const fetchNFTByContractAddress = (contractAddress, id) => {
  return new Promise((res, rej) => {
    try {
      if (contractAddress) {
        const nftRef = query(
          ref(db, 'nft-data'),
          orderByChild('contract_address'),
          equalTo(contractAddress.trim())
        );
        onValue(
          nftRef,
          (snapshot) => {
            const data = snapshot.val();
            console.log({ data });
            let filteredKey;
            if (isObject(data)) {
              filteredKey = Object.keys(data).filter(
                (key) => data[key].token_id == id
              );
              console.log({ filteredKey });
              res({ data: data[filteredKey], key: filteredKey[0] });
            }
          },
          {
            onlyOnce: true,
          }
        );
      } else {
        return rej('please send Contract Address');
      }
    } catch (err) {
      rej(err.message);
    }
  });
};

//fetch single nft by Id
export const fetchNFTByTokenID = (ID) => {
  return new Promise((res, rej) => {
    try {
      if (ID) {
        const nftRef = query(
          ref(db, 'nft-data'),
          orderByChild('token_id'),
          equalTo(ID.trim())
        );
        onValue(
          nftRef,
          (snapshot) => {
            const data = snapshot.val();
            res(data);
          },
          {
            onlyOnce: true,
          }
        );
      } else {
        return rej('please send ID');
      }
    } catch (err) {
      rej(err.message);
    }
  });
};

//fetch nfts by event name
export const fetchNftByEventName = async (event_name) => {
  const data = await fetchEventByEventName(event_name);
  const eventData = Object.values(data)[0];
  const collectionDataKeys = Object.keys(eventData.vault_collections);
  const collectionPromiseArray = [];
  collectionDataKeys.map((key) => {
    collectionPromiseArray.push(
      new Promise((res, rej) => {
        try {
          const nftRef = query(
            ref(db, 'nft-data'),
            orderByChild(`vault_collections/${key}/vault_collection_name`),
            equalTo(key.trim())
          );
          onValue(
            nftRef,
            (snapshot) => {
              const data = snapshot.val();
              return res(data);
            },
            {
              onlyOnce: true,
            }
          );
        } catch (err) {
          rej(err.message);
        }
      })
    );
  });
  return new Promise((res, rej) => {
    Promise.all(collectionPromiseArray)
      .then((result) => {
        let concatArray = {};
        result.forEach((r) => {
          concatArray = { ...concatArray, ...r };
        });
        return res(concatArray);
      })
      .then((err) => {
        rej();
        console.log('error', err?.message);
      });
  });
};
//fetch active bids by nft id
export const fetchActiveBidsByNftId = (nftId) => {
  const nftRef = ref(db, `nft-data/${nftId}/active_bids`);
  return new Promise((res, rej) => {
    try {
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        res(data);
      });
    } catch (err) {
      rej(err.message);
    }
  });
};

//fetch highest bid by nft id
export const fetchWinningBidByNftId = (nftId) => {
  const nftRef = ref(db, `nft-data/${nftId}/winning_bid`);
  return new Promise((res, rej) => {
    try {
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        res(data);
      });
    } catch (err) {
      rej(err.message);
    }
  });
};

//dummy set Winning bid by event id
export const setWinningBidByNftId = (nftId) => {
  const nftRef = ref(db, `nft-data/${'-Mvsj4P_tCH_g5XWlb6w'}/winning_bid`);
  return new Promise((res, rej) => {
    try {
      set(nftRef, {
        bid_amount: 1,
        bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64A',
        timestamp: 1644415894663,
      })
        .then((response) => {
          res();
        })
        .catch((err) => {
          rej();
          console.log(err.message);
        });
    } catch (err) {
      rej(err.message);
    }
  });
};

// set isApprove by owner
export const setIsApproveByOwner = (nftId) => {
  try {
    const response = axios.post(
      `http://localhost:8000/setApproveByOwner/${nftId}`
    );
    return response;
  } catch (err) {
    console.log('error', err.message);
  }
  // const nftRef = ref(db, `nft-data/${nftId}/is_approved`);
  // return new Promise((res, rej) => {
  //   try {
  //     set(nftRef, true)
  //       .then((response) => {
  //         res(true);
  //       })
  //       .catch((err) => {
  //         rej();
  //         console.log(err.message);
  //       });
  //   } catch (err) {
  //     rej(err.message);
  //   }
  // });
};

//place bid
export const placeBidByNftId = async (nftId, bidValue, ownerWalletAddress) => {
  return new Promise(async (res, rej) => {
    try {
      const nftActiveBidsRef = await ref(
        db,
        'nft-data/' + nftId + '/active_bids'
      );
      let created = serverTimestamp();
      push(nftActiveBidsRef, {
        bid_amount: bidValue,
        bidder_wallet: ownerWalletAddress,
        timestamp: created,
      })
        .then((response) => {
          res(true);
        })
        .catch((err) => {
          rej(false);
          console.log(err.message);
        });
      res(true);
    } catch (err) {
      console.log(err.message);
      rej(err.message);
    }
  });
};

// set change owner by id
export const changeOwnerById = (nftId, owner_wallet) => {
  const nftRef = ref(db, `nft-data/${nftId}/owner_wallet`);
  return new Promise((res, rej) => {
    try {
      set(nftRef, owner_wallet)
        .then((response) => {
          res(true);
        })
        .catch((err) => {
          rej();
          console.log(err.message);
        });
    } catch (err) {
      rej(err.message);
    }
  });
};
// set nft is sold by id
export const setNftIsSoldById = (nftId) => {
  const nftRef = ref(db, `nft-data/${nftId}/is_sold`);
  return new Promise((res, rej) => {
    try {
      set(nftRef, true)
        .then((response) => {
          res(true);
        })
        .catch((err) => {
          rej();
          console.log(err.message);
        });
    } catch (err) {
      rej(err.message);
    }
  });
};

export const fetchHighestBidder = (nftId) => {
  const nftRef = ref(db, `nft-data/${nftId}/active_bids`);
  return new Promise((res, rej) => {
    try {
      const nftRef1 = query(
        ref(db, `nft-data/${d}/active_bids`),
        orderByChild(`bid_amount`),
        limitToLast(1)
      );
      onValue(nftRef1, async (snapshot) => {
        let data = snapshot.val();
      });
    } catch (err) {
      rej(err.message);
    }
  });
};
