import { useState } from "react";
import Link from "next/link";
import Head from "next/head";
import Header from "../components/VoneHeader";

export default function Services(props) {

  return (
    <>
    <Head>
        <title>Vault721 | Services</title>
        <meta name='viewport' content='initial-scale=1.0, width=device-width' />
        <meta property='og:title' content='Vault721' />
        <meta property='og:type' content='website' />
        <meta property='og:image' content='../imgs/logos/721lock.png' />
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

        <link rel='shortcut icon' href='../imgs/logos/721favicon.png' />
      </Head>

    <Header {...props} />
    <div className={'services-cont'}>
            <div className={'serv-intro-cont'}>
                <img src='../../imgs/services/vault721-logo.png' alt='vault-721-logo' />
                <p style={{color: '#fff'}}>
                    <b>Vault 721</b> (“Vault”) is a full-service <b>web3</b> agency that bridges the gap between the digital and physical worlds. 
                    <br /><br />
                    Powered by a dev & design team with 20+ years of experience and a <b>propietary</b> marketplace, Vault produces the industries’ most <b>highly-curated</b> & inspiring events. Our exhibitions provide attendees with an immersive blend of innovative virtual and IRL experiences that introduces them to the new reality in which we live.
                </p>
            </div>
            <div className={'serv-nav-cont'}>
               <a href={'#'} className={'serv-link'}>
                 <img src={'../../imgs/services/productions-icon.png'} alt={'vault-productions-icon'} />
                 <p>Vault Productions</p>
               </a>
               <a href={'#'} className={'serv-link'}>
                <img src={'../../imgs/services/labs-icon.png'} alt={'vault-labs-icon'} />
                <p>Vault Labs</p>
               </a>
               <a href={'#'} className={'serv-link'}>
                <img src={'../../imgs/services/launchpad-icon.png'} alt={'vault-launchpad-icon'} />
                <p>Vault Launchpad</p>
               </a>
            </div>
            <div className={'serv-prod-cont'}>
                <div className={'serv-prod-head'}>
                    <img src={'../../imgs/services/productions-icon.png'} alt={'production-icon'} />
                    <p>Vault Productions</p>
                </div>
                <div className={'serv-prod-body'}>
                    <p>Our immersive <b>multiverse</b> events introduce people to the <b>ever-evolving</b> world of NFTs. We curate the industries’ rarest collections, exhibit emerging artists, and showcase innovative utility that bridges the physical and <b>digital worlds</b>.</p>
                </div>
                <div className={'serv-prod-list'}>
                    <div className={'serv-prod-list-inner'}>
                        <ul>
                            <li>Immersive multiverse events</li>
                            <li>NFT galleries & auctions</li>
                            <li>Innovative NFT utility</li>
                            <li>Networking w/ industry thought leaders</li>
                        </ul>
                    </div>
                    <div className={'serv-prod-list-inner'}>
                        <ul>
                            <li>Live performances</li>
                            <li>Fundraisers</li>
                            <li>NFT brokerage services</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className={''}>

            </div>

    </div>  
    </>
  );
}
