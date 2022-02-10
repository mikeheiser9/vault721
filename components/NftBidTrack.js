import { useState, useEffect } from 'react';
import {
  bidTrackerFunc,
  fetchNftByTokenIdAndContractAddress,
  onlyNftBidTitleByStage,
} from '../src/utils/helper';

const NftBidTrack = ({ nftDataObj, liveEthPriceInDollar }) => {
  const [bidState, setBidState] = useState(false);

  useEffect(() => {
    if (nftDataObj) {
      const bid = bidTrackerFunc(
        nftDataObj.auction_start,
        nftDataObj.auction_end,
        nftDataObj
      );

      if (bid.stage === 5) {
        getNftData(bid);
      }
      bid.stage = onlyNftBidTitleByStage[bid.stage];
      setBidState(bid);
    }
  }, [nftDataObj]);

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
        <>
          <span>{bidState.stage}</span>
          <h2>{bidState.value}</h2>
          <span>
            {liveEthPriceInDollar &&
              `${(liveEthPriceInDollar * bidState.value).toFixed()}$`}
          </span>
        </>
      )}
    </>
  );
};
export default NftBidTrack;
