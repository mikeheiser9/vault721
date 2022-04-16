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
        // {
        //     url: '/imgs/vone-hompage-assets/sponsors/CryptoChimpzLogo.png',
        //     alt: 'CryptoChimps',
        //     width: '140px'
        // },
        {
            url: '/imgs/vone-hompage-assets/partners/eleven-residences.png',
            alt: 'e11even-residences',
            width: '190px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/xlogo.png',
            alt: 'xlogo',
            width: '120px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/brokeboyz.png',
            alt: 'brokeboyz',
            width: '140px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/abhs.png',
            alt: 'angel baby hit squad',
            width: '250px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/clay-friends.png',
            alt: 'clay friends',
            width: '200px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/maison-marcel.png',
            alt: 'marcel-wine',
            width: '200px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/Lyres-logo.png',
            alt: 'lyres-logo',
            width: '250px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/luxury-business-jets.png',
            alt: 'Luxury Business Jets',
            width: '350px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/flex.png',
            alt: 'flex',
            width: '200px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/loveless.png',
            alt: 'loveless',
            width: '250px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/decrypt.png',
            alt: 'decrypt',
            width: '250px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/meta-mansions.png',
            alt: 'meta mansions',
            width: '250px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/suntory.png',
            alt: 'suntory',
            width: '250px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/flow.png',
            alt: 'flow',
            width: '220px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/gem.png',
            alt: 'gem',
            width: '200px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/soto.png',
            alt: 'soto',
            width: '220px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/haku-vodka.png',
            alt: 'haku',
            width: '220px'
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
