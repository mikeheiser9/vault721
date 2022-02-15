import { Modal } from 'antd';
import {
  limitToLast,
  onValue,
  orderByChild,
  query,
  ref,
} from 'firebase/database';
import { isObject } from 'lodash';
import { useEffect, useState } from 'react';
import { db } from '../firebase';
import { placeBidByNftId } from '../src/services/nft';
import { openNotificationWithIcon } from '../src/utils/helper';
const PlaceBidModal = ({
  placeBidModalVisible,
  setPlaceBidModalVisible,
  nftDataObj,
  nftId,
}) => {
  const [currentHighestBidderPrice, setCurrentHighestBidderPrice] = useState(
    nftDataObj.starting_bid
  );
  const [loading, setLoading] = useState(false);
  const [bidValue, setBidValue] = useState(0);
  const [errorMessage, setErrorMessage] = useState('');
  const [bidButtonEnable, setBidButtonEnable] = useState(true);
  const ownerWalletETH = localStorage.getItem('walletAmount');
  const ownerWalletAddress = localStorage.getItem('userWallet');
  useEffect(() => {
    nftId && fetchingHighestBidder(nftId);
  }, [nftId]);

  const fetchingHighestBidder = (nftId) => {
    setLoading(true);
    try {
      const nftRef = query(
        ref(db, `nft-data/${nftId}/active_bids`),
        orderByChild(`bid_amount`),
        limitToLast(1)
      );
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        setLoading(false);
        data &&
          isObject(data) &&
          Object.values(data)[0]?.bid_amount &&
          setCurrentHighestBidderPrice(Object.values(data)[0]?.bid_amount);
      });
    } catch (err) {
      console.log('error', err.message);
    }
  };
  const placeBid = async () => {
    try {
      const response = await placeBidByNftId(
        nftId,
        parseFloat(bidValue),
        ownerWalletAddress
      );
      if (response) {
        openNotificationWithIcon('success', 'Your bid successfully created!');
        setPlaceBidModalVisible(false);
      } else {
        openNotificationWithIcon('error', 'Your bid has been failed!');
      }
    } catch (err) {
      console.log('error', err.message);
      openNotificationWithIcon('error', err?.message);
    }
  };

  const validation = (e) => {
    const bid = e.target.value;
    if (isNaN(bid)) {
      setBidValue(0);
      setErrorMessage('Enter valid ETH');
      setBidButtonEnable(true);
    } else if (!(parseFloat(ownerWalletETH) >= parseFloat(bid))) {
      setErrorMessage('Not enough ETH to make offer');
      setBidValue(0);
      setBidButtonEnable(true);
    } else if (!(bid >= currentHighestBidderPrice)) {
      setErrorMessage(
        `Offer must be at least the minimum price per unit of ${currentHighestBidderPrice} WETH`
      );
      setBidValue(0);
      setBidButtonEnable(true);
    } else {
      setBidValue(bid);
      setErrorMessage('');
      setBidButtonEnable(false);
    }
  };

  return (
    <>
      {!loading && (
        <Modal
          visible={placeBidModalVisible}
          onCancel={() => {
            setPlaceBidModalVisible(false);
          }}
          closable={false}
          footer={null}
          bodyStyle={{ backgroundColor: 'black' }}
        >
          <div>
            <p>Place a bid</p>
            <span>Bid must be at least XYZ</span>
            <p>Bid</p>
            <input
              placeholder='Enter bid'
              onKeyUp={(e) => validation(e)}
            ></input>
            <span>{errorMessage}</span>
            <p>Your Balance</p>
            <p>{ownerWalletETH && parseFloat(ownerWalletETH).toFixed(4)}</p>
            <p>Total bid amount</p>
            <p>
              {currentHighestBidderPrice
                ? currentHighestBidderPrice
                : nftDataObj.starting_bid}
              ETH
            </p>
            {/* <p>{bidValue ? bidValue : 0} ETH</p> */}
            <button onClick={() => placeBid()} disabled={bidButtonEnable}>
              PLACE BID
            </button>
            <button onClick={() => setPlaceBidModalVisible(false)}>
              CANCEL
            </button>
          </div>
        </Modal>
      )}
    </>
  );
};
export default PlaceBidModal;
