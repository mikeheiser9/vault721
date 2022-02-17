import Head from 'next/head'
import styles from '../styles/Home.module.css'
import VoneHeader from '../components/VoneHeader'
import VoneWelcome from "../components/VoneWelcome"
import VoneUpcoming from "../components/VoneUpcoming"
import VonePastEvents from "../components/VonePastEvents"
import VonePastSold from '../components/VonePastSold'
import VonePartners from '../components/VonePartners'
import VoneFooter from '../components/VoneFooter'

export default function Home(props) {
  return (
    <div className={styles.container}>
        <Head>
            <title>Vault721</title>
            <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            <meta property="og:title" content="Vault721" key="title" />
        </Head>
        <div className="vOne-cont">
            {/* <VoneHeader {...props} /> */}
            <VoneWelcome />
            <VoneUpcoming />
            <VonePastEvents />
            <VonePastSold {...props} />
            <VonePartners />
            <VoneFooter />
        </div>
    </div>
  )
}
