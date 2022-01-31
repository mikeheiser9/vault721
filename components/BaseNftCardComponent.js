import { useState, useEffect } from 'react'
import mime from 'mime';


export default function BaseSoldNftCardComponent(props) {
    return (
        <div className='vOne-feat-card-cont'>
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
                {
                    mime.getType(props.url) === 'video/mp4' || mime.getType(props.url) === 'video/mov' ? 
                    <div className='vOne-vid-cont'>
                        <video src={props.url} type={'video/mp4'} autoPlay muted loop />
                    </div>
                    :  
                    <div className='vOne-img-cont'>
                        <img src={props.url} alt={props.alt} />
                    </div>
                }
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