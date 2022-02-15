import { Modal } from 'antd';
import {
  limitToLast,
  onValue,
  orderByChild,
  query,
  ref,
} from 'firebase/database';
import { isObject } from 'lodash';
import { useEffect, useState } from 'react';
import { db } from '../firebase';
import { placeBidByNftId } from '../src/services/nft';
import { openNotificationWithIcon } from '../src/utils/helper';
const PlaceBidModal = ({
  placeBidModalVisible,
  setPlaceBidModalVisible,
  nftDataObj,
  nftId,
}) => {
  const [currentHighestBidderPrice, setCurrentHighestBidderPrice] = useState(
    nftDataObj.starting_bid
  );
  const [loading, setLoading] = useState(false);
  const [bidValue, setBidValue] = useState();
  const [errorMessage, setErrorMessage] = useState('');
  const [bidButtonEnable, setBidButtonEnable] = useState(true);
  const ownerWalletETH = localStorage.getItem('walletAmount');
  const ownerWalletAddress = localStorage.getItem('userWallet');
  useEffect(() => {
    nftId && fetchingHighestBidder(nftId);
  }, [nftId]);
  const fetchingHighestBidder = (nftId) => {
    setLoading(true);
    try {
      const nftRef = query(
        ref(db, `nft-data/${nftId}/active_bids`),
        orderByChild(`bid_amount`),
        limitToLast(1)
      );
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        setLoading(false);
        data &&
          isObject(data) &&
          Object.values(data)[0]?.bid_amount &&
          setCurrentHighestBidderPrice(Object.values(data)[0]?.bid_amount);
      });
    } catch (err) {
      console.log('error', err.message);
    }
  };
  const placeBid = async () => {
    const result = validation(bidValue, true);
    if (result) {
      try {
        const response = await placeBidByNftId(
          nftId,
          parseFloat(bidValue),
          ownerWalletAddress
        );
        if (response) {
          openNotificationWithIcon('success', 'Your bid successfully created!');
          setBidValue();
          setPlaceBidModalVisible(false);
        } else {
          openNotificationWithIcon('error', 'Your bid has been failed!');
        }
      } catch (err) {
        console.log('error', err.message);
        openNotificationWithIcon('error', err?.message);
      }
    }
  };

  const validation = (e, toggle) => {
    let bid;
    if (toggle) {
      bid = e;
    } else {
      bid = e.target.value;
    }
    if (isNaN(bid)) {
      setBidValue();
      setErrorMessage('Enter valid ETH');
      setBidButtonEnable(true);
    } else if (!(parseFloat(ownerWalletETH) >= parseFloat(bid))) {
      setErrorMessage('Not enough ETH to make offer');
      setBidValue();
      setBidButtonEnable(true);
    } else if (!(bid > currentHighestBidderPrice)) {
      setErrorMessage(
        `Offer must be at least the minimum price per unit of ${currentHighestBidderPrice} WETH`
      );
      setBidValue();
      setBidButtonEnable(true);
    } else {
      setBidValue(bid);
      setErrorMessage('');
      setBidButtonEnable(false);
      return true;
    }
  };

  return (
    <>
      {!loading && (
        <Modal
          visible={placeBidModalVisible}
          onCancel={() => {
            setPlaceBidModalVisible(false);
          }}
          closable={false}
          footer={null}
          className='common-modal place-bid-modal'
        >
          <div>
            <div className='modal-title'>
              <h2>Place a bid</h2>
              <span
                className='icon'
                onClick={() => setPlaceBidModalVisible(false)}
              >
                <svg
                  width='12'
                  height='12'
                  viewBox='0 0 12 12'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'
                >
                  {/* <path fill-rule="evenodd" clip-rule="evenodd" d="M6.00008 7.41423L1.70718 11.7071L0.292969 10.2929L4.58586 6.00001L0.292969 1.70712L1.70718 0.292908L6.00008 4.5858L10.293 0.292908L11.7072 1.70712L7.41429 6.00001L11.7072 10.2929L10.293 11.7071L6.00008 7.41423Z" fill="#CCCCCC" /> */}
                  <path
                    fillRule='evenodd'
                    clipRule='evenodd'
                    d='M6.00008 7.41423L1.70718 11.7071L0.292969 10.2929L4.58586 6.00001L0.292969 1.70712L1.70718 0.292908L6.00008 4.5858L10.293 0.292908L11.7072 1.70712L7.41429 6.00001L11.7072 10.2929L10.293 11.7071L6.00008 7.41423Z'
                    fill='#CCCCCC'
                  />
                </svg>
              </span>
            </div>

            <div className='modal-content'>
              <div className='note info-label'>
                {`Bid must be at least ${currentHighestBidderPrice} ETH.`}
              </div>
              <div className='bid-value-wrap'>
                <label className='info-label'>Bid</label>
                <div className='input-wrap'>
                  <input
                    type='text'
                    placeholder='Enter bid'
                    onKeyUp={(e) => validation(e)}
                  />
                  <span>ETH</span>
                  <small>{errorMessage}</small>
                </div>
              </div>
              <div className='bid-grand-total'>
                <ul>
                  <li>
                    <label className=' info-label'>Your balance</label>
                    <span className=' info-label'>
                      {ownerWalletETH && parseFloat(ownerWalletETH).toFixed(4)}{' '}
                      ETH
                    </span>
                  </li>
                  <li>
                    <label className=' info-label'>Total bid amount</label>
                    <span className=' info-label'>
                      {currentHighestBidderPrice
                        ? currentHighestBidderPrice
                        : nftDataObj.starting_bid}{' '}
                      ETH
                    </span>
                  </li>
                </ul>
              </div>
              <div className='btn-wrapper'>
                <button
                  className='c-btn c-btn-blue'
                  onClick={() => placeBid()}
                  disabled={bidButtonEnable}
                >
                  PLACE BID
                </button>
                <button
                  onClick={() => setPlaceBidModalVisible(false)}
                  className='c-btn c-btn-white c-btn-outline'
                >
                  CANCEL
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};
export default PlaceBidModal;
