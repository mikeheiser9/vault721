import '../styles/globals.css'
import "../styles/lp.css"
import Head from 'next/head'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Vault721</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com"></link>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin></link>
        <link href="https://fonts.googleapis.com/css2?family=Lato:wght@100;300;400&family=Tenor+Sans&display=swap" rel="stylesheet"></link> 
      </Head>
      <Component {...pageProps}/>
    </>
  )  
}

export default MyApp
