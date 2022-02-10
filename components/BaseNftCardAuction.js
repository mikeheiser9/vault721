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
      setBidState(bid);
    }
  }, [props.nftData, props.eventDetail]);

  return (
    <Link
      passHref
      href={`/nft/${props.contractAddress}/${props.tokenId}?event=${props.eventDetail.event_name}`}
    >
      <div className='events-feat-card-cont'>
        <div>
          <div className='events-feat-card-top-data'>
            <div className='events-ftl'>
              {bidState && (
                <span>{eventNftBidTitleByStage[bidState.stage]}</span>
              )}
            </div>
            <div className='events-ftr'>
              {bidState && <span>{bidState.value}</span>}|
              <span>
                {props.dollars
                  ? `${(props.dollars * bidState.value).toFixed()}$`
                  : '(Not For Sale)'}
                {/* {props.dollars === null ? '(Not For Sale)' : props.dollars} */}
              </span>
            </div>
          </div>
          <div className='events-feat-card'>
            {props.extension === 'video/mp4' ||
            props.extension === 'video/mov' ? (
              <div className='events-vid-cont'>
                <video src={props.url} type={'video/mp4'} autoPlay muted loop />
              </div>
            ) : (
              <div className='events-img-cont'>
                <img src={props.url} alt={props.alt} />
              </div>
            )}
            <div className='events-collection-info'>
              <h5>{props.collection}</h5>
            </div>
            <div className='events-collection-floor'>
              <h6>Collection Floor</h6>
              <h6>{props.floor}</h6>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
