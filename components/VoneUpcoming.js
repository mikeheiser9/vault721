import { useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Link from "next/link";


export default function VoneUpcoming() {
    gsap.registerPlugin(ScrollTrigger);

    const scrollToEmail = () => {
        document.getElementById('email').scrollIntoView({block: 'center', inline: 'center', behavior: 'smooth'});
    }
    
    useEffect(() => {
        if (window.innerWidth >= 820) {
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
        } else {
            gsap.fromTo('#upcoming',
          {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-upcoming-cont',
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
        <div className="vOne-upcoming-cont" id={"upcoming"}>
            <div className="vOne-upcoming-inner vOne-upcoming-inner-left">
                {/* <img src={'../imgs/vone-hompage-assets/jimmy.png'} alt={'jimmy-logo'} /> */}
                <h2>Vault721 Presents:<br />Off the chain Miami</h2>
                <h4>NFT Miami x Bitcoin Week</h4>
                <h4>April 1 - 7</h4>
                <button className={"vOne-upcoming-btn-primary"}><Link href={'/events/off-the-chain-miami'}><p>Learn More</p></Link></button>
            </div>
            <div className="vOne-upcoming-inner vOne-upcoming-inner-right">
                <h2>Vault721 Presents:<br />Coachella NFT Takeover</h2>
                <h4>Coachella Weekend 1</h4>
                <h4>April 15 - 18</h4>
                <button className={"vOne-upcoming-btn-primary"}><Link href={'/coachella-vault721'}><p>Learn More</p></Link></button>
                {/* <h2>Get Event Updates</h2>
                <p>Join our mailing list for the latest Vault721 event schedule and stay in the know about the best and most exclusive IRL NFT events all over the world.</p>
                <button className={"vOne-upcoming-btn-primary"} onClick={scrollToEmail}><p>Join mailing list</p></button> */}
            </div>
        </div>  
    )
}

