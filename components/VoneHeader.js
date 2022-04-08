import ButtonMetaMask from './ButtonMetaMask';
import Link from 'next/link';
import { useState } from 'react';

export default function VoneHeader(props) {
  const [showEventsDropdown, setShowEventsDropdown] = useState(false);

  return (
    <>
      <header className='site-header'>
        <div className='head-cont-left'>
          <Link href='/'>
            <img src={'../../images/vault721-logo.png'} alt={'vault721-logo'} />
          </Link>
        </div>
        <div className='head-cont-right'>
          <ul className='site-header-menu'>
            <li>
              <Link href='/'>
                <a className='site-menu-link'>
                  <span>Home</span>
                </a>
              </Link>
            </li>
            <li>
              <Link href='/services'>
                <a className='site-menu-link'>
                  <span>Services</span>
                </a>
              </Link>
            </li>
            <li>
              <div
                className='dropdown-link-cont'
                onClick={() => setShowEventsDropdown(!showEventsDropdown)}
              >
                <a className='site-menu-link'>
                  <span>Events</span>
                  <img src={'../../images/down-arrow.png'} alt={'down-arrow'} />
                </a>
                <div
                  className={'events-dropdown'}
                  style={{
                    display: `${showEventsDropdown ? 'block' : 'none'}`,
                  }}
                >
                  <ul>
                    <li>
                      <Link href={'/events/off-the-chain-miami'}>
                        NFT Miami x Bitcoin Week
                      </Link>
                    </li>
                    <li>
                      <Link href={'/coachella-vault721'}>Coachella</Link>
                    </li>
                    <li>
                      <Link href={'/past-events'}>Past Events</Link>
                    </li>
                    <li>
                      <Link href={'/how-the-auction-works'}>How it Works</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </li>
            <li>
              <ButtonMetaMask {...props} />
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}

