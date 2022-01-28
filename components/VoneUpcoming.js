import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";


export default function VoneUpcoming() {
    gsap.registerPlugin(ScrollTrigger);
    
    // useEffect(() => {
    //     gsap.fromTo("#wunna",
    //       {opacity: 0}, {opacity: 1,
    //        scrollTrigger: {
    //           trigger: ".vOne-upcoming-cont",
    //           start: "top center",
    //           end: "center top",
    //        }
    //       }
    //     );
    //  }, []);

    return (
        <div className="vOne-upcoming-cont" id={"wunna"}>
            <div className="vOne-upcoming-inner vOne-upcoming-inner-left">
                <h2>Vault 721 presents Bored Ape"s Yacht Rock Revue</h2>
                <h4>At Miami Yacht Week</h4>
                <h4>Feb 19, 2022</h4>
            </div>
            <div className="vOne-upcoming-inner vOne-upcoming-inner-right">
                <h2>Get Event Updates</h2>
                <p>Join our mailing list for the latest Vault721 event schedule and stay in the know about the best and most exclusive IRL NFT events all over the world.</p>
                <button className={"vOne-upcoming-btn-primary"}><p>Join mailing list</p></button>
            </div>
        </div>
    )
}