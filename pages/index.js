import Head from 'next/head';
import { useEffect, useState } from 'react';
import styles from '../styles/NewHome.module.css';
import VtwoHero from '../components/VtwoHero';
import VtwoLabs from '../components/VtwoLabs';
import VOneFooter from '../components/VoneFooter';
import ServiceModal from '../components/ServiceModal';
import Featured from '../components/Featured';
import WelcomeScreen from  '../components/WelcomeScreen';
import VtwoContact from '../components/VtwoContact';


export default function NewHome(props) {
  const [openServiceModal, setOpenServiceModal] = useState(false);
  const [service, setService] = useState(null);
  const [production, setProduction] = useState(null);
  const [showWelcome, setShowWelcome] = useState(true); 


  const handleAnimationComplete = () => {
    setShowWelcome(false);  // Hide welcome screen when animation is done
  };

  useEffect(() => {
    // Disable scrolling if the welcome screen is showing
    document.body.style.overflow = showWelcome ? 'hidden' : 'auto';
  }, [showWelcome]);

  return (
    <div className={styles.container}>
      <Head>
        {/* <!-- Title Tag --> */}
        <title>Vault721: Full-Stack Development Agency</title>

        {/* <!-- Meta Description --> */}
        <meta name="description" content="Vault721 provides full-stack development solutions. We meticulously craft each product to bring your ideas to life. Our approach aligns emerging tech with strategy, setting the stage for your success" />

        {/* <!-- Open Graph (OG) Tags --> */}
        <meta property="og:title" content="Vault721: Full-Stack Development Agency" />
        <meta property="og:description" content="Vault721 provides full-stack development solutions. We meticulously craft each product to bring your ideas to life. Our approach aligns emerging tech with strategy, setting the stage for your success" />
        <meta property="og:image" content="../imgs/logos/vault-preview.png" />
        <meta property="og:url" content="https://vault721.io/" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Vault721" />
        <meta property="og:locale" content="en_US" />

        {/* <!-- Twitter Cards --> */}
        <meta name="twitter:card" content="../imgs/logos/vault-preview.png" />
        <meta name="twitter:site" content="@vault721" />
        <meta name="twitter:title" content="Vault721: Full-Stack Development Agency" />
        <meta name="twitter:description" content="Vault721 provides full-stack development solutions. We meticulously craft each product to bring your ideas to life. Our approach aligns emerging tech with strategy, setting the stage for your success" />
        <meta name="twitter:image" content="../imgs/logos/vault-preview.png" />

        {/* <!-- Favicon --> */}
        <link rel="icon" href="'../imgs/logos/vault721-new.png" type="image/vaultLogo" />
        <link rel='shortcut icon' href='../imgs/logos/vault721-new.png' />
      </Head>
      
      {showWelcome && <WelcomeScreen onAnimationComplete={handleAnimationComplete} />}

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
        <WelcomeScreen />
      </div>
    </div>
  );
}
