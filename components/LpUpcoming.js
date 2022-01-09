import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";


export default function LpUpcoming() {
    gsap.registerPlugin(ScrollTrigger);
    
    useEffect(() => {
        gsap.fromTo('#wunna',
          {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.lp-upcoming-cont',
              start: "top center",
              end: "center top",
           }
          }
        );
     }, []);

    return (
        <div className='lp-upcoming-cont' id={'wunna'}>
            <div className='lp-upcoming-wrap'>
                <div className='lp-upcoming-head'>
                    <h3>Upcoming <span>Events</span></h3>
                </div>
                <div className='lp-upcoming-subhead'>
                    <h4>Miami Yacht Week</h4>
                    <h5><span style={{"fontWeight": 300}}>When:</span> Saturday February 19th</h5>
                    <h5><span style={{"fontWeight": 300}}>Venue:</span> To be announced</h5>
                </div>
            </div>
        </div>
    )
}