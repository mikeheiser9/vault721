import ButtonMetaMask from './ButtonMetaMask';
import Link from 'next/link';

export default function VoneHeader(props) {
  return (
    <>
      <header className='site-header'>
          <div className='head-cont-left'>
             <Link href='/'><img src={'../../images/vault721-logo.png'} alt={'vault721-logo'} /></Link>
          </div>
          <div className='head-cont-right'> 
            <ul className='site-header-menu'>
                <li>
                  <Link href='/'>
                    <a className='site-menu-link'><span>Home</span></a>
                  </Link>
                </li>
                <li>
                  <Link href='/events/bored-apes-yacht-rock-revue'>
                    <a className='site-menu-link'><span>Auction</span></a>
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
