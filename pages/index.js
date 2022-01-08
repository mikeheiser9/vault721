import Head from 'next/head'
import Image from 'next/image'
import styles from '../styles/Home.module.css'

export default function Home() {
  return (
    <div className={styles.container}>
      <Head>
        <title>Vault721</title>
        <meta name="description" content="A live NFT auction where guests will be immersed in art, metaverse experiences and special performances." />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className='lp-container'>

      </div>

    </div>
  )
}
