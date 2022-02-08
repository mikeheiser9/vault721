import { Fragment } from 'react';
import { isObject } from 'lodash';

const AuctionBidFeed = ({ activeBids }) => {
  return (
    <>
      <h4>Bidding history</h4>
      {isObject(activeBids) &&
        Object.values(activeBids).map((index) => {
          return (
            <Fragment key={index}>
              <div>
                <div>Bid placed by xxx</div>
                <div>1 ETH</div>
              </div>
              <div>
                <div>March 1st</div>
                <div>$200</div>
              </div>
            </Fragment>
          );
        })}
      {/* <span>No bids yet...</span> */}
    </>
  );
};

export default AuctionBidFeed;
