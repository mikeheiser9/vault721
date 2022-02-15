import { useEffect, useState } from 'react';
import { checkAuctionStage } from '../src/utils/helper';
import PlaceBidModal from './PlaceBidModal ';
const PlaceBidButton = ({ eventAuctionStart, eventAuctionEnd }) => {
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

  return (
    <>
      <div className='btn-wrapper' disabled={disabled}>
        <button onClick={() => setPlaceBidModalVisible(true)}>
          PACE A BID
        </button>
      </div>
      <PlaceBidModal
        placeBidModalVisible={placeBidModalVisible}
        setPlaceBidModalVisible={setPlaceBidModalVisible}
      />
    </>
  );
};
export default PlaceBidButton;
