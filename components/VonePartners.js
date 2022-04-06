import { useState, useEffect } from 'react'
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

export default function VonePartners() {

    gsap.registerPlugin(ScrollTrigger);
    
    useEffect(() => {
        if (window.innerWidth > 820) {
        gsap.fromTo('#partners',
          {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-partners',
              start: "top center",
              end: "center top",
              scrub: "true"
           }
          }
        );
        } else {
            gsap.fromTo('#partners',
            {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.vOne-partners',
              autoAlpha: 0,
              y: 5,
              duration: 0.75,
              stagger: 0.25,
              scrub: "true",
           }
          }
        );
        }
     }, []);
    
    const partners = [
        {
            url: '/imgs/vone-hompage-assets/partners/jordan-white.png',
            alt: 'jordan-winery',
            width: '190px'
        },
        {
            url: '/imgs/vone-hompage-assets/sponsors/brokeboyz.png',
            alt: 'brokeboyz',
            width: '190px'
        },
        {
            url: '/imgs/vone-hompage-assets/partners/eleven-residences.png',
            alt: 'e11even-residences',
            width: '190px'
        },
        {
            url: '/imgs/vone-hompage-assets/partners/veza.png',
            alt: 'veza',
            width: '190px'
        }
    ]
    
    return (
        <div className='vOne-partners' id='partners'>
            <div className='vOne-partner-header'>
                <h3>Our Partners</h3>
            </div>
            <div className='vOne-partner-wrap'>
            {
                partners.map(part => {
                    return (
                        <div className='vOne-partner-img-cont' key={part.alt}>
                            <img src={part.url} alt={part.alt} style={{width: part.width}}/>
                        </div>
                    )
                })
            } 
            </div>
        </div>
    )
}