import { useState, useEffect } from 'react'

export default function BaseSoldNftCardComponent(props) {
    return (
        <div className='vOne-feat-card-cont'>
            {console.log(props)}
            <div className='vOne-feat-card-top-data'>
                <div className='ftl'>
                    <span>Winning Bid:</span>
                </div>
                <div className='ftr'>
                <span>{props.listPrice}</span>
                <span>
                    {
                        props.dollars === null ? "(Not For Sale)" : props.dollars
                    }
                </span>
                </div>
            </div>
            <div className='vOne-feat-card'>
                <div className='vOne-img-cont'>
                    <img src={props.url} alt={props.alt} />
                </div>
                <div className='vOne-collection-info'>
                 <h5>{props.collection}</h5>
                </div>
                <div className='vOne-collection-floor'>
                 <h6>Collection Floor</h6>
                 <h6>{props.floor}</h6>
                </div>
            </div>
        </div>
    )
}