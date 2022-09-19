import { useState, useRef, useEffect } from 'react';
import BaseModalComponent from './BaseModalComponent';

export default function ServiceModal(props) {

  const renderService = () => {
     switch (props.service) {
        case 1:
            return (
                <div>
                    <h1>web3</h1>
                </div>
            );
        case 2: 
        return (
            <div>
                <h1>mobile app</h1>
            </div>
        );
        case 3: 
        return (
            <div>
                <h1>full stack development</h1>
            </div>
        );
        case 4: 
        return (
            <div>
                <h1>UI/UX</h1>
            </div>
        );
     };

     switch (props.production) {
      case 1:
        return (
          <div>
            <h1>vault productions</h1>
          </div>
        );
      case 2:
        return (
          <div>
            <h1>past events</h1>
          </div>
        )
     }

    }
  return (
    <>
      <BaseModalComponent
        {...props}
        setOpenModal={props.setOpenServiceModal}
        openModal={props.openServiceModal}
        service={props.service}
        setService={props.setService}
        production={props.production}
        setProduction={props.setProduction}
      >
        {renderService()}
      </BaseModalComponent>
    </>
  );
};
