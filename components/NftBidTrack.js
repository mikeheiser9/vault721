import { isObject } from 'lodash';
import moment from 'moment';
import { useState } from 'react';
import { useEffect } from 'react/cjs/react.development';
import { fetchNFTByTokenID } from '../src/services/nft';

const NftBidTrack = ({ nftDataObj }) => {
  const [nftBid, setNftBid] = useState(false);

  useEffect(() => {
    if (nftDataObj) {
      const eventEndTime = nftDataObj.auction_end;
      const eventStartTime = nftDataObj.auction_start;
      var currentTime = moment(moment(new Date()).format());
      const auctionOnGoing = currentTime.isBetween(
        eventStartTime,
        eventEndTime
      );
      if (auctionOnGoing) {
        findMaxBid();
      } else if (moment(eventEndTime).isBefore(moment(new Date()).format())) {
        findMaxBid();
      } else if (moment(eventStartTime).isAfter(moment(new Date()).format())) {
        setNftBid({ title: 'Starting Bid', value: nftDataObj.starting_bid });
      }
    }
  }, [nftDataObj]);

  const findMaxBid = (auctionEnded) => {
    let max;
    if (isObject(nftDataObj)) {
      if (nftDataObj?.active_bids) {
        max = Object.values(nftDataObj.active_bids).reduce((prev, current) =>
          prev.bid_amount > current.bid_amount ? prev : current
        );
      }
    }
    if (auctionEnded) {
      if (max && max < nftDataObj.reserve_price) {
        setNftBid({
          value: nftDataObj.starting_bid,
          title: 'Reserve price not met!',
        });
      } else {
        if (max) {
          setNftBid({
            title: 'sold',
            value: max.bid_amount,
          });
        } else {
          setNftBid({
            title: 'Reserve price not met!',
            value: nftDataObj.starting_bid,
          });
        }
      }
    } else {
      if (max && max < nftDataObj.reserve_price) {
        setNftBid({
          value: nftDataObj.starting_bid,
          title: 'Reserve price not met!',
        });
      } else {
        if (max) {
          setNftBid({
            title: 'Reserve price met!',
            value: max.bid_amount,
          });
        } else {
          setNftBid({
            title: 'Reserve price not met!',
            value: nftDataObj.starting_bid,
          });
        }
      }
    }
  };

  return (
    <>
      <span>{nftBid.title}</span>
      <div>{nftBid.value}</div>
    </>
  );
};
export default NftBidTrack;
