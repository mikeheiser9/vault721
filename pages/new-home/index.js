import Head from 'next/head';
import { useEffect, useState } from 'react';
// import styles from '../../styles/Home.module.css';
import styles from '../../styles/NewHome.module.css';
import VtwoHero from '../../components/VtwoHero';
// import VtwoProductions from '../../components/VtwoProductions';
import VtwoLabs from '../../components/VtwoLabs';
import VOneFooter from '../../components/VoneFooter';
import ServiceModal from '../../components/ServiceModal';
import Featured from '../../components/Featured';
// import WelcomeScreen from  '../../components/WelcomeScreen';
import VtwoContact from '../../components/VtwoContact'; 


export default function NewHome(props) {
  const [openServiceModal, setOpenServiceModal] = useState(false);
  const [service, setService] = useState(null);
  const [production, setProduction] = useState(null);
  // const [showWelcome, setShowWelcome] = useState(true);


  // const handleAnimationComplete = () => {
  //   setShowWelcome(false);  // Hide welcome screen when animation is done
  // };

  // useEffect(() => {
  //   // Disable scrolling if the welcome screen is showing
  //   document.body.style.overflow = showWelcome ? 'hidden' : 'auto';
  // }, [showWelcome]);

  return (
    <div className={styles.container}>
      <Head>
        <title>Vault721</title>
        <meta charset="UTF-8" />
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
      
      {/* {showWelcome && <WelcomeScreen onAnimationComplete={handleAnimationComplete} />} */}

      <div className={styles.vTwoCont}>
        <VtwoHero />
        <VtwoLabs
        {...props}
        setOpenServiceModal={setOpenServiceModal}
        service={service}
        setService={setService}
        />
        <Featured />
        <VtwoContact />
        <VOneFooter />
        <ServiceModal
        {...props}
        openServiceModal={openServiceModal}
        setOpenServiceModal={setOpenServiceModal}
        service={service}
        setService={setService}
        production={production}
        setProduction={setProduction}
        />
      </div>
    </div>
  );
}
