import Head from 'next/head';
import styles from '../../styles/Home.module.css';
// import VoneHeader from '../../components/VoneHeader';
// import VoneWelcome from '../../components/VoneWelcome';
// import VoneUpcoming from '../../components/VoneUpcoming';
// import VoneSponsors from '../../components/VoneSponsors';
// import VonePastEvents from '../../components/VonePastEvents';
// import VonePastSold from '../../components/VonePastSold';
// import VonePartners from '../../components/VonePartners';
// import VoneFooter from '../../components/VoneFooter';
// import InfoSlider from '../components/InfoSlider';

export default function Home(props) {
  return (
    <div className={styles.container}>
      <Head>
        <title>Vault721</title>
        <meta name='viewport' content='initial-scale=1.0, width=device-width' />
        <meta property='og:title' content='Vault721' />
        <meta property='og:type' content='website' />
        <meta property='og:image' content='../imgs/logos/vault721-new.png' />
        <meta property='og:url' content='https://vault721.io' />
        <meta name='twitter:card' content='summary_large_image' />

        {/* <!--  Non-Essential, But Recommended --> */}
        <meta
          property='og:description'
          content='Vault721 delivers a new type of accessibility to the NFT space. With unrivaled experiences and careful curation we be bring together industry elites.'
        />
        <meta property='og:site_name' content='Vault721' />
        <meta name='twitter:image:alt' content='Vault721' />

        {/* <!--  Non-Essential, But Required for Analytics --> */}
        <meta name='twitter:site' content='@vault721' />
        <link rel='shortcut icon' href='../imgs/logos/vault721-new.png' />

        
      </Head>
      <div className='vOne-cont'>
        {/* <VoneHeader {...props} />
        <VoneWelcome />
        <VoneUpcoming />
        <InfoSlider />
        <VoneSponsors />
        <VonePastEvents />
        <VonePastSold {...props} />
        <VonePartners />
        <VoneFooter /> */}
      </div>
    </div>
  );
}
