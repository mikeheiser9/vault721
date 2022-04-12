import { useEffect, useState } from 'react';
import {
  checkAuctionStage,
  openNotificationWithIcon,
} from '../src/utils/helper';
import {
  limitToLast,
  onValue,
  orderByChild,
  query,
  ref,
} from 'firebase/database';
import { isObject } from 'lodash';
import { db } from '../firebase';
import { isConnectedMetamask } from '../src/utils/helper/isConnectedMetamask';
import PlaceBidModal from './PlaceBidModal ';

const PlaceBidButton = ({
  eventAuctionStart,
  eventAuctionEnd,
  nftDataObj,
  nftId,
  address,
  bidData,
  walletAmount,
  tableName,
}) => {
  const [disabled, setDisabled] = useState(true);
  const [placeBidModalVisible, setPlaceBidModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentHighestBidderPrice, setCurrentHighestBidderPrice] = useState(
    nftDataObj.starting_bid
  );
  const [currentHighestBidderAddress, setCurrentHighestBidderAddress] =
    useState();

  useEffect(() => {
    nftId && fetchingHighestBidder(nftId);
  }, [nftId]);
  const fetchingHighestBidder = (nftId) => {
    setLoading(true);
    try {
      const nftRef = query(
        ref(db, `${tableName}/${nftId}/active_bids`),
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
        data &&
          isObject(data) &&
          Object.values(data)[0]?.bidder_wallet &&
          setCurrentHighestBidderAddress(Object.values(data)[0]?.bidder_wallet);
      });
    } catch (err) {
      console.log('error', err.message);
    }
  };

  useEffect(() => {
    if (eventAuctionEnd && eventAuctionStart) {
      const stage = checkAuctionStage(eventAuctionStart, eventAuctionEnd);
      if (stage === 'AUCTION_ON_GOING') {
        setDisabled(false);
      }
    }
  }, [eventAuctionStart, eventAuctionEnd]);

  const openBidModalVisible = async () => {
    const isConnected = await isConnectedMetamask();
    if (isConnected.msg === 'Connected') {
      setPlaceBidModalVisible(true);
    } else {
      openNotificationWithIcon('error', isConnected.msg);
    }
  };

  return (
    <>
      {address && (
        <div className='btn-wrapper' disabled={disabled}>
          <button
            onClick={disabled ? null : () => openBidModalVisible()}
            disabled={address === currentHighestBidderAddress || disabled}
            className={`${
              address === currentHighestBidderAddress && 'current-highest-bid'
            }`}
          >
            PLACE A BID
          </button>
        </div>
      )}
      <PlaceBidModal
        placeBidModalVisible={placeBidModalVisible}
        setPlaceBidModalVisible={setPlaceBidModalVisible}
        nftDataObj={nftDataObj}
        nftId={nftId}
        address={address}
        currentHighestBidderPrice={currentHighestBidderPrice}
        loading={loading}
        bidData={bidData}
        walletAmount={walletAmount}
        tableName={tableName}
      />
    </>
  );
};
export default PlaceBidButton;
