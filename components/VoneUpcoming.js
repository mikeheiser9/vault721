import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";


export default function VoneUpcoming() {
    gsap.registerPlugin(ScrollTrigger);
    
    return (
        <div className="vOne-upcoming-cont" id={"wunna"}>
            <div className="vOne-upcoming-inner vOne-upcoming-inner-left">
                <h2>Vault721 Presents:<br />Bored Apes Yacht Rock Revue</h2>
                <h4>@ Miami Yacht Week</h4>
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