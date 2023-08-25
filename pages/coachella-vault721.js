import { useState, useEffect } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "../components/CheckoutForm";
import { Modal, Collapse } from "antd";
import { createPaymentIntentAPI } from "../src/services/payment";
import Link from "next/link";
import Head from "next/head";
import Image from "next/image";
import Header from "../components/VoneHeader";
import VoneFooter from "../components/VoneFooter";
import VoneSponsors from "../components/VoneSponsors";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY);

const { Panel } = Collapse;

function callback(key) {
  console.log(key);
}

export default function CoachellaVault721(props) {
  const [clientSecret, setClientSecret] = useState("");
  const [checkOutModalVisible, setCheckOutModalVisible] = useState(false);
  const [successMsgToggle, setSuccessMsgToggle] = useState(false);
  const [loading, setLoading] = useState(false);
  const [amount, setAmount] = useState(0);

  const appearance = {
    theme: "stripe",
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
      console.log("error", err.message);
    }
  };

  return (
    <>
      <Head>
        <title>Vault721 x Coachella</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
        <meta property="og:title" content="Vault721" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="../imgs/logos/vault721-new.png" />
        <meta property="og:url" content="https://vault721.io" />
        <meta name="twitter:card" content="summary_large_image" />

        {/* <!--  Non-Essential, But Recommended --> */}
        <meta
          property="og:description"
          content="Vault721 delivers a new type of accessibility to the NFT space. With unrivaled experiences and careful curation we be bring together industry elites."
        />
        <meta property="og:site_name" content="Vault721" />
        <meta name="twitter:image:alt" content="Vault721" />

        {/* <!--  Non-Essential, But Required for Analytics --> */}
        <meta name="twitter:site" content="@vault721" />

        <link rel="shortcut icon" href="../imgs/logos/vault721-new.png" />
      </Head>

      <Header {...props} />

      <div className="coachella-cont">
        <div className="coachella-intro">
          <div className="coachella-intro-top">
            <img
              src="../../imgs/coachella/coachella-vault.png"
              alt="vault721 coachella"
            />
            <h1>Vault721 NFT Resort Takeover</h1>
            <h3>Villa Royale - Palm Springs, CA</h3>
            <h4>
              #Coachella Weekend 1<br />
              April 15-18
            </h4>
          </div>
          <div className="coachella-intro-vid">
            {/* <iframe
              src="https://www.youtube-nocookie.com/embed/s9AdaCS0iyo?autoplay=1&mute=1&loop=1&color=white&controls=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1"
              frameBorder="0"
              controls="0"
            ></iframe> */}
            {/* <iframe src="https://www.youtube.com/watch?v=s9AdaCS0iyo?autoplay=1&mute=1&loop=1&color=white&controls=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1" frameBorder="0" controls="0"></iframe> */}
          </div>
          <div className="coachella-intro-body">
            <p>
              Vault721 presents the first ever Web3 resort. We are doing a full
              takeover of the <b>Villa Royale Hotel and Resort</b> in Palm
              Springs CA, April 15-18. Guests will be immersed in digital art
              auctions, dining experiences hosted by world-class chefs, $ETHer
              egg hunts, immersive experiences and much much more.
              <br />
              <br />
              All packages are all-inclusive and include food, beverages, and
              transportation to and from festival grounds for the entire
              weekend. Rooms sleep up to 4 people, and GA and VIP passes to
              Coachella Music Festival are available upon request. Shuttles will
              provide transportation to and from the festival grounds every hour
              starting at 3pm and running until 12am.
            </p>
          </div>
        </div>
        <div className="coachella-sponsor-cont">
          <VoneSponsors />
        </div>
        <div className="coachella-schedule-cont">
          <div className="coachella-schedule-sidebyside">
            <div className="coachella-schedule-inner coachella-schedule-left">
              <div className="csi-left">
                <img src={"../../imgs/coachella/cactus.png"} alt={"circle"} />
              </div>
              <div className="csi-inner">
                <h5>&#x0002F;&#x0002F; Friday</h5>
                <h6>
                  Guest Check-in:
                  <br />
                  4pm
                </h6>
                <ul>
                  <li>
                    Welcome reception with cocktail hour &amp; food by celebrity
                    chefs Justin Sutherland and Joe Sasto
                  </li>
                  <li>DJ set by Grand Theft / Electric Violinist</li>
                  <li>Performance by Brandyn Burnette</li>
                  <li>Electric Violinist</li>
                  <li>Live entertainment</li>
                  <li>Henna / body artist</li>
                  <li>
                    Start of “Vault” collaborative live art piece that will be
                    digitized, minted, and gifted to all guests as a POAP
                  </li>
                  <li>
                    NFT gallery curation and silent auction throughout the
                    property grounds
                  </li>
                  <li>Transport to Coachella and back to resort</li>
                </ul>
              </div>
            </div>
            <div className="coachella-schedule-inner coachella-schedule-right">
              <div className="csi-left">
                <img src={"../../imgs/coachella/dazed.jpeg"} alt={"circle"} />
              </div>
              <div className="csi-inner">
                <h5>&#x0002F;&#x0002F; Saturday</h5>
                <h6>
                  SaturDazed &amp; Confused
                  <br />
                  12pm - 5pm
                </h6>
                <ul>
                  <li>Retro pool party</li>
                  <li>Yoga w/ Andrew Sealy</li>
                  <li>IV hydration station &amp; B12 shots hosted by Same Day Health</li>
                  <li>Body painting artist</li>
                  <li>Retro rollerskate servers</li>
                  <li>Curated resort wide NFT silent auction and gallery</li>
                  <li>Dazed and Confused Movie Screening</li>
                  <li>Sound bowl healing</li>
                  <li>CBD and THC infused bites by chef Samthana de Silva</li>
                  <li>DJ set by Grand Theft</li>
                  <li>DJ VIXN / Raven Macke</li>
                  <li>Transportation to Coachella and back to resort</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="coachella-sunday-cont">
            <img src={"../../imgs/coachella/bunny.jpeg"} alt={"circle"} />
            <h5>&#x0002F;&#x0002F; Sunday</h5>
            <h6>
              $ETHer Sunday Party
              <br />
              1pm - 5pm
            </h6>
            <p>
              Vault's play on Easter Sunday. All guests have the opportunity to
              participate in a resort wide ETHer egg hunt. Some eggs containing
              the simplest nostalgic treasures while others will have whitelist
              spots, free mints and POAPs. The lucky few will find the golden
              eggs filled with ETH.
              <br />
              <br />
              300 VIP invite-only guests
              <br />
              <strong>DJ performance by Flosstradaumus</strong>
              <br />
              <strong>Live performance by IDK</strong>
              <br />
              Immersive dome activations that will show guests profound
              artistic, musical and psychedelic NFT experiences.
              <br />
              Chefs Justin Sutherland and Joe Sasto (as seen on Top Chef, Fast
              Foodies and Iron Chef America) cooking together to create an ETHer
              Sunday brunch.
              <br />
              Champagne secret garden
              <br />
              Aura readings and tarot card tent
              <br />
              IV hydration station &amp; B12 shots hosted by VEZA
              <br />
              Burlesque bunny performances
              <br />
              Transport to Coachella and back to resort
              <br />
              And much, much more...
            </p>
          </div>
          <div className="coachella-rooms-pic-cont">
            <div className="coachella-entertainment-headline">
              <h4>&#x0002F;&#x0002F; Entertainment</h4>
            </div>

            <div className="coachella-entertainment-top">
              <div className="coachella-headliner-cont">
                <h6>Hosted By</h6>
              </div>
              <div className="coachella-entertainment-top-inner">
                <div className="cet-inner">
                  <div className="cet-card">
                    <img src={"../../imgs/coachella/guillermo-andrade.jpeg"} alt={"guillermo-andrade"} />
                    <h3>&#x0002F;&#x0002F; Guillermo Andrade</h3>
                    <div className="cet-insta-bio-link">
                      <a
                        href={"https://www.instagram.com/guillermoandrade/"}
                        target={"_blank"}
                        rel="noreferrer"
                      >
                        <Image
                          src={"/imgs/coachella/insta.png"}
                          alt={"insta"}
                          width="20"
                          height="20"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>



            <div className="coachella-entertainment-top">
              <div className="coachella-headliner-cont">
                <h6>Headliners</h6>
              </div>
              <div className="coachella-entertainment-top-inner">
                <div className="cet-inner cert-inner-left">
                  <div className="cet-card">
                    <img src={"../../imgs/coachella/idk.jpeg"} alt={"idk"} />
                    <h3>&#x0002F;&#x0002F; IDK</h3>
                    <div className="cet-insta-bio-link">
                      <a
                        href={"https://www.instagram.com/idk/"}
                        target={"_blank"}
                        rel="noreferrer"
                      >
                        <Image
                          src={"/imgs/coachella/insta.png"}
                          alt={"insta"}
                          width="20"
                          height="20"
                        />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="cet-inner cert-inner-right">
                  <div className="cet-card">
                    <img
                      src={"../../imgs/coachella/floss.png"}
                      alt={"flosstradaumus"}
                    />
                    <h3>&#x0002F;&#x0002F; Flosstradaumus</h3>
                    <div className="cet-insta-bio-link">
                      <a
                        href={"https://www.instagram.com/flosstradamus/"}
                        target={"_blank"}
                        rel="noreferrer"
                      >
                        <Image
                          src={"/imgs/coachella/insta.png"}
                          alt={"insta"}
                          width="20"
                          height="20"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="coachella-performances">
                <h6>Performances by</h6>
            </div>
            <div className="resort-highlights">
              <div className="resort-highlight-card">
                <img src={"../../imgs/coachella/vixn.jpg"} alt={"vixn"} />
                <h4>&#x0002F;&#x0002F; DJ VIXN</h4>
                <div className="cet-insta-bio-link">
                  <a
                    href={"https://www.instagram.com/vixn.music/"}
                    target={"_blank"}
                    rel="noreferrer"
                  >
                    <Image
                      src={"/imgs/coachella/insta.png"}
                      alt={"insta"}
                      width="20"
                      height="20"
                    />
                  </a>
                </div>
              </div>
              <div className="resort-highlight-card">
                <img
                  src={"../../imgs/coachella/grandtheft.jpeg"}
                  alt={"grand-theft"}
                />
                <h4>&#x0002F;&#x0002F; Grand Theft</h4>
                <div className="cet-insta-bio-link">
                  <a
                    href={"https://www.instagram.com/grandtheft/"}
                    target={"_blank"}
                    rel="noreferrer"
                  >
                    <Image
                      src={"/imgs/coachella/insta.png"}
                      alt={"insta"}
                      width="20"
                      height="20"
                    />
                  </a>
                </div>
              </div>
              <div className="resort-highlight-card">
                <img
                  src={"../../imgs/coachella/brandyn.jpeg"}
                  alt={"brandyn-burnette"}
                />
                <h4>&#x0002F;&#x0002F; Brandyn Burnette</h4>
                <div className="cet-insta-bio-link">
                  <a
                    href={"https://www.instagram.com/brandyn/"}
                    target={"_blank"}
                    rel="noreferrer"
                  >
                    <Image
                      src={"/imgs/coachella/insta.png"}
                      alt={"insta"}
                      width="20"
                      height="20"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="coachella-health-cont">
            <h3>Health Activations Presented by:</h3>
            <a
              href={"https://joinveza.io/"}
              target={"_blank"}
              rel={"noreferrer"}
            >
              <img
                src={"../../imgs/vone-hompage-assets/partners/veza.png"}
                alt={"veza"}
              />
            </a>
          </div>
          <div className="coachella-rooms-pic-cont">
            <div className="coachella-rooms-pic-cont-inner">
              <h3>Food Menus Curated By:</h3>
            </div>
            <div className="resort-highlights">
              <div className="resort-highlight-card">
                <img
                  src={"../../imgs/coachella/sam.png"}
                  alt={"Samantha de Silva"}
                />
                <h4>&#x0002F;&#x0002F; Samantha de Silva</h4>
                <p>
                  Samantha de Silva is an internationally acclaimed sustainable,
                  seasonal and sensory chef. Creating Intuitive, global cuisine
                  for the optimal experience of the culinary connoisseur with a
                  focus on overall health and well-being and a nod to indigenous
                  plant medicines.
                </p>
                <div className="insta-bio-link">
                  <a
                    href={"https://www.instagram.com/mssamanthasays/"}
                    target={"_blank"}
                    rel="noreferrer"
                  >
                    <Image
                      src={"/imgs/coachella/insta.png"}
                      alt={"insta"}
                      width="20"
                      height="20"
                    />
                  </a>
                </div>
              </div>
              <div className="resort-highlight-card">
                <img
                  src={"../../imgs/coachella/justin.png"}
                  alt={"justin sutherland"}
                />
                <h4>&#x0002F;&#x0002F; Justin Sutherland</h4>
                <p>
                  Justin is classically trained in French cuisine but returned
                  to his southern roots when he opened his own first restaurant,
                  Handsome Hog, in St. Paul MN. Infusing his classical training
                  with equally-classic ingredients from the south, Justin
                  elevates his pork-centric contemporary southern dishes to the
                  next-level.
                </p>
                <div className="insta-bio-link">
                  <a
                    href={"https://www.instagram.com/chefjustinsutherland/"}
                    target={"_blank"}
                    rel="noreferrer"
                  >
                    <Image
                      src={"/imgs/coachella/insta.png"}
                      alt={"insta"}
                      width="20"
                      height="20"
                    />
                  </a>
                </div>
              </div>
              <div className="resort-highlight-card">
                <img src={"../../imgs/coachella/joe.png"} alt={"vr-lobby"} />
                <h4>&#x0002F;&#x0002F; Joe Sasto</h4>
                <p>
                  A finalist on Top Chef Season 15 in Colorado, Joe Sasto found
                  his love for cooking as a child, spending time in the kitchen
                  with his mother. Chef Joe is outside of the "traditional"
                  restaurant, hosting private events, fine-dining dinner parties
                  and pasta classes as part of his pop-up series Tanto Si.
                </p>
                <div className="insta-bio-link">
                  <a
                    href={"https://www.instagram.com/chef.joe.sasto/"}
                    target={"_blank"}
                    rel="noreferrer"
                  >
                    <Image
                      src={"/imgs/coachella/insta.png"}
                      alt={"insta"}
                      width="20"
                      height="20"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="coachella-room-cont">
          <div className="coachella-room-intro">
            <h3>The Venue: Villa Royale, Palm Springs</h3>
            <p>
              Step into a transformative experience at the Villa Royale, one of
              Palm Spring's most coveted escapes, where old school will meet new
              school. We are merging the charming, eclectic ambiance of the
              classic Villa Royale with the cutting edge, boldness of Web3 to
              bridge the gap between digital and IRL.
              <br />
              <br />
              Our three-day desert getaway will immerse guests in vintage
              furnishings, stunning IRL &amp; digital artwork, along with
              unparalleled guest service. Guests will enjoy $50M+ worth of
              digital assets throughout our NFT Gallery, delectable eats from
              celebrity chefs, vibey beats from world-class DJs, engaging
              activations from recognized and rising contributors of the NFT /
              Web3 space, mesmerizing desert &amp; mountain views, an ETHer
              Sunday brunch and day party, and much more.
              <br />
              <br />
              This dreamy Provenance retreat will transport you to the golden
              age of the California silver screen while simultaneously
              introducing you to the new age of technology in extraordinary
              fashion. LFG.
            </p>
          </div>
          <div className="coachella-rooms-pic-cont">
            <div className="resort-highlights">
              <div className="resort-highlight-card">
                <img
                  src={"../../imgs/coachella/vr-sign.jpeg"}
                  alt={"vr-lobby"}
                />
                <h4>&#x0002F;&#x0002F; A Unique Boutique Hotel</h4>
              </div>
              <div className="resort-highlight-card">
                <img
                  src={"../../imgs/coachella/vr-pool-mountain.jpeg"}
                  alt={"vr-lobby"}
                />
                <h4>
                  &#x0002F;&#x0002F; Curated Specifically For the NFT Community
                </h4>
              </div>
              <div className="resort-highlight-card">
                <img
                  src={"../../imgs/coachella/vr-lobby.jpeg"}
                  alt={"vr-lobby"}
                />
                <h4>&#x0002F;&#x0002F; An All-Inclusive Experience</h4>
              </div>
            </div>
          </div>
        </div>
        <div className="room-options-cont">
          <div className="room-options-cont-inner">
            <Collapse defaultActiveKey={["1"]} onChange={callback}>
              <Panel header="The Degen Room: 1 Bedroom Suite" key="1">
                <div className="room-option-inner-cont">
                  <div className="room-option-left">
                    <ul>
                      <li>Available Bed Type: Queen</li>
                      <li>Sleeps 2</li>
                      <li>280 ft² to 380 ft²</li>
                    </ul>
                    <p>
                      A spirited retreat with a Queen bed. Located poolside and
                      offering picturesque mountain views.
                      <br />
                      <br />
                      <b>Package Includes:</b>
                    </p>
                    <ul>
                      <li>Accommodation for 2</li>
                      <li>Food curated by world-class chefs</li>
                      <li>All alchoholic &amp; non-alchoholic beverages</li>
                      <li>Transportation to and from the festival</li>
                      <li>VIP conceirge service for all guests</li>
                      <li>+4 invites for $ETHer Sunday party</li>
                      <li>
                        Access to onsite nurse to administer IV hydration &amp;
                        B12 shots
                      </li>
                      <li>GA or VIP coachella passes available upon request</li>
                    </ul>
                    <div className="price-cont">
                      <h5>Total Price: $7,500</h5>
                      <span
                        onClick={() => {
                          handleCheckOut(7500);
                        }}
                      >
                        Buy Now
                      </span>
                    </div>
                    <div className="pay-crypto">
                      <p>
                        <b>We also accept crypto</b> for more information please
                        contact us :{" "}
                        <Link href={"mailto:hello@vault721.io"}>
                          hello@vault721.io
                        </Link>
                      </p>
                    </div>
                    <div className="pay-crypto">
                      <p>
                        Have additional questions?
                        <br />
                        Give us a call:{" "}
                        <Link href={"tel:6104160461"}>610-416-0461</Link>
                      </p>
                    </div>
                  </div>
                  <div className="room-option-right">
                    <img
                      src={"../../imgs/coachella/vr-room-1.jpeg"}
                      alt={"room-1"}
                    />
                    <img
                      src={"../../imgs/coachella/vr-pool.jpeg"}
                      alt={"pool-1"}
                    />
                    <img
                      src={"../../imgs/coachella/vr-garden.jpeg"}
                      alt={"room-2"}
                    />
                    <img
                      src={"../../imgs/coachella/vr-room.jpeg"}
                      alt={"room-2"}
                    />
                  </div>
                </div>
              </Panel>
              <Panel header="The Wagmi Room: 1 Bedroom Suite" key="2">
                <div className="room-option-inner-cont">
                  <div className="room-option-left">
                    <ul>
                      <li>Available Bed Type: Queen or King</li>
                      <li>Sleeps 2</li>
                      <li>455 ft² to 655 ft²</li>
                    </ul>
                    <p>
                      Bright and chic Impala suites are a perfect option for
                      those looking for a little more space to unwind.
                      <br />
                      <br />
                      <b>Package Includes:</b>
                    </p>
                    <ul>
                      <li>Accommodation for 2</li>
                      <li>Food curated by world-class chefs</li>
                      <li>All alchoholic &amp; non-alchoholic beverages</li>
                      <li>Transportation to and from the festival</li>
                      <li>VIP conceirge service for all guests</li>
                      <li>+4 invites for $ETHer Sunday party</li>
                      <li>
                        Access to onsite nurse to administer IV hydration &amp;
                        B12 shots
                      </li>
                      <li>GA or VIP coachella passes available upon request</li>
                    </ul>
                    <div className="price-cont">
                      <h5>Total Price: $10,000</h5>
                      <span
                        onClick={() => {
                          handleCheckOut(10000);
                        }}
                      >
                        Buy Now
                      </span>
                    </div>
                    <div className="pay-crypto">
                      <p>
                        <b>We also accept crypto</b> for more information please
                        contact us :{" "}
                        <Link href={"mailto:hello@vault721.io"}>
                          hello@vault721.io
                        </Link>
                      </p>
                    </div>
                    <div className="pay-crypto">
                      <p>
                        Have additional questions?
                        <br />
                        Give us a call:{" "}
                        <Link href={"tel:6104160461"}>610-416-0461</Link>
                      </p>
                    </div>
                  </div>
                  <div className="room-option-right">
                    <img
                      src={"../../imgs/coachella/vr-bedroom-2.jpeg"}
                      alt={"room-1"}
                    />
                    <img
                      src={"../../imgs/coachella/vr-pool-lounge.jpeg"}
                      alt={"pool-1"}
                    />
                    <img
                      src={"../../imgs/coachella/vr-pool-mountain.jpeg"}
                      alt={"room-2"}
                    />
                    <img
                      src={"../../imgs/coachella/vr-hottub.jpeg"}
                      alt={"room-2"}
                    />
                  </div>
                </div>
              </Panel>
              <Panel header="The Blue Chip Room: 2 Bedroom Suite" key="3">
                <div className="room-option-inner-cont">
                  <div className="room-option-left">
                    <ul>
                      <li>Available Bed Type: Queen or King</li>
                      <li>Sleeps 4</li>
                      <li>625 ft² to 725ft²</li>
                    </ul>
                    <p>
                      Two Bedroom Impala features 1 king bed and 1 queen bed.
                      Perfect for small groups, these accommodate up to four
                      people with two sleeping rooms, a roomy lounge, and
                      private patio.
                      <br />
                      <br />
                      <b>Package Includes:</b>
                    </p>
                    <ul>
                      <li>Accommodation for 4</li>
                      <li>Food curated by world-class chefs</li>
                      <li>All alchoholic &amp; non-alchoholic beverages</li>
                      <li>Transportation to and from the festival</li>
                      <li>VIP conceirge service for all guests</li>
                      <li>+8 invites for $ETHer Sunday party</li>
                      <li>
                        Access to onsite nurse to administer IV hydration &amp;
                        B12 shots
                      </li>
                      <li>GA or VIP coachella passes available upon request</li>
                    </ul>
                    <div className="price-cont">
                      <h5>Total Price: $15,000</h5>
                      <span
                        onClick={() => {
                          handleCheckOut(15000);
                        }}
                      >
                        Buy Now
                      </span>
                    </div>
                    <div className="pay-crypto">
                      <p>
                        <b>We also accept crypto</b> for more information please
                        contact us :{" "}
                        <Link href={"mailto:hello@vault721.io"}>
                          hello@vault721.io
                        </Link>
                      </p>
                    </div>
                    <div className="pay-crypto">
                      <p>
                        Have additional questions?
                        <br />
                        Give us a call:{" "}
                        <Link href={"tel:6104160461"}>610-416-0461</Link>
                      </p>
                    </div>
                  </div>
                  <div className="room-option-right">
                    <img
                      src={"../../imgs/coachella/vr-room-3.jpeg"}
                      alt={"room-2"}
                    />
                    <img
                      src={"../../imgs/coachella/vr-pool-night.jpeg"}
                      alt={"room-1"}
                    />
                    <img
                      src={"../../imgs/coachella/vr-pool-mountain-2.jpeg"}
                      alt={"pool-1"}
                    />
                    <img
                      src={"../../imgs/coachella/vr-path.jpeg"}
                      alt={"room-2"}
                    />
                  </div>
                </div>
              </Panel>
            </Collapse>
          </div>
        </div>

        <div className="coachella-cont">
          <Modal
            key={clientSecret}
            className="payment-modal"
            title="Payment"
            visible={checkOutModalVisible}
            onCancel={() => {
              setCheckOutModalVisible(false);
              setSuccessMsgToggle(false);
            }}
            footer={false}
            closable={true}
          >
            {clientSecret && (
              <div className="card">
                <div className="card-body">
                  <div className="payment-card">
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
