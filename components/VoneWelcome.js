import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrambleTextPlugin } from "gsap/dist/ScrambleTextPlugin";

gsap.registerPlugin(ScrambleTextPlugin);

export default function vOneWelcome() {
    
    const [ statusText, setStatusText ] = useState("")
    const [ emailError, setEmailError ] = useState("")
    const [ emailInput, setEmailInput ] = useState("")
    const [ validEmail, setValidEmail ] = useState(false)
    const emailMsg = useRef(null)

    const emailRegex = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/;

    useEffect(()=>{
        setValidEmail(emailRegex.test(emailInput))
      }, [emailInput])

    const vOneHead = useRef(null)
    const vOneHeadTwo = useRef(null)
    const vOneSubHead = useRef(null)
    const vOnePara = useRef(null)

    useEffect(() => {
        gsap.from(vOneHead.current, {color: '#000', duration: 10});
        gsap.from(vOneHeadTwo.current, {color: '#000', duration: 10});
        gsap.from(vOneSubHead.current, {color: '#000', duration: 10});
        gsap.from(vOnePara.current, {color: '#000', duration: 10});
        gsap.to(vOneHead.current, {duration: 5, scrambleText:{text:"VAULT", chars:"lowerCase", revealDelay:0.5, tweenLength:false, chars:"0x7a356aDEc"}})
        gsap.to(vOneHeadTwo.current, {duration: 5, scrambleText:{text:"721", chars:"lowerCase", revealDelay:0.5, tweenLength:false, chars:"0123456789"}})
    },[]);

    return (
        <div className='vOne-welcome-cont'>
            <div className='vOne-welcome-half'>
            <div className='vOne-welcome-text-wrap'>
                <h1 ref={vOneHead}></h1>
                <h1 ref={vOneHeadTwo} style={{fontWeight:100}}></h1>
            </div>
            <div className='vOne-subhead'>
                <h2 ref={vOneSubHead}>Subheaing Here</h2>
            </div>
            <div className='vOne-about-hero'>
                <p ref={vOnePara}>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus tellus lectus, gravida in ipsum eu, ornare euismod mauris. Morbi quis sodales mi. Quisque non hendrerit libero.</p>
            </div>
            <div className='vOne-welcome-signup'>
            <h3>Get Event Updates!</h3>
             <form action="https://vault721.us20.list-manage.com/subscribe/post" method='POST'>
             <input type="hidden" name="u" value="3d36402b48706ce28b9fc8d89" />
            <input type="hidden" name="id" value="253c887209" />
              <div className='vOne-form-inner-cont'>
               <div className={'vOne-contact-input'}>
                    <input onChange={(e)=>{
                        setStatusText("")
                        setEmailInput(e.target.value)
                        if (emailRegex.test(emailInput)) {
                        setEmailError('')
                        document.querySelector('#email').classList.remove('error-field')
                        }
                        }}
                        onBlur={()=>{
                        if (!validEmail) {
                            setEmailError('Please enter a valid email address.');
                            document.querySelector('#email').classList.add('error-field');
                        } else {
                            setEmailError('')
                            document.querySelector('#email').classList.remove('error-field')
                        }
                        }}
                        maxLength={50} 
                        value={emailInput} 
                        id="email" 
                        name="MERGE0"
                        type="text"
                        autoComplete="email" 
                        required placeholder={"Email Address"}
                        />
                        <span ref={emailMsg}>{emailError}</span>
                    </div>

                    <button disabled={!validEmail} type="submit" className={`vOne-primary-btn ${!validEmail ? 'vOne-inactive' : ''}`}>
                    <p>Subscribe</p>
                    </button>

                    </div>
                 </form>
            </div>
            </div>
            <div className='vOne-welcome-half vOne-welcome-half-right'>
                <img src={'../../imgs/vone-hompage-assets/placeholder.png'} alt={'placeholder'} />
            </div>
        </div>
    )
}