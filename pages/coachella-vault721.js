import { useState, useEffect } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../components/CheckoutForm';
import { Modal, Collapse } from 'antd';
import { createPaymentIntentAPI } from '../src/services/payment';
import Link from "next/link";
import Head from "next/head";
import Header from "../components/VoneHeader";
import VoneFooter from '../components/VoneFooter';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

const { Panel } = Collapse;

function callback(key) {
  console.log(key);
}

export default function CoachellaVault721(props) {

    const [clientSecret, setClientSecret] = useState('');
    const [checkOutModalVisible, setCheckOutModalVisible] = useState(false);
    const [successMsgToggle, setSuccessMsgToggle] = useState(false);
    const [loading, setLoading] = useState(false);
    const [amount, setAmount] = useState(0);
  
    const appearance = {
      theme: 'stripe',
    };
    const options = {
      clientSecret,
      appearance,
    };
  
    const handleCheckOut = async (amount) => {
      try {
        setLoading(true);
        setAmount(amount);
        const response = await createPaymentIntentAPI({ amount });
        const clientSecret = response?.data?.data?.[0]?.clientSecret;
        if (clientSecret) {
          setClientSecret(clientSecret);
          setCheckOutModalVisible(true);
        }
        setLoading(false);
      } catch (err) {
        setLoading(false);
        console.log('error', err.message);
      }
    };

  return (
    <>
    <Head>
        <title>Vault721 x Coachella</title>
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

    <Header {...props} />

    <div className="coachella-cont">
        <div className="coachella-intro">
            <div>
                <img src="../../imgs/coachella/coachella-vault.png" alt="vault721 coachella" />
                <h1>Vault721 Coachella NFT Resort Takeover</h1>
                <h3>Villa Royale - Palm Springs, CA</h3>
                <h4>April 15-18</h4>
            </div>
            <div className='coachella-intro-vid'>
                <iframe src="https://www.youtube.com/embed/hwykDw0OwMY?autoplay=1&mute=1&loop=1&color=white&controls=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1" frameBorder="0" controls="0"></iframe>
            </div>
            <div className="coachella-intro-body">
                <p>Vault 721 presents the first ever Web3 resort. We are doing a full takeover of the <b>Villa Royale Hotel and Resort</b> in Palm Springs CA, April 15-18. Guests will be immersed in digital art auctions, dining experiences hosted by world-class chefs, ether egg hunts, immersive experiences and much much more. 
                <br /><br />
                All packages are all-inclusive and include food and alcohol for the entire weekend. Rooms sleep up to 3 people and every package includes 2 VIP passes to Coachella Music Festival. Shuttles will provide transportation back and forth to the hotel every hour starting at 3pm.
                </p>
            </div>
        </div>
        <div className="coachella-schedule-cont">
            <div className="coachella-schedule-sidebyside">
                <div className="coachella-schedule-inner coachella-schedule-left">
                    <div className="csi-left">
                        <img src={'../../imgs/coachella/cactus.png'} alt={'circle'} />
                    </div>
                    <div className="csi-inner">
                        <h5>&#x0002F;&#x0002F; Friday</h5>
                        <h6>Guest Check-in:<br />3pm</h6>
                        <ul>
                            <li>Welcome Reception with Celebrity Chef NAME</li>
                            <li>DJ / Electric Violinist</li>
                            <li>Henna/Body Artist</li>
                            <li>Flower Crown Creation</li>
                            <li>Start of “Vault” Installation which will be a working piece of art for guests to create and collaborate on.</li>
                            <li>NFT Gallery Curation throughout the property grounds</li>
                            <li>Collection can rotate or be stagnant throughout the 3 night stay</li>
                            <li>Transport To Coachella and back to resort</li>
                        </ul>
                    </div>
                </div>
                <div className="coachella-schedule-inner coachella-schedule-right">
                    <div className="csi-left">
                        <img src={'../../imgs/coachella/dazed.jpeg'} alt={'circle'} />
                    </div>
                    <div className="csi-inner"> 
                        <h5>&#x0002F;&#x0002F; Saturday</h5>
                        <h6>SaturDazed &amp; Confused<br />1pm - 5pm</h6>
                        <ul>
                            <li>Guests: Invite only for those not staying on property</li>
                            <li>Audience: Crypto and NFT thought leaders, influencers, celebrities, hospitality professionals, sponsor's VIP guests and art/music lovers alike</li>
                            <li>Famous DJ/entertainment</li>
                            <li>Chef inspired CBD bites</li>
                            <li>Tattoo artists/Piercers</li>
                            <li>Flash mob</li>
                            <li>Drone Show</li>
                            <li>Transportation to Coachella and back to resort</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="coachella-sunday-cont">
                <img src={'../../imgs/coachella/bunny.jpeg'} alt={'circle'} />
                <h5>&#x0002F;&#x0002F; Sunday</h5>
                <h6>$ETHer Sunday Party<br />1pm - 5pm</h6>
                <p>
                Vault's play on Easter Sunday. All guests have the opportunity to participate in a resort wide ETHer egg hunt. Some eggs containing the simplest nostalgic treasures while others will have whitelist spots, free mints & POAPs. And the lucky few will find the golden eggs filled with ETH.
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
            <div className="coachella-rooms-pic-cont">
                <div className='coachella-rooms-pic-cont-inner'>
                    <h3>Food Menus Curated By:</h3>
                </div>
                <div className="resort-highlights">
                    <div className="resort-highlight-card">
                        <img src={'../../imgs/coachella/sam.png'} alt={'Samantha de Silva'} />
                        <h4>&#x0002F;&#x0002F; Samantha de Silva</h4>
                        <p>Samantha de Silva is an internationally acclaimed sustainable, seasonal and sensory chef. Creating Intuitive, global cuisine for the optimal experience of the culinary connoisseur with a focus on overall health and well-being and a nod to indigenous plant medicines.</p>
                    </div>
                    <div className="resort-highlight-card">
                        <img src={'../../imgs/coachella/justin.png'} alt={'justin sutherland'} />
                        <h4>&#x0002F;&#x0002F; Justin Sutherland</h4>
                        <p>Justin is classically trained in French cuisine but returned to his southern roots when he opened his own first restaurant, Handsome Hog, in St. Paul MN. Infusing his classical training with equally-classic ingredients from the south, Justin elevates his pork-centric contemporary southern dishes to the next-level.</p>
                    </div>
                    <div className="resort-highlight-card">
                        <img src={'../../imgs/coachella/joe.png'} alt={'vr-lobby'} />
                        <h4>&#x0002F;&#x0002F; Joe Sasto</h4>
                        <p>A finalist on Top Chef Season 15 in Colorado, Joe Sasto found his love for cooking as a child, spending time in the kitchen with his mother. Chef Joe is outside of the "traditional" restaurant, hosting private events, fine-dining dinner parties and pasta classes as part of his pop-up series Tanto Si.</p>
                    </div>
                </div>
            </div>
        </div>
        <div className="coachella-room-cont">
            <div className="coachella-room-intro">
                <h3>The Venue: Villa Royale, Palm Springs</h3>
                <p>A Palm Springs fixture since 1947, Villa Royale is an endlessly hip, eclectic mix of old California architecture, stylish vintage furnishings, stunning artwork, and elevated guest service. This dreamy Provenance retreat will transport you to the golden age of the California silver screen, when Hollywood's biggest stars would escape to these villas to find peace and relaxation away from the city and the studios. Lounge by the pool, savor exquisite food and drinks, take in the mesmerizing desert mountain views, and live out your California dreams.
                </p>
            </div>
            <div className="coachella-rooms-pic-cont">
                <div className="resort-highlights">
                    <div className="resort-highlight-card">
                        <img src={'../../imgs/coachella/vr-sign.jpeg'} alt={'vr-lobby'} />
                        <h4>&#x0002F;&#x0002F; A Unique Boutique Hotel Experience</h4>
                    </div>
                    <div className="resort-highlight-card">
                        <img src={'../../imgs/coachella/vr-pool-mountain.jpeg'} alt={'vr-lobby'} />
                        <h4>&#x0002F;&#x0002F; Curated Specifically For the NFT Community</h4>
                    </div>
                    <div className="resort-highlight-card">
                        <img src={'../../imgs/coachella/vr-lobby.jpeg'} alt={'vr-lobby'} />
                        <h4>&#x0002F;&#x0002F; An All-Inclusive Experience</h4>
                    </div>
                </div>
            </div>
        </div>
        <div className="room-options-cont">
        <div className="room-options-cont-inner">
        <Collapse defaultActiveKey={['1']} onChange={callback}>
            <Panel header="Room Option 1: Deville Suite" key="1">
            <div className="room-option-inner-cont">
            <div className="room-option-left">
                        <h3>Room Option 1: Deville Suite</h3>
                        <ul>
                            <li>Available Bed Type: Queen or King</li>
                            <li>Sleeps 2</li>
                            <li>280 ft² to 380 ft²</li>
                        </ul>
                        <p>
                        A spirited retreat with either a King or Queen bed.
                        Located poolside and offering picturesque mountain views.
                        <br /><br />
                        <b>Package Includes:</b>
                        </p>
                        <ul>
                            <li>Accomdation for 4</li>
                            <li>Food including menus curated by world-class chefs</li>
                            <li>All alchohol</li>
                            <li>2 GA Coachella Passes</li>
                            <li>Transportation to and from the festival</li>
                        </ul>
                        <div className="price-cont">
                            <h5>Price: $15,000</h5>
                            <span onClick={()=>{handleCheckOut(15000)}}>Buy Now</span>
                        </div>
                    </div>
                    <div className="room-option-right">
                        <img src={'../../imgs/coachella/vr-room-1.jpeg'} alt={'room-1'} />
                        <img src={'../../imgs/coachella/vr-pool.jpeg'} alt={'pool-1'} />
                        <img src={'../../imgs/coachella/vr-garden.jpeg'} alt={'room-2'} />
                        <img src={'../../imgs/coachella/vr-room.jpeg'} alt={'room-2'} />
                    </div>
                </div>
            </Panel>
            <Panel header="Room Option 2: Impala Suite" key="2">
            <div className="room-option-inner-cont">
                    <div className="room-option-left">
                        <ul>
                            <li>Available Bed Type: Queen or King</li>
                            <li>Sleeps 2</li>
                            <li>455 ft² to 655 ft²</li>
                        </ul>
                        <p>
                        Bright and chic Impala suites are a perfect option for those looking for a little more space to unwind.
                        <br /><br />
                        <b>Package Includes:</b>
                        </p>
                        <ul>
                            <li>Accomdation for 4</li>
                            <li>Food including menus curated by world-class chefs</li>
                            <li>All alchohol</li>
                            <li>2 GA Coachella Passes</li>
                            <li>Transportation to and from the festival</li>
                        </ul>
                        <div className="price-cont">
                            <h5>Price: $18,500</h5>
                            <span onClick={()=>{handleCheckOut(18500)}}>Buy Now</span>
                        </div>
                    </div>
                    <div className="room-option-right">
                        <img src={'../../imgs/coachella/vr-bedroom-2.jpeg'} alt={'room-1'} />
                        <img src={'../../imgs/coachella/vr-pool-lounge.jpeg'} alt={'pool-1'} />
                        <img src={'../../imgs/coachella/vr-pool-mountain.jpeg'} alt={'room-2'} />
                        <img src={'../../imgs/coachella/vr-hottub.jpeg'} alt={'room-2'} />
                    </div>
                </div>
            </Panel>
            <Panel header="Room Option 3: Impala 2 Bedroom Suite" key="3">
            <div className="room-option-inner-cont">
                    <div className="room-option-left">
                        <ul>
                            <li>Available Bed Type: Queen or King</li>
                            <li>Sleeps 4</li>
                            <li>625 ft² to  725ft²</li>
                        </ul>
                        <p>
                        Two Bedroom Impala features 1 king bed and 1 queen bed. Perfect for small groups, these accommodate up to two people with two sleeping rooms, a roomy lounge, and private patio.
                        <br /><br />
                        <b>Package Includes:</b>
                        </p>
                         <ul>
                            <li>Accomdation for 4</li>
                            <li>Food including menus curated by world-class chefs</li>
                            <li>All alchohol</li>
                            <li>4 GA Coachella Passes</li>
                            <li>Transportation to and from the festival</li>
                        </ul>
                        <div className="price-cont">
                            <h5>Price: $25,000</h5>
                            <span onClick={()=>{handleCheckOut(25000)}}>Buy Now</span>
                        </div>
                    </div>
                    <div className="room-option-right">
                        <img src={'../../imgs/coachella/vr-room-3.jpeg'} alt={'room-2'} />
                        <img src={'../../imgs/coachella/vr-pool-night.jpeg'} alt={'room-1'} />
                        <img src={'../../imgs/coachella/vr-pool-mountain-2.jpeg'} alt={'pool-1'} />
                        <img src={'../../imgs/coachella/vr-path.jpeg'} alt={'room-2'} />
                    </div>
                </div>
            </Panel>
        </Collapse>
        </div>
        </div>


<div className='coachella-cont'>
      <Modal
        key={clientSecret}
        className='payment-modal'
        title='Payment'
        visible={checkOutModalVisible}
        onCancel={() => {
          setCheckOutModalVisible(false);
          setSuccessMsgToggle(false);
        }}
        footer={false}
        closable={true}
      >
        {clientSecret && (
          <div className='card'>
            <div className='card-body'>
              <div className='payment-card'>
                {clientSecret && (
                  <Elements options={options} stripe={stripePromise}>
                    <CheckoutForm
                      {...props}
                      clientSecret={clientSecret}
                      setSuccessMsgToggle={setSuccessMsgToggle}
                      successMsgToggle={successMsgToggle}
                      amount={amount}
                    />
                  </Elements> 
                )}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
    </div>
    <VoneFooter />
   </>
  );
}
