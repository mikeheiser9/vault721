import BaseSoldNftCardComponent from "./BaseNftCardComponent"

export default function VonePastEvents(props) {
    return (
        <div className='vOne-past'>
            <div className='vOne-past-text-cont'>
                <h3>ECHT.ART</h3>
                <p>
                Together Vault-721 and E11EVEN Hotel and Residences brought together  a one of a kind NFT gallery valued at +$25M. Guests were be immersed in art, metaverse experiences, special performances and a live auction.
                </p>
            </div>
            <div className="vOne-vid-wrap">
                <div className='vOne-past-vid-cont'>
                    <iframe src="https://www.youtube.com/embed/hwykDw0OwMY?autoplay=1&mute=1&loop=1&color=white&controls=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1" frameBorder="0" controls="0"></iframe>
                </div>
            </div>
            <div className="vOne-art-sold">
                <div>
                    <h3>Pieces Sold</h3>
                </div>
                <div className="vOne-art-sold-card-cont">
                    {
                    props.featuredDummyData.map(nft => {
                        {console.log(nft.url)} 

                        return (
                            <BaseSoldNftCardComponent
                                url={nft.url}
                                alt={nft.alt}
                                listPrice={nft.listPrice}
                                dollars={nft.dollars}
                                collection={nft.collection}
                                floor={nft.floor}
                                key={nft.alt}
                            />
                        )
                    })
                    }
                </div>
            </div>
        </div>
    )
}