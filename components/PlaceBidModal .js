import { Modal } from 'antd';
const PlaceBidModal = ({ placeBidModalVisible, setPlaceBidModalVisible }) => {
  return (
    <Modal
      // title="Basic Modal"
      // visible={true}
      visible={placeBidModalVisible}
      onCancel={() => {
        setPlaceBidModalVisible(false);
      }}
      closable={false}
      footer={null}
      className="common-modal place-bid-modal"
    >
      <div>
        <div className="modal-title">
          <h2>Place a bid</h2>
          <span className="icon" onClick={() => setPlaceBidModalVisible(false)}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6.00008 7.41423L1.70718 11.7071L0.292969 10.2929L4.58586 6.00001L0.292969 1.70712L1.70718 0.292908L6.00008 4.5858L10.293 0.292908L11.7072 1.70712L7.41429 6.00001L11.7072 10.2929L10.293 11.7071L6.00008 7.41423Z" fill="#CCCCCC" />
            </svg>
          </span>
        </div>

        <div className="modal-content">
          <div className="note info-label">Bid must be at least [ XYZ ] ETH.</div>
          <div className="bid-value-wrap">
            <label className="info-label">Bid</label>
            <div className="input-wrap">
              <input type="text" placeholder='Enter bid' />
              <span>ETH</span>
              <small>Please try again</small>
            </div>
          </div>
          <div className="bid-grand-total">
            <ul>
              <li>
                <label className=" info-label">Your balance</label>
                <span className=' info-label'>0 ETH</span>
              </li>
              <li>
                <label className=" info-label">Total bid amount</label>
                <span className=' info-label'>0 ETH</span>
              </li>
            </ul>
          </div>
          <div className="btn-wrapper">
            <button className='c-btn c-btn-blue'>PLACE BID</button>
            <button onClick={() => setPlaceBidModalVisible(false)} className='c-btn c-btn-white c-btn-outline'>CANCEL</button>
          </div>
        </div>

        {/* <p>Bid</p>
        <input placeholder='Enter bid'></input>
        <p>Your Balance</p>
        <p>0 ETH</p>
        <p>Total bid amount</p>
        <p>0 ETH</p> */}

      </div>
    </Modal>
  );
};
export default PlaceBidModal;
