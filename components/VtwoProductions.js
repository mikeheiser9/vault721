import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { gsap, Linear } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/dist/DrawSVGPlugin";

export default function VtwoProductions(props) {

  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

  const scrollText = useRef(null);
  const vaOne = useRef(null);
  const vaTwo = useRef(null);
  const circleOne = useRef(null);
  const circleOneText = useRef(null);
  const circleTwo = useRef(null);
  const circleTwoText = useRef(null);


  // useEffect(() => {
  //   gsap.fromTo(
  //     ".blackVault", 2,
  //     { x: 0 },
  //     { x: 5, repeat: -1, yoyo: true }
  //   );
  //   gsap.fromTo(
  //     ".purpVault", 2,
  //     { x: 0 },
  //     { x: 10, repeat: -1, yoyo: true }
  //   );
  //   gsap.fromTo(
  //     ".orangeVault", 2,
  //     { x: 0 },
  //     { x: 15, repeat: -1, yoyo: true }
  //   );


  //   gsap.fromTo(
  //     ".blackVaultLogo", 2,
  //     { x: 0 },
  //     { x: 3, repeat: -1, yoyo: true }
  //   );
  //   gsap.fromTo(
  //     ".purpVaultLogo", 2,
  //     { x: 0 },
  //     { x: 6, repeat: -1, yoyo: true }
  //   );
  //   gsap.fromTo(
  //     ".orangeVaultLogo", 2,
  //     { x: 0 },
  //     { x: 9, repeat: -1, yoyo: true }
  //   );

  //   gsap.fromTo(
  //     ".blackSecondary", 2,
  //     { x: 0 },
  //     { x: 5, repeat: -1, yoyo: true }
  //   );
  //   gsap.fromTo(
  //     ".purpSecondary", 2,
  //     { x: 0 },
  //     { x: 10, repeat: -1, yoyo: true }
  //   );
  //   gsap.fromTo(
  //     ".orangeSecondary", 2,
  //     { x: 0 },
  //     { x: 15, repeat: -1, yoyo: true }
  //   );
  // }, []);

  useEffect(() => {
    gsap.timeline()
    .fromTo(
      circleOne.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoProductions",
          start: "top top",
          end: "200",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleOneText.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoProductions",
          start: "top top",
          end: "center",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleTwo.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoProductions",
          start: "center center",
          end: "+=200",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleTwoText.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoProductions",
          start: "center center",
          end: "+=300",
          scrub: "true",
      }
     }
    )
  }, []);

  useLayoutEffect(() => {
      let scrollTextAni = scrollText.current.cloneNode(true);
      scrollText.current.parentNode.append(scrollTextAni);

      let d = scrollText.current.clientWidth;
      scrollText.current.style.width = d;
      let r = 150;
      let adjustJank = 5;
      let t = d / r;

      gsap.to(scrollText.current.parentNode, t, {
        x: '-' + (d + adjustJank),
        ease: Linear.easeNone,
        repeat: -1,
      });
  }, [scrollText]);

  useEffect(() => {
    gsap.timeline()
    .fromTo(
      vaOne.current,
      { drawSVG: "0" }, { duration: 1, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoProductions",
          start: "top top",
          end: "center",
          scrub: "true"
      } 
     }
    )
    .fromTo(
      vaTwo.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoProductions",
          start: "center",
          end: "+=350",
          scrub: "true"
      }
     }
    )
  }, []);

  const handleProd = () => {
    props.setOpenServiceModal(true);
    props.setProduction(1)
  }

  const handlePastEvents = () => {
    props.setOpenServiceModal(true);
    props.setProduction(2)
  }

  return (
    <div className="vTwoProductions">
      <div className="vTwoScrollText">
        <div className="vTwoScrollTextCont" ref={scrollText}>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
            <h3 className="blackVault primaryText">Vault721</h3>
            <h3 className="purpVault primaryText">Vault721</h3>
            <h3 className="orangeVault primaryText">Vault721</h3>
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
            <img className="blackVaultLogo" src="../../images/scroll-imgs/vault721-logo-black.png" alt="vault721-logo-black" />
            <img className="purpVaultLogo" src="../../images/scroll-imgs/vault721-logo-purp.png" alt="vault721-logo-purp" />
            <img className="orangeVaultLogo" src="../../images/scroll-imgs/vault721-logo-orange.png" alt="vault721-logo-orange" />
          </div>
          <div className="vTwoSecondaryTextCont">
            <h3 className="whiteSecondary secondaryText">Productions</h3>
            <h3 className="blackSecondary secondaryText">Productions</h3>
            <h3 className="purpSecondary secondaryText">Productions</h3>
            <h3 className="orangeSecondary secondaryText">Productions</h3>
          </div>
        </div>
      </div>
      <div className="prodInner prodInnerTwo">
        <div className="vaOneCont">
          <svg viewBox="0 0 624.36 377.29" className="vaOne">
            <path className="vault-bg-1" d="M457.76,9c-5.32,0-9.38,2.97-12.2,8.91l-147.28,345.22h21.11L457.76,39.96l136.02,323.17h21.58L469.95,17.91c-1.25-2.81-2.97-5-5.16-6.57-2.19-1.56-4.53-2.35-7.04-2.35h0Zm-131.69,7.04h-20.17L168.47,341.08,28.7,16.04H9L156.28,359.38c2.81,5.94,6.88,8.91,12.19,8.91,2.5,0,4.85-.78,7.04-2.35,2.19-1.56,3.91-3.75,5.16-6.57L326.07,16.04h0Z" ref={vaOne} />
          </svg>
        </div>
        <div className="vaTwoCont">
          <svg viewBox="0 0 899 348" className="vaTwo">
            <g>
              <path className="vault-bg-1" d="M898.3,0.9H607.5v18.8h136V348h18.8V19.7h136V0.9L898.3,0.9z M382.3,0.9h-18.8v334.4c0,3.4,1.3,6.4,3.8,8.9
                c2.5,2.5,5.6,3.8,9.4,3.8h239.7v-18.8H382.3V0.9L382.3,0.9z M286.9,0.9h-18.8v204c0,22.2-5.6,42.8-16.9,61.9
                c-10.9,18.8-26,33.8-45,45c-19.1,10.9-39.9,16.4-62.4,16.4c-22.5,0-43.3-5.5-62.4-16.4c-19.1-11.3-34.2-26.3-45.5-45
                c-10.9-19.1-16.4-39.7-16.4-61.9V0.9H0.8v204c0,26,6.4,49.9,19.2,71.8c12.8,21.6,30.2,38.8,52.1,51.6
                c21.9,12.5,45.8,18.8,71.8,18.8c26,0,49.9-6.3,71.8-18.8c21.9-12.8,39.2-30,52.1-51.6c12.8-21.9,19.2-45.8,19.2-71.8V0.9L286.9,0.9z" ref={vaTwo} />
              </g>
          </svg>
        </div>
        <div className="bubbleCont">
          <div className="bubbleContInner">
            <div className="bubTwo bubTwoProd">
             <div className="bubbleRow bubbleRowLeft">
              <svg viewBox="0 0 581 581" onClick={handleProd}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2" cx="290.5" cy="290.5" r="284" ref={circleOne} />
                <path transform="translate(125, 240)" className="circleOneText" d="M188.83,3c-1.2,0-2.18,.98-2.18,2.18V31.29h4.13V10.77l15.98,20.11c.38,.49,.98,.83,1.69,.83,1.2,0,2.14-.98,2.14-2.18V3.53h-4.13V24.16l-15.95-20.34c-.41-.52-1.01-.83-1.69-.83h0Zm54.39,.53h-23.64V7.65h9.76V31.29h4.13V7.65h9.76V3.53h0Zm-68.57,0h-19.14c-1.2,0-2.21,.98-2.21,2.18V29.08c0,1.2,1.01,2.21,2.21,2.21h19.14v-4.13h-17.22v-7.69h16.1v-4.13h-16.1V7.65h17.22V3.53h0Zm-29.6,0h0Zm0,0h-4.46l-8.89,20.9L122.75,3.53h-4.47l11.48,26.79c.34,.79,1.13,1.31,1.99,1.31s1.58-.53,1.91-1.31l11.37-26.79h0Zm-35,0h-19.14c-1.2,0-2.21,.98-2.21,2.18V29.08c0,1.2,1.01,2.21,2.21,2.21h19.14v-4.13h-17.22v-7.69h16.1v-4.13h-16.1V7.65h17.22V3.53h0Zm196.35,47.47c-1.2,0-2.18,.98-2.18,2.18v26.12h4.13v-20.53l15.98,20.11c.38,.49,.98,.83,1.69,.83,1.2,0,2.14-.98,2.14-2.18v-26h-4.13v20.64l-15.95-20.34c-.41-.53-1.01-.83-1.69-.83h0Zm-25.02,0c-7.88,0-14.26,6.27-14.26,14.26s6.38,14.41,14.26,14.41,14.22-6.42,14.22-14.41-6.49-14.26-14.22-14.26h0Zm0,24.62c-5.59,0-10.13-4.69-10.13-10.36-.04-5.7,4.54-10.21,10.13-10.21s10.13,4.5,10.09,10.21c0,5.7-4.5,10.36-10.09,10.36h0Zm-94.39-24.62c-7.88,0-14.26,6.27-14.26,14.26s6.38,14.45,14.26,14.45c4.73,0,8.93-2.14,11.48-5.74l-3.23-2.51c-1.84,2.66-4.84,4.16-8.26,4.16-5.59,0-10.13-4.69-10.13-10.36s4.54-10.17,10.13-10.17c3.11,0,5.85,1.43,7.73,3.71l3.11-2.7c-2.63-3.12-6.53-5.1-10.84-5.1h0Zm-107.33,0c-7.88,0-14.26,6.27-14.26,14.26s6.38,14.41,14.26,14.41,14.22-6.42,14.22-14.41-6.49-14.26-14.22-14.26h0Zm0,24.62c-5.59,0-10.13-4.69-10.13-10.36-.04-5.7,4.54-10.21,10.13-10.21s10.13,4.5,10.09,10.21c0,5.7-4.5,10.36-10.09,10.36h0Zm179.21-24.09h-21.01v4.13h8.44v19.51h-8.44v4.13h21.01v-4.13h-8.44v-19.51h8.44v-4.13h0Zm-30,0h-23.64v4.13h9.76v23.64h4.13v-23.64h9.76v-4.13h0Zm-65.14,0h-4.13v15.87c0,4.43-3.6,7.99-8.03,7.99s-8.07-3.56-8.07-7.99v-15.87h-4.13v15.87c0,6.72,5.48,12.16,12.19,12.16s12.16-5.44,12.16-12.16v-15.87h0Zm-49.6,0h-8.74c-1.2,0-2.1,.94-2.1,2.1v23.57c0,1.16,.94,2.1,2.14,2.1h8.71c7.77,0,14-6.15,14-13.88s-6.27-13.88-14-13.88h0Zm-6.72,23.64v-19.51h6.72c5.48,0,9.87,4.32,9.87,9.76-.04,5.44-4.35,9.76-9.87,9.76h-6.72Zm-59.8-23.64h-11.33c-1.2,0-2.21,.97-2.21,2.18v25.59h4.13v-9.72h7.28l6.76,9.72h4.69l-7.02-9.98c3.98-.94,6.87-4.24,6.87-8.52,0-5.07-4.09-9.27-9.16-9.27h0Zm-9.42,14.18v-10.06h9.42c2.78,0,5.03,2.36,5.03,5.14s-2.18,4.92-5.03,4.92h-9.42Zm-22.87-14.18H5.21c-1.2,0-2.21,.97-2.21,2.18v25.59H7.13v-8.33H15.31c5.37,0,9.72-4.2,9.72-9.61s-4.35-9.83-9.72-9.83h0Zm-8.18,15.31v-11.18H15.31c3.04,0,5.59,2.59,5.59,5.7s-2.48,5.48-5.59,5.48H7.13Z"/>
              </svg>
             </div>
            </div>
            <div className="bubOne bubOneProd">
             <div className="bubbleRow bubbleRowRight">
              <svg viewBox="0 0 581 581" onClick={handlePastEvents}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2" cx="290.5" cy="290.5" r="284" ref={circleTwo} />
                <path className="circleOneText" d="M310.8,248.21c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.25,1.1,9.25,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.3-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-44.22,.08c-.97,0-1.86,.55-2.24,1.48l-12.92,30.23h5.19l9.92-23.13,9.79,23.13h5.19l-12.79-30.23c-.38-.93-1.18-1.48-2.15-1.48h0Zm102.34,.46h-26.59v4.64h10.98v26.6h4.64v-26.6h10.98v-4.64h0Zm-141.16,0h-11.36c-1.35,0-2.49,1.1-2.49,2.45v28.79h4.64v-9.37h9.2c6.04,0,10.93-4.73,10.93-10.81s-4.9-11.06-10.93-11.06h0Zm-9.2,17.22v-12.58h9.2c3.42,0,6.29,2.91,6.29,6.42s-2.79,6.16-6.29,6.16h-9.2Zm83.26,36.19c-1.35,0-2.45,1.1-2.45,2.45v29.38h4.64v-23.09l17.98,22.63c.42,.55,1.1,.93,1.9,.93,1.35,0,2.41-1.1,2.41-2.45v-29.25h-4.64v23.22l-17.94-22.88c-.46-.59-1.14-.93-1.9-.93h0Zm101.06,.04c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.24,1.1,9.24,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.31-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-32.23,.55h-26.59v4.64h10.98v26.6h4.64v-26.6h10.97v-4.64h0Zm-92.44,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Zm-40.96,0h0Zm0,0h-5.02l-10,23.51-10.05-23.51h-5.02l12.92,30.14c.38,.89,1.27,1.48,2.24,1.48s1.77-.59,2.15-1.48l12.79-30.14h0Zm-47.03,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Z" ref={circleTwoText} />
               </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
