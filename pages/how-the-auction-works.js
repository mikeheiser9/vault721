import Head from 'next/head'; 
import Header from '../components/VoneHeader';
import VoneFooter from '../components/VoneFooter'
import Link from 'next/link';

export default function HowTheAuctionWorks(props) {
  return (
      <>
      <Head>
        <title>Vault721 | How the Auction Platform Works</title>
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
      <div className='htapw-cont'>
        <div className={'htapw-intro-cont'}>
            <div className='htapw-intro-cont-inner'>
                <img src='../../imgs/services/vault721-logo.png' alt='vault-721-logo' />
                <p> 
                Vault721's proprietary auction platform offers a turnkey solution for Web3 IRL events that are auctioning off NFTs. Our platform is mobile friendly and can handle live bids from attendees both in person, and in the metaverse.
                </p>
            </div>
        </div>
        <div className='htapw-body'>
            <div className='htapw-body-intro'>
                <h3>How it Works</h3>
            </div>
            <div className='htapw-body-inner'>
                <h4>Pre Event</h4>
                <ul>
                    <li>Load ETH into MetaMask Wallet</li>
                    <li>If you dont have ETH Sign up for a Coinbase account, deposit USD, and swap it to ETH</li>
                    <li>Still confused? <a href={'https://metamask.io/faqs/'} target={'_blank'} rel={"noreferrer"}>click here</a></li>
                    <li><a href={'https://apps.apple.com/us/app/metamask-blockchain-wallet/id1438144202'} target={'_blank'} rel={"noreferrer"}>Download</a> MetaMask on your phone</li>
                </ul>
            </div>
            <div className='htapw-body-inner'> 
                <h4>During Event</h4>
                <ul>
                    <li>Potential bidders can either visit the Vault721 <a href={'https://vault721.io'} target={'_blank'} rel={'noreferrer'}>website</a> and navigate to the current auction in progress. Or scan the QR code displayed below the piece of art they are interest in</li>
                    <li>Make sure you are using the MetaMask browser or another web3 browser if placing a bid</li>
                    <li>If you make a bid, be sure to check back frequently to make sure you were not outbid</li>
                </ul>
            </div>  
            <div className='htapw-body-inner'> 
                <h4>Post Event</h4>
                <ul>
                    <li>If the bidder wins the bid they will be prompted to claim their NFT after the owner accepts their bid</li>
                    <li>Once the bidder approves the transaction (in MetaMask) and claims their NFT the final approval will come from the Vault team as an extra layer of security</li>
                    <li>Once the transaction is approved by the Vault721 team you will see the NFT in your wallet and the amount you bid transfered to the tokens previous owner</li>
                </ul>
            </div>           
        </div>
      </div>
      <VoneFooter />
      </>
  );
}
