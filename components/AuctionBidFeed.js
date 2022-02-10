import { Fragment, useEffect, useState } from 'react';
import { isObject } from 'lodash';
import { onValue, ref } from 'firebase/database';
import { db } from '../firebase';
import moment from 'moment';
import { checkIsWinningBidder } from '../src/utils/helper';

const AuctionBidFeed = ({ nftDataObj, nftId, liveEthPriceInDollar }) => {
  const [bidData, setBidData] = useState(false);
  const [auctionNotStarted, setAuctionNotStarted] = useState(false);
  const currentUserWallet = localStorage.getItem('userWallet');
  useEffect(() => {
    if (nftDataObj && nftId) {
      setAuctionNotStarted(
        moment(nftDataObj.auction_start).isAfter(moment(new Date()).format())
      );
      nftId && fetchActiveBidsByNftIdFunc(nftId);
    }
  }, [nftDataObj, nftId]);

  const fetchActiveBidsByNftIdFunc = async (nftId) => {
    try {
      const nftRef = ref(db, `nft-data/${nftId}/active_bids`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        data && setBidData(data);
      });
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <>
      <h4>Bidding history</h4>
      {auctionNotStarted ? (
        ''
      ) : bidData && isObject(bidData) ? (
        Object.values(bidData)
          .reverse()
          .map((value, index) => {
            return (
              <Fragment key={index}>
                <div
                  className={`${
                    index === 0 && checkIsWinningBidder(nftDataObj, value)
                      ? 'border'
                      : ''
                  }`}
                >
                  <div>{`${
                    index === 0 && checkIsWinningBidder(nftDataObj, value)
                      ? `Winning bid by`
                      : 'Bid placed by'
                  }  ${
                    currentUserWallet === value.bidder_wallet
                      ? 'You'
                      : value.bidder_wallet
                  }`}</div>
                  <div>{value.bid_amount} ETH</div>
                </div>
                <div>
                  <div>
                    {moment(value.timestamp).format('MMMM Do, YYYY [at] h:mma')}
                  </div>
                  <div>
                    {liveEthPriceInDollar &&
                      `${(liveEthPriceInDollar * value.bid_amount).toFixed()}$`}
                  </div>
                </div>
              </Fragment>
            );
          })
      ) : (
        <span>No bids yet...</span>
      )}
    </>
  );
};

export default AuctionBidFeed;
