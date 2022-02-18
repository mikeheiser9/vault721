import { Fragment, useEffect, useState } from 'react';
import { isObject } from 'lodash';
import { onValue, ref } from 'firebase/database';
import { db } from '../firebase';
import moment from 'moment';
import { checkIsWinningBidder } from '../src/utils/helper';

const AuctionBidFeed = ({
  nftDataObj,
  nftId,
  liveEthPriceInDollar,
  eventDetail,
  address,
  bidData,
  auctionNotStarted,
}) => {
  // const [bidData, setBidData] = useState(false);
  // const [auctionNotStarted, setAuctionNotStarted] = useState(false);
  // const currentUserWallet = localStorage.getItem('userWallet');
  // useEffect(() => {
  //   if (eventDetail && nftId) {
  //     setAuctionNotStarted(
  //       moment(eventDetail.event_auction_start).isAfter(
  //         moment(new Date()).format()
  //       )
  //     );
  //     nftId && fetchActiveBidsByNftIdFunc(nftId);
  //   }
  // }, [eventDetail, nftId]);

  // const fetchActiveBidsByNftIdFunc = async (nftId) => {
  //   try {
  //     const nftRef = ref(db, `nft-data/${nftId}/active_bids`);
  //     onValue(nftRef, (snapshot) => {
  //       const data = snapshot.val();
  //       data && setBidData(data);
  //     });
  //   } catch (err) {
  //     console.log(err.message);
  //   }
  // };

  return (
    <>
      <div className='row bidding-history-row'>
        <div className='col col-10 mx-auto'>
          <div className='bidding-history-main-wrapper'>
            <div className='bidding-history-title'>
              <h3>Bidding history</h3>
            </div>
            <div className='bidding-history-listing'>
              {auctionNotStarted ? (
                ''
              ) : bidData && isObject(bidData) ? (
                Object.values(bidData)
                  .reverse()
                  .map((value, index) => {
                    return (
                      <div
                        key={index}
                        className={`bidding-history-item ${
                          index === 0 && checkIsWinningBidder(nftDataObj, value)
                            ? 'active'
                            : ''
                        }`}
                      >
                        <div className='inner'>
                          <p className='desc-title'>{`${
                            index === 0 &&
                            checkIsWinningBidder(nftDataObj, value)
                              ? `Winning bid by`
                              : 'Bid placed by'
                          }  ${
                            address.toLowerCase() ===
                            value.bidder_wallet.toLowerCase()
                              ? 'YOU'
                              : value.bidder_wallet
                          }`}</p>
                          <p className='crypto-ex'>{value.bid_amount} ETH</p>
                          <p className='date'>
                            {moment(value.timestamp).format(
                              'MMMM Do, YYYY [at] h:mma'
                            )}
                          </p>
                          <p className='price'>
                            {liveEthPriceInDollar &&
                              `$${(
                                liveEthPriceInDollar * value.bid_amount
                              ).toFixed()}`}
                          </p>
                        </div>
                      </div>
                    );
                  })
              ) : (
                <span>No bids yet...</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuctionBidFeed;
