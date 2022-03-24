import { useState } from "react";
import Link from "next/link";
import Head from "next/head";
import Header from "../components/VoneHeader";

export default function CoachellaVault721(props) {

  return (
    <>
    <Head>
        <title>Vault721 x Coachella</title>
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

        <link rel='shortcut icon' href='../imgs/logos/vault721-new.png' />
      </Head>

    <Header {...props} />

    <div className="coachella-cont">
        <div className="coachella-intro">
            <div>
                <h2>Book Now</h2>
            </div>
            <div className='coachella-intro-vid'>
                <iframe src="https://www.youtube.com/embed/hwykDw0OwMY?autoplay=1&mute=1&loop=1&color=white&controls=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1" frameBorder="0" controls="0"></iframe>
            </div>
            <div className="coachella-intro-body">
                <p>Vault 721 presents the first ever Web3 resort. We are doing a full takeover of the Villa Royale Hotel and Resort in Palm Springs CA, April 15-18. Guests will be immersed in digital art auctions, dining experiences hosted by world-class chefs, ether egg hunts, immersive experiences and much much more. 
                <br /><br />
                All packages are all-inclusive and include food and alcohol for the entire weekend. Rooms sleep up to 3 people and every package includes 2 VIP passes to Coachella Music Festival. Shuttles will provide transportation back and forth to the hotel every hour starting at 3pm.
                </p>
            </div>
        </div>
        <div className="coachella-schedule-cont">
            <div className="coachella-schedule-sidebyside">
                <div className="coachella-schedule-inner coachella-schedule-left">
                    <div className="csi-left">
                        <img src={'../../imgs/coachella/circle-ph.png'} alt={'circle'} />
                    </div>
                    <div className="csi-inner">
                        <h5>// Friday</h5>
                        <h6>Guest Check-in:<br />3pm</h6>
                        <p>
                        Welcome Reception with Celebrity Chef NAME
                        <br />
                        DJ / Electric Violinist
                        <br />
                        Henna/Body Artist
                        <br />
                        Flower Crown Creation
                        <br />
                        Start of “Vault” Installation which will be a working piece of art for guests to create and collaborate on.
                        <br />
                        NFT Gallery Curation throughout the property grounds
                        <br />
                        Collection can rotate or be stagnant throughout the 3 night stay
                        <br />
                        Transport To Coachella and back to resort
                        </p>
                    </div>
                </div>
                <div className="coachella-schedule-inner coachella-schedule-right">
                    <div className="csi-left">
                        <img src={'../../imgs/coachella/circle-ph.png'} alt={'circle'} />
                    </div>
                    <div className="csi-inner">
                        <h5>// Saturday</h5>
                        <h6>SaturDazed & Confused<br />1pm - 5pm</h6>
                        <p>
                            Guests: Invite only for those not staying on property
                            <br />
                            Audience: Crypto and NFT thought leaders, influencers, celebrities,
                            hospitality professionals, sponsor’s VIP guests and art/music lovers alike
                            <br />
                            Famous DJ/entertainment
                            <br />
                            Chef inspired CBD bites
                            <br />
                            Tattoo artists/Piercers
                            <br />
                            Flash mob
                            <br />
                            Drone Show
                            <br />
                            Transportation to Coachella and back to resort
                        </p>
                    </div>
                </div>
            </div>
            <div className="coachella-sunday-cont">
                <img src={'../../imgs/coachella/circle-ph.png'} alt={'circle'} />
                <h5>// Sunday</h5>
                <h6>$ETHer Sunday Party<br />1pm - 5pm</h6>
                <p>
                Vault's play on Easter Sunday. All guests have the opportunity to participatein a resort wide ETHer egg hunt. Some eggs containing the simplest nostalgic treasures while others will have whitelist spots, free mints & POAPs. And the lucky few will find the golden eggs filled with ETH.
                <br/><br/>
                300 VIP Invite-only guests
                <br/>
                Famous DJ Performance (To be announced)
                <br/>
                Four immersive dome activations that will show guests profound artistic, musical and psychedelic experiences.
                <br/>
                2 Celebrity Chefs (as seen on Top Chef, Top Chef Masters and Iron Chef) cooking together to create an ETHer Sunday Brunch.
                <br/>
                Jazz Singer and Performances
                <br/>
                Champagne Secret Garden
                <br/>
                Aura Readings and Tarot card Tent
                <br/>
                IV Drip Tent for Hydration
                <br/>
                Burlesque bunny performances
                <br/>
                Transport to Coachella and back to resort
                </p>
            </div>

        </div>
    

    {/* stripe modal should launch on click here  */}
        <button>Book now</button>


    </div>
    </>
  );
}
