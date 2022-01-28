import { useEffect, useRef, useState } from 'react'
import gsap, {Linear} from "gsap";
import { ScrambleTextPlugin } from "gsap/dist/ScrambleTextPlugin";

gsap.registerPlugin(ScrambleTextPlugin);

export default function VoneWelcome() {
    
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

    const iconOne = useRef(null)
    const iconTwo = useRef(null)
    const iconThree = useRef(null)
    const iconFour = useRef(null)
    const iconFive = useRef(null)

    useEffect(() => {
        gsap.from(vOneHead.current, {color: '#000', duration: 10});
        gsap.from(vOneHeadTwo.current, {color: '#000', duration: 10});
        gsap.from(vOneSubHead.current, {color: '#000', duration: 10});
        gsap.from(vOnePara.current, {color: '#000', duration: 10});
        gsap.to(vOneHead.current, {duration: 5, scrambleText:{text:"VAULT", chars:"lowerCase", revealDelay:0.5, tweenLength:false, chars:"0x7a356aDEc"}})
        gsap.to(vOneHeadTwo.current, {duration: 5, scrambleText:{text:"721", chars:"lowerCase", revealDelay:0.5, tweenLength:false, chars:"0123456789"}})
    },[]);

    useEffect(() => {
    // Randomly place icons in container one
    let iconOneArr = iconOne.current.getElementsByTagName('img');
        for (let i = 0; i < iconOneArr.length; i++) {
            let canvasHeight = iconOne.current.clientHeight;
            let y = Math.floor(Math.random() * (canvasHeight + 1)) + 1;
            let eachIcon = iconOneArr[i];
            eachIcon.style.marginTop = y+"px";
        };
    // End random placement animations icon cont 1


    // Start animate icon container 1
    let iconOneAni = iconOne.current.cloneNode(true);
    var d = iconOne.current.clientWidth;
    iconOne.current.style.width = d
    iconOne.current.parentNode.append(iconOneAni);
    let r = 8;
    let adjustJank = 5;
    let t = d/r;

    gsap.to( 
      iconOne.current.parentNode, 
      t,  // our calculated time
      {
        x: "-"+(d+adjustJank), 
        ease: Linear.easeNone,
        repeat: -1,
        }
    );
    //End animation icon cont 1
      

    // Randomly place icons in container two
    let iconTwoArr = iconTwo.current.getElementsByTagName('img');
    for (let i = 0; i < iconTwoArr.length; i++) {
      let canvasHeightTwo = iconTwo.current.clientHeight;
      let yTwo = Math.floor(Math.random() * (canvasHeightTwo + 1)) + 1;
      let eachIconTwo = iconTwoArr[i];
      eachIconTwo.style.marginTop = yTwo+"px";
      eachIconTwo.style.position = 'relative';
    };
    // End placement icon cont 2
     // Start animate icon container 2
     let iconTwoAni = iconTwo.current.cloneNode(true);
     var dTwo = iconTwo.current.clientWidth;
     iconTwo.current.style.width = d
     iconTwo.current.parentNode.prepend(iconTwoAni);
     let rTwo = 4;
     let tTwo = dTwo/rTwo;
 
     gsap.to( 
       iconTwo.current.parentNode, 
       tTwo,  // our calculated time
        {
         x: dTwo+adjustJank, 
         ease: Linear.easeNone,
         repeat: -1,
         }
     );
     //End animation icon cont 2

    // Randomly place icons in container three
    let iconThreeArr = iconThree.current.getElementsByTagName('img');
    for (let i = 0; i < iconThreeArr.length; i++) {
      let canvasHeight = iconThree.current.clientHeight;
      let y = Math.floor(Math.random() * (canvasHeight + 1)) + 1;
      let eachIcon = iconThreeArr[i];
      eachIcon.style.marginTop = y+"px";
      eachIcon.style.position = 'relative';
    };
    //End random placement icon cont 3
    
    // Start animate icon container 3
    let iconThreeAni = iconThree.current.cloneNode(true);
    var dThree = iconThree.current.clientWidth;
    iconThree.current.style.width = d
    iconThree.current.parentNode.append(iconThreeAni);
    let rThree = 2;
    let tThree = dThree/rThree;

    gsap.to( 
      iconThree.current.parentNode, 
      tThree,  // our calculated time
      {
        x: "-"+(dThree+adjustJank), 
        ease: Linear.easeNone,
        repeat: -1,
        }
    );
    //End animation icon cont 3

    // Randomly place icons in container four
    let iconFourArr = iconFour.current.getElementsByTagName('img');
    for (let i = 0; i < iconFourArr.length; i++) {
      let canvasHeight = iconFour.current.clientHeight;
      let y = Math.floor(Math.random() * (canvasHeight + 1)) + 1;
      let eachIcon = iconFourArr[i];
      eachIcon.style.marginTop = y+"px";
      eachIcon.style.position = 'relative';
    };
    // End random placed icons cont 4
     // Start animate icon container 4
     let iconFourAni = iconFour.current.cloneNode(true);
     var dFour = iconFour.current.clientWidth;
     iconFour.current.style.width = d
     iconFour.current.parentNode.prepend(iconFourAni);
     let rFour = 6;
     let tFour = dFour/rFour;
 
     gsap.to( 
       iconFour.current.parentNode, 
       tFour,  // our calculated time
        {
         x: dFour+adjustJank, 
         ease: Linear.easeNone,
         repeat: -1,
         }
     );
     //End animation icon cont 4

    // Randomly place icons in container 5
    let iconFiveArr = iconFive.current.getElementsByTagName('img');
    for (let i = 0; i < iconFiveArr.length; i++) {
      let canvasHeight = iconFive.current.clientHeight;
      let y = Math.floor(Math.random() * (canvasHeight + 1)) + 1;
      let eachIcon = iconFiveArr[i];
      eachIcon.style.marginTop = y+"px";
      eachIcon.style.position = 'relative';
    };
    // End random place container 5

    // Start animate icon container 5
    let iconFiveAni = iconFive.current.cloneNode(true);
    var dFive = iconFive.current.clientWidth;
    iconFive.current.style.width = d
    iconFive.current.parentNode.append(iconFiveAni);
    let rFive = 3;
    let tFive = dFive/rFive;

    gsap.to( 
      iconFive.current.parentNode, 
      tFive,  // our calculated time
      {
        x: "-"+(dFive+adjustJank), 
        ease: Linear.easeNone,
        repeat: -1,
        }
    );
    },[])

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
                <div className={"icon-wrapper"}>
                <div className={"icon-cont-1"} ref={iconOne}>
                    <img src={'https://lh3.googleusercontent.com/cEpUaNBsoNFE6MwGid4Ygd_FXsimC8ao22F-npkt8XoHdtnanxc58mo15ydQ3Jj774A4GbYHVu2Apn4blk8S-C-aaqw15H9fhVnzfg=w600'} alt={'bayc8731'} />
                    <img src={'https://lh3.googleusercontent.com/R98dZYxLKHCiiQiwaani2ylXQU3N7teGXk1FLeHsf3YSzrBWlsNsnwx6p-_IySk21o4VwHfqdMHPKErMoxJ21mC3B1a9bE6cjprF3A=w600'} alt={'b-block2862'} />
                </div>
                </div>
                <div className={"icon-wrapper-2"}>
                <div className={"icon-cont-2"} ref={iconTwo}>
                    <img src={'https://lh3.googleusercontent.com/c6ittNY7195H7fy2y3i1XpdW7TeKe3bEgdobq5ciwF1_B9GKOYdm65diLmwL94RYayByHZDUwS1FXvjNQ0QAwxEI3u4Bz98BO37zRw=w600'} alt={'doodle300'} />
                    <img src={'https://lh3.googleusercontent.com/hjya34TP6lnVtO817ZIhLQK3ekNNrNbAypwrLzyyKoV6d8p8rWa2iXXR4JK8KPfOco5vGAC2mzIwDNeM1klKE_O3Nuo1GGDYtdT9L_E=w600'} alt={'mayc2463'} />
                
                </div>
                </div>
                <div className={"icon-wrapper-3"}>
                <div className={"icon-cont-3"} ref={iconThree}>
                    <img src={'https://lh3.googleusercontent.com/9O9kXE6ZGHHlrOB0spKjQ7gMuN3x_YcyIVccA5ROng54tIw7I2IEk0dNxi7akhcloIzf9C8u_p7U5AuzEEZYHaT5QABsp48aSfLm=w600'} alt={'cryptomories8824'} />
                    <img src={'https://lh3.googleusercontent.com/207jlT1CwruksK4i6Z4pFVi62sK4QN4Iu9heJMsQq9eROz0-CtDH-yhy7-WkjYYTK52x0R6OLyZnAwfi7fIxXyH59FlE8gQQOsBahA=w600'} alt={'b-block1818'} />
                </div>
                </div>
                <div className={"icon-wrapper-4"}>
                <div className={"icon-cont-4"} ref={iconFour}>
                    <img src={'https://lh3.googleusercontent.com/H39IT0ekDV0ZeDyRs8dRUyqdCnWiHGEmg0PXcP0jAskG5k-wNQVlEEH9Mft6clyn_kfR71G1Ou6FetzhsY0YNG3ggyYw5Jobp3P_jA=w600'} alt={'bayc9797'} />
                    <img src={'https://lh3.googleusercontent.com/b-eoYwF_Efuye3TXmcfvy788ZOujESIH189lfq1X7P4gWaopM3PqvH5SZaz9837-2fYs5TpKt8izYFvESUL2cs9cQR-AfWW60y3x2w=w600'} alt={'mayc29595'} />
                    <img src={'https://lh3.googleusercontent.com/gS-OaDkth7OdoCaybkJIBFJ122l2HOUhR73GEnWkTZsi2pr8RiVeu_R6S9xH1XHs6bg_l_vRL5I-Naontwmh3JQ06zyb4suujRKH5g=w600'} alt={'coolcat8714'} />
                </div>
                </div>
                <div className={"icon-wrapper-5"}>
                <div className={"icon-cont-5"} ref={iconFive}>
                    <img src={'https://lh3.googleusercontent.com/bfVWO5uGeKWjBo3r7zjmUclja91-IUNjtzJ0FUbOn6Wxgrh_icW1bO5_ET5mhT1t71Hl6p1g6sZCxQBPqNoh8MlMJz7MdF7FD-gBmyA=w600'} alt={'bakc5565'} />
                    <img src={'https://lh3.googleusercontent.com/J3z3NPniZneCMjckO_eks_yC9iP4NYXgVj5HCNCLN1a-oOmf7isctcZoIOmtymlImvotcSJFxbULd8OK4DEqqTocyCQnd3oTTc_6wjU=w600'} alt={'bakc8731'} />
                    <img src={'https://lh3.googleusercontent.com/y4Mm4l3dsePVVDSZGWX_avG9CMiL7szy_dGioyXOq1p__U9NT705S3ZEJc2WtSUuUXmCu56MjpRgc8wrRcsGUetOGVrrEAgt_zfMcA=w600'} alt={'mayc27462'} />
                </div>
                </div>
            </div>
        </div>
    )
}