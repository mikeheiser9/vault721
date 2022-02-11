import { useEffect, useState } from 'react';
import { checkAuctionStage } from '../src/utils/helper';
const PlaceBidButton = ({ eventAuctionStart, eventAuctionEnd }) => {
  const [disabled, setDisabled] = useState(true);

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
      <button disabled={disabled}>Place A BID</button>
    </>
  );
};
export default PlaceBidButton;
