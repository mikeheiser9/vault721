import moment from 'moment';
const PlaceBidButton = ({ eventAuctionStart, eventAuctionEnd }) => {
  var currentTime = moment(moment(new Date()).format());
  const auctionOnGoing = currentTime.isBetween(
    eventAuctionStart,
    eventAuctionEnd
  );
  return (
    <>
      <button disabled={!auctionOnGoing}>Place A BID</button>
    </>
  );
};
export default PlaceBidButton;
