import {
  limitToLast,
  onValue,
  orderByChild,
  query,
  ref,
} from 'firebase/database';
import { isObject } from 'lodash';
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import {
  checkAuctionStage,
  fetchNftByTokenIdAndContractAddress,
} from '../src/utils/helper';

const NftBidTrack = ({
  nftDataObj,
  liveEthPriceInDollar,
  eventDetail,
  nftId,
}) => {
  const [bidState, setBidState] = useState(false);

  useEffect(() => {
    let auctionInterval;
    if (nftDataObj && nftId && eventDetail) {
      auctionInterval = setInterval(() => {
        const stage = checkAuctionStage(
          eventDetail.event_auction_start,
          eventDetail.event_auction_end
        );
        if (stage === 'AUCTION_ENDED') {
          clearInterval(auctionInterval);
          setBidStateAfterAuctionEnd(nftId, nftDataObj);
        }
      }, 1000);
      const stage = checkAuctionStage(
        eventDetail.event_auction_start,
        eventDetail.event_auction_end
      );
      if (stage === 'AUCTION_ON_GOING') {
        try {
          const nftRef1 = query(
            ref(db, `nft-data/${nftId}/active_bids`),
            orderByChild(`bid_amount`),
            limitToLast(1)
          );
          onValue(nftRef1, async (snapshot) => {
            let data = snapshot.val();
            let bidAmount = 0;
            if (isObject(data)) {
              bidAmount = Object.values(data)[0].bid_amount;
            }
            if (bidAmount < nftDataObj.reserve_price) {
              setBidState({
                value: bidAmount,
                stage: 'Current bid',
              });
              // setBidState({
              //   value: bidAmount,
              //   stage: 'Current bid -- Reserve price not met!',
              // });
            } else if (bidAmount) {
              setBidState({
                value: bidAmount,
                stage: 'Current bid ',
              });
              // setBidState({
              //   value: bidAmount,
              //   stage: 'Current bid -- Reserve price met!',
              // });
            } else {
              setBidState({
                value: nftDataObj.starting_bid,
                stage: 'Current bid',
              });
              // setBidState({
              //   value: nftDataObj.starting_bid,
              //   stage: 'Current bid -- Reserve price not met!',
              // });
            }
          });
        } catch (err) {
          console.log(err.message);
        }
      }
      // const bid = bidTrackerFunc(
      //   nftDataObj.auction_start,
      //   nftDataObj.auction_end,
      //   nftDataObj
      // );

      // if (bid.stage === 5) {
      //   getNftData(bid);
      // }
      // bid.stage = onlyNftBidTitleByStage[bid.stage];
      // setBidState(bid);
    }
    return () => {
      clearInterval(auctionInterval);
    };
  }, [nftDataObj, nftId, eventDetail]);

  const checkNftSoldOrNot = (nftId, bidAmount) => {
    const nftRef1 = ref(db, `nft-data/${nftId}/is_sold`);
    onValue(nftRef1, async (snapshot) => {
      let data = snapshot.val();
      if (data) {
        setBidState({
          value: bidAmount,
          stage: 'Sold',
        });
      }
    });
  };

  const setBidStateAfterAuctionEnd = (nftId, nftDataObj) => {
    try {
      const nftRef1 = query(
        ref(db, `nft-data/${nftId}/active_bids`),
        orderByChild(`bid_amount`),
        limitToLast(1)
      );
      onValue(
        nftRef1,
        async (snapshot) => {
          let data = snapshot.val();
          let bidAmount = 0;
          if (isObject(data)) {
            bidAmount = Object.values(data)[0].bid_amount;
          }
          if (bidAmount < nftDataObj.reserve_price) {
            setBidState({
              value: bidAmount,
              stage: 'Highest Bid',
            });
            // setBidState({
            //   value: bidAmount,
            //   stage: 'Highest Bid -- Reserve price not met!',
            // });
          } else if (bidAmount) {
            setBidState({
              value: bidAmount,
              stage: 'Highest Bid',
            });
            // setBidState({
            //   value: bidAmount,
            //   stage: 'Highest Bid -- Reserve price  met!',
            // });
            checkNftSoldOrNot(nftId, bidAmount);
          } else {
            setBidState({
              value: nftDataObj.starting_bid,
              stage: 'Starting Bid',
            });
          }
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      console.log(err.message);
    }
  };

  //check on chain nft is sold or not
  const getNftData = async (bid) => {
    try {
      const data = await fetchNftByTokenIdAndContractAddress(
        nftDataObj.contract_address,
        nftDataObj.token_id
      );
      if (data?.data) {
        if (bid.value !== data.data.owner.address) {
          setBidState({ ...bid, stage: 'Highest Bid' });
        }
      }
    } catch (err) {
      console.log(err?.message);
    }
  };
  return (
    <>
      {bidState && (
        <div className='auction-asset-main-price'>
          <label className='auction-asset-part-title'>{bidState.stage}</label>
          {bidState.value ? (
            <h2 className='asset-main-price'>{`${bidState.value} ETH`}</h2>
          ) : (
            ''
          )}

          {liveEthPriceInDollar && bidState?.value ? (
            <p>{`$${(liveEthPriceInDollar * bidState.value).toFixed(2)}`}</p>
          ) : (
            ''
          )}
        </div>
      )}
    </>
  );
};
export default NftBidTrack;
