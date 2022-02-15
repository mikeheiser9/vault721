import { useEffect, useState } from 'react';
import {
  checkAuctionStage,
  openNotificationWithIcon,
} from '../src/utils/helper';
import { isConnectedMetamask } from '../src/utils/helper/isConnectedMetamask';
import PlaceBidModal from './PlaceBidModal ';
const PlaceBidButton = ({
  eventAuctionStart,
  eventAuctionEnd,
  nftDataObj,
  nftId,
}) => {
  const [disabled, setDisabled] = useState(true);
  const [placeBidModalVisible, setPlaceBidModalVisible] = useState(false);

  useEffect(() => {
    if (eventAuctionEnd && eventAuctionStart) {
      const stage = checkAuctionStage(eventAuctionStart, eventAuctionEnd);
      if (stage === 'AUCTION_ON_GOING') {
        setDisabled(false);
      }
    }
  }, [eventAuctionStart, eventAuctionEnd]);

  const openBidModalVisible = () => {
    const isConnected = isConnectedMetamask();
    if (isConnected) {
      setPlaceBidModalVisible(true);
    } else {
      openNotificationWithIcon('error', 'Please connect your metamask!');
    }
  };

  return (
    <>
      <div className='btn-wrapper' disabled={disabled}>
        <button onClick={() => openBidModalVisible()}>PACE A BID</button>
      </div>
      <PlaceBidModal
        placeBidModalVisible={placeBidModalVisible}
        setPlaceBidModalVisible={setPlaceBidModalVisible}
        nftDataObj={nftDataObj}
        nftId={nftId}
      />
    </>
  );
};
export default PlaceBidButton;
