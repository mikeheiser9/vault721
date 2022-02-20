import ButtonMetaMask from './ButtonMetaMask';
import Link from 'next/link';
import { openNotificationWithIcon } from '../src/utils/helper';

export default function VoneHeader(props) {
  const test = () => {
    openNotificationWithIcon('success', 'Event updated successfully!');
  }
  return (
    <>
      <header className='site-header'>
          <div className='head-cont-left'>
             <Link href='/'><img src={'../../images/721.png'} alt={'vault-logo'} /></Link>
          </div>
          <div className='head-cont-right'> 
            <ul className='site-header-menu'>
                <li onClick={test}>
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
