import { notification } from 'antd';
import axios from 'axios';
import { isObject } from 'lodash';
import moment from 'moment';
//Helper functions

notification.config({
  top: 65,
});

export const openNotificationWithIcon = (type, message) => {
  notification[type]({
    message: message,
  });
};

export const checkAuctionStage = (startTime, endTime) => {
  const eventStartTime = startTime;
  const eventEndTime = endTime;
  let currentTime = moment(moment(new Date()).format());
  const auctionOnGoing = currentTime.isBetween(eventStartTime, eventEndTime);
  if (auctionOnGoing) {
    return 'AUCTION_ON_GOING';
  } else if (moment(eventEndTime).isBefore(moment(new Date()).format())) {
    return 'AUCTION_ENDED';
  } else if (moment(eventStartTime).isAfter(moment(new Date()).format())) {
    return 'AUCTION_NOT_STARTED';
  }
};

export const checkIsWinningBidder = (nftDataObj, value) => {
  if (
    checkAuctionStage(nftDataObj.auction_start, nftDataObj.auction_end) ===
      'AUCTION_ENDED' &&
    value.bid_amount >= nftDataObj.reserve_price
  ) {
    return true;
  } else {
    return false;
  }
};

export const findHighestBidder = (active_bids) => {
  const highestBid = Object.values(active_bids).reduce((prev, current) =>
    prev.bid_amount > current.bid_amount ? prev : current
  );
  return highestBid;
};

export const bidTrackerFunc = (startTime, endTime, nftDataObj) => {
  const eventStartTime = startTime;
  const eventEndTime = endTime;
  const auctionStage = checkAuctionStage(eventStartTime, eventEndTime);
  // const highestBidder = false;
  if (isObject(nftDataObj?.active_bids)) {
    highestBidder = findHighestBidder(nftDataObj?.active_bids);
  }
  if (auctionStage === 'AUCTION_ON_GOING') {
    if (highestBidder && highestBidder?.bid_amount < nftDataObj.reserve_price) {
      return {
        value: highestBidder.bid_amount,
        stage: 1,
      };
    } else if (highestBidder) {
      return { value: highestBidder.bid_amount, stage: 2 };
    } else {
      return { value: nftDataObj.starting_bid, stage: 3 };
    }
  } else if (auctionStage === 'AUCTION_ENDED') {
    if (highestBidder && highestBidder?.bid_amount < nftDataObj.reserve_price) {
      return {
        value: highestBidder.bid_amount,
        stage: 4,
      };
    } else if (highestBidder) {
      return { value: highestBidder.bid_amount, stage: 5 };
    } else {
      return {
        // --------------
        value: nftDataObj.starting_bid ?? nftDataObj.bundle_reserve_price,
        //---------------
        stage: 6,
      };
    }
  } else {
    return { value: nftDataObj.starting_bid, stage: 7 };
  }
};

export const eventNftBidTitleByStage = {
  1: 'Minimum Bid',
  2: 'Highest Bid',
  3: 'Minimum Bid',
  4: 'Highest Bid',
  5: 'Winning Bid',
  6: 'Minimum Bid',
  7: 'Starting Bid',
  8: 'Highest Bid',
  9: 'Sold!',
};
// export const eventNftBidTitleByStage = {
//   1: 'Minimum Bid',
//   2: 'Highest Bid',
//   3: 'Minimum Bid',
//   4: 'Reserve price not met!',
//   5: 'Winning Bid',
//   6: 'Reserve price not met!',
//   7: 'Starting Bid',
// };

export const onlyNftBidTitleByStage = {
  1: 'Current bid',
  2: 'Current bid',
  3: 'Current bid',
  4: 'Highest Bid',
  5: 'sold',
  6: 'Starting Bid',
  7: 'Starting Bid',
  8: 'Highest Bid',
};
// export const onlyNftBidTitleByStage = {
//   1: 'Current bid -- Reserve price not met!',
//   2: 'Current bid -- Reserve price met!',
//   3: 'Current bid -- Reserve price not met!',
//   4: 'Highest Bid -- Reserve price not met!',
//   5: 'sold',
//   6: 'Reserve price not met!',
//   7: 'Starting Bid',
//   8: 'Highest Bid -- Reserve price met!',
// };

export const fetchNftByTokenIdAndContractAddress = async (
  contractAddress,
  tokenId
) => {
  try {
    let data;
    let headers = {};
    if (process.env.NEXT_PUBLIC_OPENSEA_X_API_KEY) {
      headers = {
        'X-API-KEY': process.env.NEXT_PUBLIC_OPENSEA_X_API_KEY,
      };
    }
    // live
    data = await axios.get(
      `${process.env.NEXT_PUBLIC_OPENSEA_URL}/asset/${contractAddress}/${tokenId}/`,
      { headers }
    );

    return data;
  } catch (err) {
    return false;
  }
};

export const getEthToDollarPrice = async () => {
  try {
    const data = await axios.get(
      'https://min-api.cryptocompare.com/data/price?fsym=ETH&tsyms=USD'
    );
    return data;
  } catch (err) {
    console.log('error', err.message);
    return false;
  }
};
