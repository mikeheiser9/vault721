import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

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
        if (lpHead.current) lpHead.current.textContent = 'VAULT';
        if (lpHeadTwo.current) lpHeadTwo.current.textContent = '721';
        gsap.fromTo(
          [lpHead.current, lpHeadTwo.current],
          { opacity: 0 },
          { opacity: 1, duration: 1.2, stagger: 0.15 }
        );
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