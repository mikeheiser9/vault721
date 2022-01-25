import { useState, useEffect } from 'react'

export default function VonePartners() {
    
    const partners = [
        {
            url: '/imgs/vone-hompage-assets/partners/jordan-white.png',
            alt: 'e11even residences',
            width: '190px'
        },
        {
            url: '/imgs/vone-hompage-assets/partners/nft-white.png',
            alt: '@nft',
            width: '140px'
        },
        {
            url: '/imgs/vone-hompage-assets/partners/eleven-residences.png',
            alt: 'e11even residences',
            width: '190px'
        }
    ]
    
    return (
        <div className='vOne-partners'>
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