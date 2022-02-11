import moment from 'moment';
import { useEffect, useState } from 'react';
const AuctionTimer = ({ eventAuctionStart, eventAuctionEnd }) => {
  const [countDownState, setCountDownState] = useState(false);
  const [auctionStage, setAuctionStage] = useState(false);

  useEffect(() => {
    if (eventAuctionStart && eventAuctionEnd) {
      const eventStartTime = eventAuctionStart;
      const eventEndTime = eventAuctionEnd;
      var currentTime = moment(moment(new Date()).format());
      const auctionOnGoing = currentTime.isBetween(
        eventStartTime,
        eventEndTime
      );
      if (auctionOnGoing) {
        setAuctionStage('Time Remaining in Auction');
        const eventTime = new Date(eventEndTime).getTime();
        const currentTime = new Date(moment(new Date()).format()).getTime();
        const diffTime = eventTime - currentTime;
        const duration = moment.duration(diffTime, 'milliseconds');
        const interval = 1000;
        setInterval(function () {
          duration = moment.duration(duration - interval, 'milliseconds');
          setCountDownState({
            days: duration.days(),
            hours: duration.hours(),
            minutes: duration.minutes(),
            seconds: duration.seconds(),
          });
        }, 1000);
      } else if (moment(eventEndTime).isBefore(moment(new Date()).format())) {
        setAuctionStage('This Auction has ended');
      } else if (moment(eventStartTime).isAfter(moment(new Date()).format())) {
        setAuctionStage('Auction Starts in');
        const eventTime = new Date(eventStartTime).getTime();
        const currentTime = new Date(moment(new Date()).format()).getTime();
        const diffTime = eventTime - currentTime;
        const duration = moment.duration(diffTime, 'milliseconds');
        const interval = 1000;
        setInterval(function () {
          duration = moment.duration(duration - interval, 'milliseconds');
          setCountDownState({
            days: duration.days(),
            hours: duration.hours(),
            minutes: duration.minutes(),
            seconds: duration.seconds(),
          });
        }, 1000);
      }
    }
  }, [eventAuctionEnd, eventAuctionStart]);

  return (
    <div className='auction_status'>
      <h1>{auctionStage}</h1>
      {countDownState && (
        <h1>{`${countDownState?.days && countDownState?.days != 0
          ? countDownState?.days + ' Days'
          : ''
          } ${countDownState.hours} hr ${countDownState.minutes} min ${countDownState.seconds
          } seconds`}</h1>
      )}
    </div>
  );
};
export default AuctionTimer;
