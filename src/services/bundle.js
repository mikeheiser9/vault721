import { fetchEventByEventName } from './event';
import {
  onValue,
  ref,
  orderByChild,
  equalTo,
  query,
  orderByKey,
} from 'firebase/database';
import { db } from '../../firebase';
import { isObject } from 'lodash';

//fetch nft bundle by event name
export const fetchNftBundleByEventName = async (event_name) => {
  const data = await fetchEventByEventName(event_name);
  let eventData = {};
  if (data && isObject(data)) {
    eventData = Object.values(data)[0];
  }
  let collectionDataKeys = [];
  if (eventData.vault_collections) {
    collectionDataKeys = Object.keys(eventData.vault_collections);
  }
  const collectionPromiseArray = [];
  collectionDataKeys.map((key) => {
    collectionPromiseArray.push(
      new Promise((res, rej) => {
        try {
          const nftRef = query(
            ref(db, 'bundles'),
            orderByChild(`collections/${key}`),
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

//fetch nft bundle by id
export const fetchNftBundleById = async (id) => {
  return new Promise((res, rej) => {
    try {
      const nftBundleRef = query(
        ref(db, 'bundles'),
        orderByKey(),
        equalTo(id.trim())
      );
      onValue(
        nftBundleRef,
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

//fetch All nft bundle
export const fetchAllNftBundle = async () => {
  const nftBundleRef = ref(db, 'bundles');
  return new Promise((res, rej) => {
    try {
      onValue(
        nftBundleRef,
        (snapshot) => {
          const data = snapshot.val();
          if (isObject(data)) {
            return res(data);
          } else {
            return res({});
          }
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

//fetch single nft by contract
export const fetchNFTBundleByOwnerAddress = (ownerAddress) => {
  return new Promise((res, rej) => {
    try {
      if (ownerAddress) {
        const nftRef = query(
          ref(db, 'bundles'),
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
