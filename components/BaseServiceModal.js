import { useRef, useState } from 'react';
import styles from '../styles/ModalService.module.css';
import { Modal } from 'antd';

export default function BaseServiceModal(props) {
  const handleToggleBaseModal = () => {
    props.setOpenModal(false);
    props.setService(null);
    props.setProduction(null);
  };

  return props.openModal ? (
    <Modal
      className={`${styles.modalContainer} modalContainer`}
      visible={props.openModal}
      onCancel={() => {
        props.setOpenModal(false);
        props.setService(null);
        props.setProduction(null);
      }}
      closable={false}
      footer={false}
      header={false}
    >
      <div className={styles.modalBodyContainer}>
          <div className={styles.modalButtonBar}>
            <div style={{
                display: "flex",
                justifyContent: "center",
                flexDirection: "column",
                alignItems: "center",
                width: "100%",
                height: "100%",
                marginTop: "80px"
              }}>
            </div>
          <div style={{width: "80px"}}></div>
          <button onClick={handleToggleBaseModal} type='button' className={styles.modalExitBtn}>
              {`X`}
            </button>
          </div>
          <div className={styles.modalBodyContainerInner}>
              {props.children}
          </div>
      </div>
    </Modal>
  ) : null;
}
