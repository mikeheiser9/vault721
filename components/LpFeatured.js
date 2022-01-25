import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const featuredData = 
[
    {
        url: '/imgs/nft-art/petey.png',
        alt: 'BAYC8731',
        listPrice: "NFS",
        dollars: null,
        collection: 'BAYC8731'
    },
    {
        url: '/imgs/nft-art/rock15.png',
        alt: 'Genesis Rock 15',
        listPrice: "300eth",
        dollars: "$945,216",
        collection: "Gensis Rock 15"
    },
    {
        url: '/imgs/nft-art/mutant-petey.png',
        alt: 'MAYC23824',
        listPrice: "11.48eth",
        dollars: '$35,543',
        collection: 'MAYC23824'
    }
];

export default function LpFeatured() {

    gsap.registerPlugin(ScrollTrigger);

    useEffect(() => {
        gsap.fromTo('#thugger',
          {opacity: 0}, {opacity: 1,
           scrollTrigger: {
              trigger: '.lp-feat-head',
              start: "top center",
              end: "bottom center",
           }
          }
        );
     }, []);

    return (
        <div className='lp-feat-head' id={'thugger'}>
            <div className='lp-feat-head-wrap'>
            <h4>Featured Art</h4>
            <div className='lp-feat-art-cont'>
                {
                    featuredData.map(feat =>
                        <div className='lp-feat-card-cont' key={feat.alt}>
                            <div className='lp-feat-card-top-data'>
                                <div className='ftl'>
                                    <span>List Price:</span> 
                                    <span>{feat.listPrice}</span>
                                </div>
                                <div className='ftr'>
                                    {
                                        feat.dollars === null ? "(Not For Sale)" : feat.dollars
                                    }
                                </div>
                            </div>
                            <div className='lp-feat-card'>
                                <div className='lp-img-cont'>
                                    <img src={feat.url} alt={feat.alt} />
                                </div>
                                <div className='lp-collection-info'>
                                    <h5>{feat.collection}</h5>
                                </div>
                            </div>
                        </div>
                    )
                }
            </div>
         </div>
    
        </div>
    )
}