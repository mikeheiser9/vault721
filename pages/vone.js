import Head from 'next/head'
import Image from 'next/image'
import styles from '../styles/Home.module.css'
import VoneWelcome from "../components/VoneWelcome"
import VoneUpcoming from "../components/VoneUpcoming"
import LpStayUpdated from "../components/LpStayUpdated"
import LpFeatured from '../components/LpFeatured'

export default function Home() {
  return (
    <div className={styles.container}>
        <Head>
            <title>Vault721</title>
            <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            <meta property="og:title" content="Vault721" key="title" />
            <link
            rel="preload"
            href="../public/fonts/Baskerville.ttc"
            as="font"
            crossOrigin=""
          />
          <link
            rel="preload"
            href="../public/fonts/Avenir.ttc"
            as="font"
            crossOrigin=""
          />

        </Head>
      <div className="vOne-cont">
            {/* <LpHeader /> */}
            <VoneWelcome />
            <VoneUpcoming />
          </div>
</div>
  )
}
