import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"


export default function VonePastEvents(props) {

    gsap.registerPlugin(ScrollTrigger);
    
    useEffect(() => {
        if (window.innerWidth > 820) {
        gsap.fromTo('#past',
          {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-past',
              start: "top center",
              end: "center top",
              scrub: "true"
           }
          }
        );
        } else {
            gsap.fromTo('#past',
          {opacity: 0.5}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-past',
              autoAlpha: 0,
              y: 25,
              duration: 0.75,
              stagger: 0.25,
              scrub: "true"
           }
          }
        );
        }
     }, []);

    return (
        <div className='vOne-past' id="past">
            <div className='vOne-past-text-cont'>
                <h3>PAST EVENTS</h3>
                <p>
                <b>ECHT.ART: </b>
                 Together Vault-721 and E11EVEN Hotel and Residences brought together  a one of a kind NFT gallery valued at +$25M. Guests were be immersed in art, metaverse experiences, special performances and a live auction.
                </p>
            </div>
            <div className="vOne-vid-wrap">
                <div className='vOne-past-vid-cont'>
                    <iframe src="https://www.youtube.com/embed/hwykDw0OwMY?autoplay=1&mute=1&loop=1&color=white&controls=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1" frameBorder="0" controls="0"></iframe>
                </div>
            </div>
        </div>
    )
}