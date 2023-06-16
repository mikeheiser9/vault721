import { useState, useEffect } from 'react'
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/dist/ScrollTrigger"

export default function Featured() {

    // gsap.registerPlugin(ScrollTrigger);
    
    // useEffect(() => {
    //  }, []);
    
    const featured = [
        {
            url: '/imgs/featured/decrypt.png',
            alt: 'decrypt',
            width: '190px'
        },
        {
            url: '/imgs/featured/coinpedia.png',
            alt: 'coinpedia',
            width: '190px'
        },
        {
            url: '/imgs/featured/hypebeast.png',
            alt: 'hypebeast',
            width: '190px'
        },
        {
            url: '/imgs/featured/entrepenuer.png',
            alt: 'entrepenuer magazine',
            width: '190px'
        }
    ]
    
    return (
        <div className='vOne-partners' id='partners'>
            <div className='feat-header'>
                <h3>Featured In</h3>
            </div>
            <div className='feat-wrap'>
            {
                featured.map(feat => {
                    return (
                        <div className='vOne-partner-img-cont' key={feat.alt}>
                            <img src={feat.url} alt={feat.alt} style={{width: feat.width}}/>
                        </div>
                    )
                })
            } 
            </div>
        </div>
    )
}