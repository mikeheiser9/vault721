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
                <h2>Organika Vodka &amp; Vault721 Present:<br />A Live NFT Installation</h2>
                <h4>Formula 1: Miami Grand Prix</h4>
                <h4>May 6 - 9</h4>
                <button className={"vOne-upcoming-btn-primary"}><Link href={'/events/organika-vodka-x-miami-grand-prix'}><p>Learn More</p></Link></button>
            </div>
            <div className="vOne-upcoming-inner vOne-upcoming-inner-right">
                <h2>Get Event Updates</h2>
                <p>Join our mailing list for the latest Vault721 event schedule and stay in the know about the best and most exclusive IRL NFT events all over the world.</p>
                <button className={"vOne-upcoming-btn-primary"} onClick={scrollToEmail}><p>Join mailing list</p></button>
            </div>
        </div>  
    )
}

