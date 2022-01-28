import '../styles/globals.css'
import "../styles/lp.css"
import "../styles/vOneHomePage.css"
import Head from 'next/head'
import { useState, useRef, useEffect } from 'react';


function MyApp({ Component, pageProps }) {

  const [ walletStatus, setWalletStatus ] = useState("Connect Wallet")
  const [ hasProvider, setHasProvider ] = useState(false)
  const [ chainId, setChainId ] = useState(1)
  const [ address, setAddress ] = useState("")

  const featuredDummyData =
  [
  {
        url: 'https://lh3.googleusercontent.com/8_qNMjKGvCsXVI-JNp_8RgrSeCUc4iXcDltVjfMJQQjRebswELCB2D2_0OjJCli-Ylr5lD4TcBkpMfYbUeFWSF0JkJzD54HQD_xH-g=w600',
        alt: 'BAYC8731',
        listPrice: "20ETH",
        dollars: "$66,572.60",
        collection: 'MAYC485',
        floor: '19.19ETH'
    },
    {
        url: 'https://lh3.googleusercontent.com/8eo7ESvs-rrR45GaCsL4pfKZlLuJaqf3UegiankINmti_DtODyHyqiLY4YLy3cJKGQUXGh09vr0P-cPkGaaxBYBiSeuzYHATtrZJ4eM',
        alt: 'B-Block #905',
        listPrice: "7ETH",
        dollars: "$23,611",
        collection: "BrokeBoyz",
        floor: '0.06ETH'
    },
    {
        url: '/imgs/nft-art/mutant-petey.png',
        alt: 'MAYC23824',
        listPrice: "11.48ETH",
        dollars: '$35,543',
        collection: 'MAYC23824',
        floor: '19.19ETH'
    }
  ];

  return (
    <>
      <Head>
        <title>Vault721</title>
      </Head>
      <Component {...pageProps}
        walletStatus={walletStatus}
        setWalletStatus={setWalletStatus}
        hasProvider={hasProvider}
        setHasProvider={setHasProvider}
        chainId={chainId}
        setChainId={setChainId}
        address={address}
        setAddress={setAddress}
        featuredDummyData={featuredDummyData}
      />
    </>
  )  
}

export default MyApp
