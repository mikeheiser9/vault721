import '../styles/globals.css'
import Head from 'next/head'

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Vault721</title>
        <link rel="icon" href="/favicon.ico" />
        
        <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="true"
          />
          <link
            rel="preload"
            as="style"
            href="https://fonts.googleapis.com/css2?family=Tenor+Sans&&family=Open+Sans:wght@400;700&display=swap"          
          />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Tenor+Sans&&family=Open+Sans:wght@400;700&display=swap"            
            media="print"
            onLoad="this.media='all'"
          />
          <noscript>
            <link
              rel="stylesheet"
              href="https://fonts.googleapis.com/css2?family=Tenor+Sans&&family=Open+Sans:wght@400;700&display=swap"            
            />
          </noscript>   
      </Head>
      <Component {...pageProps}/>
    </>
  )  
}

export default MyApp
