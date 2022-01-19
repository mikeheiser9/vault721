import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";


export default function VoneUpcoming() {
    gsap.registerPlugin(ScrollTrigger);
    
    // useEffect(() => {
    //     gsap.fromTo('#wunna',
    //       {opacity: 0}, {opacity: 1,
    //        scrollTrigger: {
    //           trigger: '.vOne-upcoming-cont',
    //           start: "top center",
    //           end: "center top",
    //        }
    //       }
    //     );
    //  }, []);

    return (
        <div className='vOne-upcoming-cont' id={'wunna'}>
            <div className='vOne-upcoming-inner vOne-upcoming-inner-left'>
                <h2>Vault721 Gallery at<br />Miami Yacht Week</h2>
                <h4>Feb 19, 2022</h4>
            </div>
            <div className='vOne-upcoming-inner vOne-upcoming-inner-right'>
                <h2>View NFTs</h2>
                <p>We partner with top artists, athletes, brands, & creators to bring ultra-exclusive works to the digital future.</p>
                <button className={'vOne-upcoming-btn-primary'}><p>View Art</p></button>
            </div>
        </div>
    )
}