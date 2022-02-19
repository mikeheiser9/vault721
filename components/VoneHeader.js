import ButtonMetaMask from './ButtonMetaMask';
import Link from 'next/link';

export default function VoneHeader(props) {
  return (
    <>
      <header className='site-header'>
          <div className='head-cont-left'>
             <Link href='/'><img src={'../../images/721.png'} alt={'vault-logo'} /></Link>
          </div>
          <div className='head-cont-right'> 
            <ul className='site-header-menu'>
                <li>
                  <Link href='/' className='site-menu-link'>
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link href='/events/bored-apes-yacht-rock-revue' className='site-menu-link'>
                    <span>Auction</span>
                  </Link>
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
