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
                <b>Miami Boat Week: </b>
                 During Miami Boat Week, Vault721 hosted a private, invite only NFT art gallery at a waterfront estate located on sunset island 4. We also concurrently hosted the event on a Yacht built in the CryptoVoxels Metaverse.
                </p>
            </div>
            <div className="vOne-vid-wrap">
                <div className='vOne-past-vid-cont'>
                    <iframe width="560" height="315" src="https://www.youtube.com/embed/2YwoMBT9Q2c?autoplay=1&mute=1&loop=1&color=white&controls=0&modestbranding=1&playsinline=1&rel=0&enablejsapi=1" frameborder="0" controls="0"></iframe>
                </div>
            </div>
        </div>
    )
}