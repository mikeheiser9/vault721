import { useState, useEffect } from 'react'
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export default function VoneSponsors() {
    gsap.registerPlugin(ScrollTrigger);

    useEffect(() => {
        if (window.innerWidth >= 820) {
        gsap.fromTo('#sponsors',
          {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-upcoming-sponsors',
              start: "top center",
              end: "center top",
              scrub: "true"
           }
          }
        );
        } else {
            gsap.fromTo('#sponsors',
          {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-upcoming-sponsors',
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

     const sponsors = [
        {
            url: '/imgs/vone-hompage-assets/sponsors/CryptoChimpzLogo.png',
            alt: 'CryptoChimps',
            width: '140px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/e11even-white.png',
            alt: 'e11even-vodka',
            width: '170px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/azimut.png',
            alt: 'azimut',
            width: '190px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/fever-tree.png',
            alt: 'fever-tree',
            width: '190px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/egt.png',
            alt: 'elon-goat-token',
            width: '120px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/xlogo.png',
            alt: 'xlogo',
            width: '120px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/blackdove.png',
            alt: 'blackdove',
            width: '140px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/brokeboyz.png',
            alt: 'brokeboyz',
            width: '140px'
        }
    ]

    return (
        <div className="vOne-upcoming-sponsors" id={'sponsors'}>
            <div className="vous-head">
                <h3>SPONSORS</h3>
            </div>
            <div className="vOne-sponsor-wrap">
                {
                    sponsors.map(spon => {
                        return (
                            <div className='vOne-sponsor-img-cont' key={spon.alt}>
                                <img src={spon.url} alt={spon.alt} style={{width: spon.width}}/>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}