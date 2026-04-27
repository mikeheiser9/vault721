import { Modal } from 'antd';
import { useState } from 'react';
import { placeBidByIdAPI } from '../src/services/backendServices';
import { openNotificationWithIcon } from '../src/utils/helper';

const PlaceBidModal = ({
  placeBidModalVisible,
  setPlaceBidModalVisible,
  nftDataObj,
  nftId,
  address,
  currentHighestBidderPrice,
  loading,
  bidData,
  walletAmount,
  tableName,
}) => {
  const [bidValue, setBidValue] = useState();
  const [errorMessage, setErrorMessage] = useState('');
  const [errorEmailMessage, setErrorEmailMessage] = useState('');
  const [email, setEmail] = useState('');
  const [bidButtonEnable, setBidButtonEnable] = useState(true);
  const ownerWalletAddress = address;
  const placeBid = async () => {
    const result = validation(bidValue, true);
    if (result) {
      try {
        const response = await placeBidByIdAPI(
          nftId,
          parseFloat(bidValue),
          ownerWalletAddress,
          tableName,
          email
        );
        if (response.data.response_type === 'success') {
          openNotificationWithIcon('success', 'Your bid successfully created!');
          setBidValue();
          if (document.getElementById('bid_amount').value) {
            document.getElementById('bid_amount').value = '';
          }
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
    // return;
    if (!bid) {
      setBidValue();
      setErrorMessage('');
      setBidButtonEnable(true);
    } else if (isNaN(bid)) {
      setBidValue();
      setErrorMessage('Enter valid ETH');
      setBidButtonEnable(true);
    } else if (!(parseFloat(walletAmount) >= parseFloat(bid))) {
      setErrorMessage('Not enough ETH to make offer');
      setBidValue();
      setBidButtonEnable(true);
    } else if (parseFloat(bid) != parseFloat(bid).toFixed(1)) {
      setErrorMessage(`Bid only one decimal point`);
      setBidValue();
      setBidButtonEnable(true);
    } else {
      if (
        !bidData &&
        currentHighestBidderPrice === nftDataObj.starting_bid &&
        parseFloat(bid).toFixed(1) < nftDataObj.starting_bid
      ) {
        setErrorMessage(`Bid not less than starting bid`);
        setBidValue();
        setBidButtonEnable(true);
      } else if (bidData && !(bid > currentHighestBidderPrice)) {
        setErrorMessage('Offer must be higher than the current highest bid');
        setBidValue();
        setBidButtonEnable(true);
      } else {
        if (errorEmailMessage) {
          setBidButtonEnable(true);
          return;
        }
        setBidValue(bid);
        setErrorMessage('');
        setBidButtonEnable(false);
        return true;
      }
    }
  };

  const emailValidation = (e) => {
    const email = e.target.value;
    if (email) {
      if (/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
        setErrorEmailMessage('');
        if (errorMessage) return;
        bidValue && setBidButtonEnable(false);
      } else {
        setErrorEmailMessage('Please enter valid email');
        setBidButtonEnable(true);
      }
    } else {
      setErrorEmailMessage('');
      if (errorMessage) return;
      bidValue && setBidButtonEnable(false);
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
                    id='bid_amount'
                  />
                  <span>ETH</span>
                  <small>{errorMessage}</small>
                </div>
              </div>
              <div className='bid-value-wrap'>
                <label className='info-label'>Enter Email(optional)</label>
                <div className='input-wrap'>
                  <input
                    type='email'
                    placeholder='Enter email to get updates on your bid'
                    id='email'
                    onKeyUp={(e) => emailValidation(e)}
                    onChange={(e) => {
                      setEmail(e.target.value);
                    }}
                  />
                  <small>{errorEmailMessage}</small>
                </div>
              </div>
              <div className='bid-grand-total'>
                <ul>
                  <li>
                    <label className=' info-label'>Your balance</label>
                    <span className=' info-label'>
                      {walletAmount && parseFloat(walletAmount).toFixed(4)} ETH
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
                  className={`c-btn c-btn-blue ${
                    bidButtonEnable && 'disable-place-bid'
                  }`}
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
