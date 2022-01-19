import '../styles/globals.css'
import "../styles/lp.css"
import "../styles/vOneHomePage.css"
import Head from 'next/head'
import { useState } from 'react';


function MyApp({ Component, pageProps }) {

  const [ walletStatus, setWalletStatus ] = useState("Connect Wallet")
  const [ hasProvider, setHasProvider ] = useState(false)
  const [ chainId, setChainId ] = useState(1)
  const [ address, setAddress ] = useState("")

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
      />
    </>
  )  
}

export default MyApp
