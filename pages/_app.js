import '../styles/globals.css';
import 'react-quill/dist/quill.snow.css';
import '../styles/lp.css';
import '../styles/vOneHomePage.css';
import '../styles/vOneEvents.css';
import '../styles/services.css';
import '../styles/infoSlider.css';
import '../styles/coachella.css';
import '../styles/htapw.css';
import '../styles/vTwoHero.css';
import '../styles/vTwoProuctions.css';
import '../styles/service-modal.css';
import '../styles/vTwoContact.css';
import Script from 'next/script';
import Head from 'next/head';
import { useState, useEffect } from 'react';
import RouteGuard from '../src/utils/routeGuard';
import { isConnectedMetamask } from '../src/utils/helper/isConnectedMetamask';

const siteUrl =
  (typeof process !== 'undefined' &&
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '')) ||
  'https://www.vault721.io';

function MyApp({ Component, pageProps }) {
  const [walletStatus, setWalletStatus] = useState('Connect Wallet');
  const [hasProvider, setHasProvider] = useState(false);
  const [chainId, setChainId] = useState(() =>
    parseInt(process.env.NEXT_PUBLIC_ETH_NETWORK_CODE || '11155111', 10)
  );
  const [address, setAddress] = useState('');
  const [walletAmount, setWalletAmount] = useState('');

  //------------
  const [adminWallet, setAdminWallet] = useState({ address: '', amount: '' });
  //------------

  useEffect(() => {
    checkMetamaskIsConnected();
  }, []);

  const checkMetamaskIsConnected = async () => {
    try {
      const result = await isConnectedMetamask();
      if (result.msg === 'Connected') {
        const wallet = result.account;
        const useWalletAmount = result.balance;
        if (wallet && useWalletAmount) {
          setAddress(wallet);
          setWalletStatus('Connected');
          setWalletAmount(useWalletAmount);
        }
      }
    } catch (err) {
      console.log('error', err.message);
    }
  };

  const featuredDummyData = [
    {
      url: 'https://lh3.googleusercontent.com/8_qNMjKGvCsXVI-JNp_8RgrSeCUc4iXcDltVjfMJQQjRebswELCB2D2_0OjJCli-Ylr5lD4TcBkpMfYbUeFWSF0JkJzD54HQD_xH-g=w600',
      alt: 'BAYC8731',
      listPrice: '20ETH',
      dollars: '$66,572.60',
      collection: 'MAYC485',
      floor: '19.19ETH',
    },
    {
      url: 'https://storage.opensea.io/files/08bf714688f0d284632a1d46943e9589.mp4',
      alt: 'B-Block #905',
      listPrice: '7ETH',
      dollars: '$23,611',
      collection: 'BrokeBoyz',
      floor: '0.1ETH',
    },
    {
      url: '/imgs/nft-art/mutant-petey.png',
      alt: 'MAYC23824',
      listPrice: '11.48ETH',
      dollars: '$35,543',
      collection: 'MAYC23824',
      floor: '19.19ETH',
    },
  ];

  const eventDummy = {
    event_name: 'Miami Boat Week',
    event_date: '2/19/2021',
    event_description:
      'On february 19th we will do some crazy dope shit at this awesome house and 2 yachts and you can buy art and drink booze and do other cool shit and see cool performances and play with baby goats and look at mermaids and mermen who arent actually mermaids and mermen but just people dressed that way. And Petey and Jimmy are hosting and they arent real either their NFTs and weird people named them cause theyre weird',
    event_location: {
      venue_name: 'House',
      venue_address: '123 abc street, Miami FL',
      event_start_time: 'Noon',
      event_end_time: 'Midnight',
    },
  };

  return (
    <>
      <Script
        id={'gaOne'}
        async
        src='https://www.googletagmanager.com/gtag/js?id=G-9B43BM8FFF'
      ></Script>
      <Script id={'gaTwo'}>
        {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-9B43BM8FFF');
          `}
      </Script>
      <Head>
        {/* <!-- Title Tag --> */}
        <title>Vault721: Full-Stack Development Agency</title>

        {/* <!-- Meta Description --> */}
        <meta name="description" content="Vault721 provides full-stack development solutions. We meticulously craft each product to bring your ideas to life. Our approach aligns emerging tech with strategy, setting the stage for your success" />

        {/* <!-- Open Graph (OG) Tags --> */}
        <meta property="og:title" content="Vault721: Full-Stack Development Agency" />
        <meta property="og:description" content="Vault721 provides full-stack development solutions. We meticulously craft each product to bring your ideas to life. Our approach aligns emerging tech with strategy, setting the stage for your success" />
        <meta
          property="og:image"
          content={`${siteUrl}/images/ithe_icon.svg`}
        />
        <meta property="og:url" content={`${siteUrl}/`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Vault721" />
        <meta property="og:locale" content="en_US" />

        {/* <!-- Twitter Cards --> */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@vault721" />
        <meta name="twitter:title" content="Vault721: Full-Stack Development Agency" />
        <meta name="twitter:description" content="Vault721 provides full-stack development solutions. We meticulously craft each product to bring your ideas to life. Our approach aligns emerging tech with strategy, setting the stage for your success" />
        <meta
          name="twitter:image"
          content={`${siteUrl}/images/ithe_icon.svg`}
        />

        {/* <!-- Favicon --> */}
        <link rel="icon" href="/images/ithe_icon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/images/ithe_icon.svg" />
      </Head>
      <RouteGuard>
        <Component
          {...pageProps}
          walletStatus={walletStatus}
          setWalletStatus={setWalletStatus}
          hasProvider={hasProvider}
          setHasProvider={setHasProvider}
          chainId={chainId}
          setChainId={setChainId}
          address={address}
          setAddress={setAddress}
          featuredDummyData={featuredDummyData}
          eventDummy={eventDummy}
          walletAmount={walletAmount}
          setWalletAmount={setWalletAmount}
          setAdminWallet={setAdminWallet}
          adminWallet={adminWallet}
        />
      </RouteGuard>
    </>
  );
}

export default MyApp;
