import { collection, getDocs } from 'firebase/firestore/lite';
import { useEffect } from 'react';
import { db } from '../../../../firebase';
const AddNFT = () => {
  useEffect(() => {
    getData();
  }, []);
  async function getData() {
    const nftCol = collection(db, 'nft-data');
    const nftSnapshot = await getDocs(nftCol);
    console.log({ nftSnapshot });
  }
  return <h1>Add NFT</h1>;
};

export default AddNFT;
