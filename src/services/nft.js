import { isObject } from 'lodash';
import {
  onValue,
  ref,
  orderByChild,
  equalTo,
  query,
  orderByKey,
} from 'firebase/database';
const API_URI = process.env.NEXT_PUBLIC_API_URL;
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
  const collectionDataKeys = eventData.vault_collections
    ? Object.keys(eventData.vault_collections)
    : [];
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

// set claim toggle
export const setClaimToggleAPI = async (id, tableName) => {
  try {
    const response = await axios.post(`${API_URI}setClaimToggle/${id}`, {
      tableName,
    });
    return response;
  } catch (err) {
    return err;
  }
};

//set Reject toggle
export const setRejectToggleAPI = async (id, tableName, transaction_hash) => {
  try {
    const response = await axios.post(`${API_URI}setRejectToggle/${id}`, {
      tableName,
      transaction_hash,
    });
    return response;
  } catch (err) {
    return err;
  }
};

//fetch single nft by contract
export const fetchNFTByOwnerAddress = (ownerAddress) => {
  return new Promise((res, rej) => {
    try {
      if (ownerAddress) {
        const nftRef = query(
          ref(db, 'nft-data'),
          orderByChild('owner_wallet'),
          equalTo(ownerAddress.trim())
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
        return rej('please send Contract Address');
      }
    } catch (err) {
      rej(err.message);
    }
  });
};
