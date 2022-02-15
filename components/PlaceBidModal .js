import { Modal } from 'antd';
const PlaceBidModal = ({ placeBidModalVisible, setPlaceBidModalVisible }) => {
  return (
    <Modal
      visible={placeBidModalVisible}
      onCancel={() => {
        setPlaceBidModalVisible(false);
      }}
      closable={false}
      footer={null}
    >
      <div>
        <p>Place a bid</p>
        <span>Bid must be at least XYZ</span>
        <p>Bid</p>
        <input placeholder='Enter bid'></input>
        <p>Your Balance</p>
        <p>0 ETH</p>
        <p>Total bid amount</p>
        <p>0 ETH</p>
        <button>PLACE BID</button>
        <button>CANCEL</button>
      </div>
    </Modal>
  );
};
export default PlaceBidModal;
