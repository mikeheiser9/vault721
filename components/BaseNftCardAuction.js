import { useEffect, useState } from 'react/cjs/react.development';
import { bidTrackerFunc, eventNftBidTitleByStage } from '../src/utils/helper';
import Link from 'next/link';

export default function BaseSoldNftCardAuction(props) {
  const [bidState, setBidState] = useState(false);
  useEffect(() => {
    if (props.nftData && props.eventDetail) {
      const bid = bidTrackerFunc(
        props.eventDetail.event_auction_start,
        props.eventDetail.event_auction_end,
        props.nftData
      );
      if (bid.stage === 5) {
        if (!props.nftData.is_sold) {
          setBidState({ ...bid, stage: 8 });
        } else {
          setBidState({ ...bid, stage: 9 });
        }
      } else {
        setBidState(bid);
      }
    }
  }, [props.nftData, props.eventDetail]);
  console.log({ props });
  return (
    <>
      <Link
        passHref
        href={`/nft/${props.contractAddress}/${props.tokenId}?event=${props.eventDetail.event_name}`}
      >
        <div className='col col-3 auction-card-column'>
          <div className='auction-card'>
            <div className='card-header'>
              <div className='auction-card-title'>
                <span>{eventNftBidTitleByStage[bidState.stage]}</span>
                {/* <span>Starting Bid</span> */}
              </div>
              <div className='auction-card-price'>
                <p>
                  <span>{bidState.value} ETH</span>
                  {/* <span>
                    |{' '}
                    {props.dollars
                      ? `$${(props.dollars * bidState.value).toFixed()}`
                      : '(Not For Sale)'}
                  </span> */}
                </p>
              </div>
            </div>
            <div className='card-body'>
              <div className='auction-asset-wrapper'>
                {props.extension === 'video/mp4' ||
                props.extension === 'video/mov' ? (
                  <video
                    src={props.url}
                    type={'video/mp4'}
                    autoPlay
                    muted
                    loop
                  />
                ) : (
                  <img src={props.url} alt={props.alt} />
                )}
              </div>
              <div className='auction-asset-details'>
                <p title={props.collection}>{props.collection}</p>
              </div>
              <div className='auction-asset-colletion-wrap'>
                <p>Collection Floor </p>
                <p>{props.floor} ETH</p>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
}
