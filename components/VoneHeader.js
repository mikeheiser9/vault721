import { useState, useEffect } from 'react'
import ButtonMetaMask from './ButtonMetaMask'

export default function VoneHeader(props) {
    return (
        <div className='vOne-head'>
            <div className={'vOne-head-cont'}>
                <div className='vOne-head-menu-item'>
                    <a href={'#'}><span>Home</span></a>
                </div>
                {/* <div className='vOne-head-menu-item'>
                    <a href={'#'}><span>About</span></a>
                </div> */}
                {/* <div className='vOne-head-menu-item'>
                    <a href={'#'}><span>Events</span></a>
                </div> */}
                {/* <div className='vOne-head-menu-item'>
                    <a href={'#'}><span>How it works</span></a>
                </div> */}
                <div className='vOne-head-menu-item'>
                    <a href={'#'}><span>Live Auction</span></a>
                </div>
                <div className='vOne-head-menu-item'>
                    <ButtonMetaMask {...props} />
                </div>
            </div>
        </div>
    )
}