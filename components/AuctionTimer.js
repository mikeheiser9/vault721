// import moment from 'moment';
// import { useEffect, useState } from 'react';
// const AuctionTimer = ({
//   eventAuctionStart,
//   eventAuctionEnd,
//   page,
//   eventDetail,
//   liveAuctionStage,
// }) => {
//   const [countDownState, setCountDownState] = useState(false);
//   const [auctionStage, setAuctionStage] = useState(false);
//   useEffect(() => {
//     if (eventAuctionStart && eventAuctionEnd) {
//       const eventStartTime = eventAuctionStart;
//       const eventEndTime = eventAuctionEnd;
//       let currentTime = moment(moment(new Date()).format());
//       const auctionOnGoing = currentTime.isBetween(
//         eventStartTime,
//         eventEndTime
//       );
//       if (auctionOnGoing) {
//         setAuctionStage('Time Remaining in Auction');
//         const eventTime = new Date(eventEndTime).getTime();
//         const currentTime = new Date(moment(new Date()).format()).getTime();
//         const diffTime = eventTime - currentTime;
//         const duration = moment.duration(diffTime, 'milliseconds');
//         const interval = 1000;
//         setInterval(function () {
//           duration = moment.duration(duration - interval, 'milliseconds');
//           setCountDownState({
//             days: duration.days(),
//             hours: duration.hours(),
//             minutes: duration.minutes(),
//             seconds: duration.seconds(),
//           });
//         }, 1000);
//       } else if (moment(eventEndTime).isBefore(moment(new Date()).format())) {
//         setAuctionStage('This Auction has ended');
//       } else if (moment(eventStartTime).isAfter(moment(new Date()).format())) {
//         setAuctionStage('Auction Starts in');
//         const eventTime = new Date(eventStartTime).getTime();
//         const currentTime = new Date(moment(new Date()).format()).getTime();
//         const diffTime = eventTime - currentTime;
//         const duration = moment.duration(diffTime, 'milliseconds');
//         const interval = 1000;
//         setInterval(function () {
//           duration = moment.duration(duration - interval, 'milliseconds');
//           setCountDownState({
//             days: duration.days(),
//             hours: duration.hours(),
//             minutes: duration.minutes(),
//             seconds: duration.seconds(),
//           });
//         }, 1000);
//       }
//     }
//   }, [eventAuctionEnd, eventAuctionStart, eventDetail, liveAuctionStage]);
//   return (
//     <>
//       {countDownState &&
//         (page === 'event' ? (
//           <div className='col col-12'>
//             {countDownState && (
//               <div className='auction-status-wrapper'>
//                 <h4 className='auction-status-title'>{auctionStage}</h4>
//                 <p className='auction-status-time'>{`${
//                   countDownState?.days && countDownState?.days != 0
//                     ? countDownState?.days + ' Days'
//                     : ''
//                 } ${countDownState.hours} hr ${countDownState.minutes} min ${
//                   countDownState.seconds
//                 } seconds`}</p>
//               </div>
//             )}
//           </div>
//         ) : (
//           <div
//             className='auction-asset-time-counter'
//             key={`${eventAuctionStart}_${eventAuctionEnd}`}
//           >
//             <label className='auction-asset-part-title'>{auctionStage}</label>
//             <h2 className='asset-main-time-count'>
//               {countDownState?.days && countDownState?.days != 0 ? (
//                 <label htmlFor=''>
//                   <span>{`${countDownState.days}`}</span>
//                   <span>Days</span>
//                 </label>
//               ) : (
//                 <></>
//               )}
//               <label htmlFor=''>
//                 <span>{`${countDownState.hours}`}</span>
//                 <span>Hours</span>
//               </label>
//               <label htmlFor=''>
//                 <span>{`${countDownState.minutes}`}</span>
//                 <span>Minutes</span>
//               </label>
//               <label htmlFor=''>
//                 <span>{`${countDownState.seconds}`}</span>
//                 <span>Second</span>
//               </label>
//             </h2>
//           </div>
//         ))}
//     </>
//   );
// };
// export default AuctionTimer;
