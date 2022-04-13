import { Button, Modal } from 'antd';

const MetamaskNoticeModal = ({ noticeModalVisible, setNoticeModalVisible }) => {
  return (
    <Modal
      visible={noticeModalVisible}
      onCancel={() => {
        setNoticeModalVisible(false);
      }}
      closable={false}
      footer={null}
      className='network-error-modal common-modal'
    >
      <div>
        <h2></h2>
        <p></p>

        <div className='modal-title'>
          <h2>Web3 not supported!</h2>
          <span className='icon' onClick={() => setNoticeModalVisible(false)}>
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
          <p className='desc'>
            It looks like you are not using a web3 compatible browser. Would you
            like to open this site in your Metamask browser?
          </p>
        </div>
        <div className='metamask-btn-wrapper'>
          <Button className='modal-metamask-btn'>
            <a
              rel='noreferrer'
              target={'_blank'}
              href={`https://metamask.app.link/dapp/${process.env.NEXT_PUBLIC_APP_DOMAIN_NAME}`}
            >
              Connect MetaMask
            </a>
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default MetamaskNoticeModal;
