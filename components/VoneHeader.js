import ButtonMetaMask from './ButtonMetaMask';
import Link from 'next/link';

export default function VoneHeader(props) {
  return (
    <>
      <header className='site-header'>
          <div className='head-cont-left'>
             <a href='/'><img src={'../../images/721.png'} alt={'vault-logo'} /></a>
          </div>
          <div className='head-cont-right'> 
            <ul className='site-header-menu'>
                <li>
                  <a href='/' className='site-menu-link'>
                    <span>Home</span>
                  </a>
                </li>
                <li>
                  <a href='/events/bored-apes-yacht-rock-revue' className='site-menu-link'>
                    <span>Auction</span>
                  </a>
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
