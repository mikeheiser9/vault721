import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";


export default function VoneUpcoming() {
    gsap.registerPlugin(ScrollTrigger);
    
    useEffect(() => {
        gsap.fromTo('#upcoming',
          {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-upcoming-cont',
              start: "top center",
              end: "center top",
              scrub: "true"
           }
          }
        );
     }, []);
    
    return (
        <div className="vOne-upcoming-cont" id={"upcoming"}>
            <div className="vOne-upcoming-inner vOne-upcoming-inner-left">
                <img src={'../imgs/vone-hompage-assets/jimmy.png'} alt={'jimmy-logo'} />
                <h2>Vault721 Presents:<br />Bored Apes Yacht Rock Revue</h2>
                <h4>@ Miami Yacht Week</h4>
                <h4>Feb 19, 2022</h4>
            </div>
            <div className="vOne-upcoming-inner vOne-upcoming-inner-right">
                <h2>Get Event Updates</h2>
                <p>Join our mailing list for the latest Vault721 event schedule and stay in the know about the best and most exclusive IRL NFT events all over the world.</p>
                <button className={"vOne-upcoming-btn-primary"} onClick={()=>window.scrollBy(0,-300)}><p>Join mailing list</p></button>
            </div>
        </div>
    )
}