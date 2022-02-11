import {
  onValue,
  ref,
  orderByChild,
  equalTo,
  query,
  orderByKey,
} from 'firebase/database';
import { db } from '../../firebase';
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
export const fetchNftByEventName = (event_name) => {
  const nftRef = query(
    ref(db, 'nft-data'),
    orderByChild(`vault_collections/${event_name}/vault_collection_name`),
    equalTo(event_name.trim())
  );
  return new Promise((res, rej) => {
    try {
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
  });
};
//fetch active bis by event id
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
