import { isArray, isObject, map } from 'lodash';
import {
  onValue,
  ref,
  orderByChild,
  equalTo,
  query,
  orderByKey,
  set,
  limitToLast,
} from 'firebase/database';
import { db } from '../../firebase';
import { fetchEventByEventName } from './event';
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
            let filteredKey;
            if (isObject(data)) {
              filteredKey = Object.keys(data).filter(
                (key) => data[key].token_id == id
              );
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

export const fetchAllNFT = () => {
  const nftRef = ref(db, `nft-data`);
  return new Promise((res, rej) => {
    try {
      onValue(nftRef, async (snapshot) => {
        let data = snapshot.val();
        if (isObject(data)) {
          return res(data);
        } else {
          return res({});
        }
      });
    } catch (err) {
      rej(err.message);
    }
  });
};

//fetch multiple nft by Id
export const fetchNFTByMultipleID = (ID) => {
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
