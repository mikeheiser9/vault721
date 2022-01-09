import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrambleTextPlugin } from "gsap/dist/ScrambleTextPlugin";

gsap.registerPlugin(ScrambleTextPlugin);

export default function LpWelcome() {
    const lpHead = useRef(null)
    const lpHeadTwo = useRef(null)
    const lpSubHead =useRef(null)
    const lpArrow = useRef(null)
    const lpArrowTwo = useRef(null)

    useEffect(() => {
        gsap.from(lpHead.current, {color: '#000', duration: 10});
        gsap.from(lpHeadTwo.current, {color: '#000', duration: 10});
        gsap.from(lpSubHead.current, {color: '#000', duration: 10});
        gsap.from(lpArrow.current, {background: '#000', duration: 10});
        gsap.from(lpArrowTwo.current, {background: '#000', duration: 10});
        gsap.to(lpHead.current, {duration: 5, scrambleText:{text:"VAULT", chars:"lowerCase", revealDelay:0.5, tweenLength:false, chars:"0x7a356aDEc"}})
        gsap.to(lpHeadTwo.current, {duration: 5, scrambleText:{text:"721", chars:"lowerCase", revealDelay:0.5, tweenLength:false, chars:"0123456789"}})
    },[]);

    return (
        <div className='lp-welcome-cont'>
            <div className='lp-welcome-text-wrap'>
                <h1 ref={lpHead}></h1>
                <h1 ref={lpHeadTwo} style={{fontWeight:100}}></h1>
            </div>
            <div className='lp-subhead'>
                <h2 ref={lpSubHead}>Live, curated NFT art galleries and events</h2>
            </div>
            <div className='lp-arrow-dwn' >
                <span ref={lpArrow}></span>
                <span ref={lpArrowTwo}></span>
            </div>
        </div>
    )
}