import { useEffect } from 'react';
import { db } from '../../../../firebase';

import { ref, onValue, push, set, limitToLast, query } from 'firebase/database';
const AddNFT = () => {
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    try {
      const recentNftDataRef = ref(db, 'nft-data');
      onValue(recentNftDataRef, (snapshot) => {
        const data = snapshot.val();
        console.log({ data });
      });
    } catch (err) {
      console.log(err.message);
    }
  }
  const addNft = async () => {
    try {
      // firebase
      //   .database()
      //   .ref('PATH/TO/LIST')
      //   .limitToLast(1)
      //   .once('value')
      //   .then(function (snapshot) {
      //     snapshot.forEach(function (childSnapshot) {
      //       console.log(childSnapshot.val());
      //     });
      //   });

      // const lastNftRef = query(
      //   ref(db, 'nft-data/-MukZD267xCbwixc27Dh/active_bids'),
      //   limitToLast(1)
      // );
      // onValue(lastNftRef, (snapshot) => {
      //   const data = snapshot.val();
      //   let t = [...data];
      //   console.log({ t });
      //   console.log(t[0]);
      //   console.log({ data });
      // });

      // return;
      const newNftRef = push(nftListRef);
      set(newNftRef, {
        contract_address: '0xb47e3cd837ddf8e4c57f05d70ab865de6e193bbb',
        token_id: '1',
        collection_name: 'demoCollection',
        artist_name: 'demoArtist',
        collection_description: 'No',
        vault_collections: {},
        owner_wallet: '0xb88f61e6fbda83fbfffabe364112137480398018',
        starting_bid: '',
        auction_start: '',
        auction_end: '',
        active_bids: [
          {
            bid_amount: '1',
            bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64',
            timestamp: '1643639704682',
          },
          {
            bid_amount: '1',
            bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64',
            timestamp: '1643639704682',
          },
        ],
        winning_bid: {
          bid_amount: '1',
          bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64',
          timestamp: '1643639704682',
        },
      })
        .then((res) => {
          console.log({ res });
        })
        .catch((err) => {
          console.log(err.message);
        });
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <>
      <button onClick={() => addNft()} style={{ color: 'black' }}>
        Add NFT
      </button>
    </>
  );
};

export default AddNFT;
