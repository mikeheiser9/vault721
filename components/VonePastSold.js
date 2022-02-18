import { useEffect, useRef } from "react"
import BaseSoldNftCardComponent from "./BaseNftCardComponent"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"


export default function     VonePastSold(props) {

    gsap.registerPlugin(ScrollTrigger);
    
    useEffect(() => {
        if (window.innerWidth > 820) {
        gsap.fromTo('#sold',
          {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-art-sold',
              start: "top center",
              end: "center top",
              scrub: "true"
           }
          }
        );
        } else {
        gsap.fromTo('#sold',
          {opacity: 0.5}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-art-sold',
              autoAlpha: 0,
              y: 25,
              duration: 0.75,
              stagger: 0.25,
              scrub: "true",
           }
          }
        );
        }
     }, []);

    return (
            <div className="vOne-art-sold" id="sold">
                <div>
                    <h3>PREVIOUS SALES</h3>
                </div>
                <div className="vOne-art-sold-card-cont">
                    {
                    props.featuredDummyData.map(nft => {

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
    )
}