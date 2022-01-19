import '../styles/globals.css'
import "../styles/lp.css"
import "../styles/vOneHomePage.css"
import Head from 'next/head'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Vault721</title>
      </Head>
      <Component {...pageProps}/>
    </>
  )  
}

export default MyApp
