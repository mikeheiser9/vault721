import { useEffect, useRef, useLayoutEffect } from "react";
import { gsap, Linear } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/dist/DrawSVGPlugin";

export default function VtwoLabs(props) {

  gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin);

  const scrollTextLabs = useRef(null);
  const vaOneLabs = useRef(null);
  const vaTwoLabs = useRef(null);
  const circleOneLabs = useRef(null);
  const circleOneTextLabs = useRef(null);
  const circleTwoLabs = useRef(null);
  const circleTwoTextLabs = useRef(null);
  const circleThreeLabs = useRef(null);
  const circleThreeTextLabs = useRef(null);
  const circleFourLabs = useRef(null);
  const circleFourTextLabs = useRef(null);


  useEffect(() => {
    gsap.timeline()
    .fromTo(
      circleOneLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "top top",
          end: "200",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleOneTextLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "top top",
          end: "center",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleTwoLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "top top",
          end: "+=350",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleTwoTextLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "top top",
          end: "+=500",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleThreeLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "center center",
          end: "+=450",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleThreeTextLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "center center",
          end: "+=550",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleFourLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "center center",
          end: "+=650",
          scrub: "true",
      } 
     }
    )
    .fromTo(
      circleFourTextLabs.current,
      { drawSVG: "0" }, { duration: 5, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "center ",
          end: "+=750",
          scrub: "true",
      } 
     }
    )
  }, []);

  useLayoutEffect(() => {
      let scrollTextAniLabs = scrollTextLabs.current.cloneNode(true);
      scrollTextLabs.current.parentNode.append(scrollTextAniLabs);

      let d = scrollTextLabs.current.clientWidth;
      scrollTextLabs.current.style.width = d;
      let r = 150;
      let adjustJank = 5;
      let t = d / r;

      gsap.to(scrollTextLabs.current.parentNode, t, {
        x: '-' + (d + adjustJank),
        ease: Linear.easeNone,
        repeat: -1,
      });
  }, [scrollTextLabs]);

  useEffect(() => {
    gsap.timeline()
    .fromTo(
      vaOneLabs.current,
      { drawSVG: "0" }, { duration: 1, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "top top",
          end: "center",
          scrub: "true"
      } 
     }
    )
    .fromTo(
      vaTwoLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "center",
          end: "bottom",
          scrub: "true"
      }
     }
    )
  }, []);

  const handleWebThree = () => {
    props.setOpenServiceModal(true);
    props.setService(1);
  }

  const handleMobileApp = () => {
    props.setOpenServiceModal(true);
    props.setService(2);
  }

  const handleFullStack = () => {
    props.setOpenServiceModal(true);
    props.setService(3);
  }

  const handleUI = () => {
    props.setOpenServiceModal(true);
    props.setService(4);
  }

  return (
    <div className="vTwoLabs">
      <div className="vTwoScrollText">
        <div className="vTwoScrollTextCont" ref={scrollTextLabs}>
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
          <div className="vTwoSecondaryTextContLabs">
            <h3 className="whiteSecondary secondaryText">Labs</h3>
            <h3 className="blackSecondary secondaryText">Labs</h3>
            <h3 className="purpSecondary secondaryText">Labs</h3>
            <h3 className="orangeSecondary secondaryText">Labs</h3>
          </div>
        </div>
      </div>
      <div className="prodInner">
        <div className="vaOneCont">
          <svg viewBox="0 0 624.36 377.29" className="vaOne">
            <path className="vault-bg-1" d="M457.76,9c-5.32,0-9.38,2.97-12.2,8.91l-147.28,345.22h21.11L457.76,39.96l136.02,323.17h21.58L469.95,17.91c-1.25-2.81-2.97-5-5.16-6.57-2.19-1.56-4.53-2.35-7.04-2.35h0Zm-131.69,7.04h-20.17L168.47,341.08,28.7,16.04H9L156.28,359.38c2.81,5.94,6.88,8.91,12.19,8.91,2.5,0,4.85-.78,7.04-2.35,2.19-1.56,3.91-3.75,5.16-6.57L326.07,16.04h0Z" ref={vaOneLabs} />
          </svg>
        </div>
        <div className="vaTwoCont">
          <svg viewBox="0 0 899 348" className="vaTwo">
            <g>
              <path className="vault-bg-1" d="M898.3,0.9H607.5v18.8h136V348h18.8V19.7h136V0.9L898.3,0.9z M382.3,0.9h-18.8v334.4c0,3.4,1.3,6.4,3.8,8.9
                c2.5,2.5,5.6,3.8,9.4,3.8h239.7v-18.8H382.3V0.9L382.3,0.9z M286.9,0.9h-18.8v204c0,22.2-5.6,42.8-16.9,61.9
                c-10.9,18.8-26,33.8-45,45c-19.1,10.9-39.9,16.4-62.4,16.4c-22.5,0-43.3-5.5-62.4-16.4c-19.1-11.3-34.2-26.3-45.5-45
                c-10.9-19.1-16.4-39.7-16.4-61.9V0.9H0.8v204c0,26,6.4,49.9,19.2,71.8c12.8,21.6,30.2,38.8,52.1,51.6
                c21.9,12.5,45.8,18.8,71.8,18.8c26,0,49.9-6.3,71.8-18.8c21.9-12.8,39.2-30,52.1-51.6c12.8-21.9,19.2-45.8,19.2-71.8V0.9L286.9,0.9z" ref={vaTwoLabs} />
              </g>
          </svg>
        </div>
        <div className="bubbleCont">
          <div className="bubbleContInner">
            <div className="bubOne">
             <div className="bubbleRow bubbleRowLeft">
              <svg viewBox="0 0 581 581" className="" onClick={handleWebThree}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2 circle-2-orange" cx="290.5" cy="290.5" r="284" ref={circleOneLabs} />
                <path className="circleOneText" d="M310.8,248.21c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.25,1.1,9.25,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.3-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-44.22,.08c-.97,0-1.86,.55-2.24,1.48l-12.92,30.23h5.19l9.92-23.13,9.79,23.13h5.19l-12.79-30.23c-.38-.93-1.18-1.48-2.15-1.48h0Zm102.34,.46h-26.59v4.64h10.98v26.6h4.64v-26.6h10.98v-4.64h0Zm-141.16,0h-11.36c-1.35,0-2.49,1.1-2.49,2.45v28.79h4.64v-9.37h9.2c6.04,0,10.93-4.73,10.93-10.81s-4.9-11.06-10.93-11.06h0Zm-9.2,17.22v-12.58h9.2c3.42,0,6.29,2.91,6.29,6.42s-2.79,6.16-6.29,6.16h-9.2Zm83.26,36.19c-1.35,0-2.45,1.1-2.45,2.45v29.38h4.64v-23.09l17.98,22.63c.42,.55,1.1,.93,1.9,.93,1.35,0,2.41-1.1,2.41-2.45v-29.25h-4.64v23.22l-17.94-22.88c-.46-.59-1.14-.93-1.9-.93h0Zm101.06,.04c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.24,1.1,9.24,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.31-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-32.23,.55h-26.59v4.64h10.98v26.6h4.64v-26.6h10.97v-4.64h0Zm-92.44,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Zm-40.96,0h0Zm0,0h-5.02l-10,23.51-10.05-23.51h-5.02l12.92,30.14c.38,.89,1.27,1.48,2.24,1.48s1.77-.59,2.15-1.48l12.79-30.14h0Zm-47.03,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Z" ref={circleOneTextLabs} />
              </svg>
             </div>
            </div>
            <div className="bubTwo">
             <div className="bubbleRow bubbleRowRight">
              <svg viewBox="0 0 581 581" className="bubbleSvg" onClick={handleMobileApp}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2 circle-2-purp" cx="290.5" cy="290.5" r="284" ref={circleTwoLabs} />
                <path className="circleOneText" d="M310.8,248.21c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.25,1.1,9.25,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.3-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-44.22,.08c-.97,0-1.86,.55-2.24,1.48l-12.92,30.23h5.19l9.92-23.13,9.79,23.13h5.19l-12.79-30.23c-.38-.93-1.18-1.48-2.15-1.48h0Zm102.34,.46h-26.59v4.64h10.98v26.6h4.64v-26.6h10.98v-4.64h0Zm-141.16,0h-11.36c-1.35,0-2.49,1.1-2.49,2.45v28.79h4.64v-9.37h9.2c6.04,0,10.93-4.73,10.93-10.81s-4.9-11.06-10.93-11.06h0Zm-9.2,17.22v-12.58h9.2c3.42,0,6.29,2.91,6.29,6.42s-2.79,6.16-6.29,6.16h-9.2Zm83.26,36.19c-1.35,0-2.45,1.1-2.45,2.45v29.38h4.64v-23.09l17.98,22.63c.42,.55,1.1,.93,1.9,.93,1.35,0,2.41-1.1,2.41-2.45v-29.25h-4.64v23.22l-17.94-22.88c-.46-.59-1.14-.93-1.9-.93h0Zm101.06,.04c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.24,1.1,9.24,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.31-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-32.23,.55h-26.59v4.64h10.98v26.6h4.64v-26.6h10.97v-4.64h0Zm-92.44,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Zm-40.96,0h0Zm0,0h-5.02l-10,23.51-10.05-23.51h-5.02l12.92,30.14c.38,.89,1.27,1.48,2.24,1.48s1.77-.59,2.15-1.48l12.79-30.14h0Zm-47.03,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Z" ref={circleTwoTextLabs} />
              </svg>
             </div>
            </div>
            <div className="bubThree">
             <div className="bubbleRow bubbleRowLeft">
              <svg viewBox="0 0 581 581" onClick={handleFullStack}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2 circle-2-purp" cx="290.5" cy="290.5" r="284" ref={circleThreeLabs} />
                <path className="circleOneText" d="M310.8,248.21c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.25,1.1,9.25,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.3-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-44.22,.08c-.97,0-1.86,.55-2.24,1.48l-12.92,30.23h5.19l9.92-23.13,9.79,23.13h5.19l-12.79-30.23c-.38-.93-1.18-1.48-2.15-1.48h0Zm102.34,.46h-26.59v4.64h10.98v26.6h4.64v-26.6h10.98v-4.64h0Zm-141.16,0h-11.36c-1.35,0-2.49,1.1-2.49,2.45v28.79h4.64v-9.37h9.2c6.04,0,10.93-4.73,10.93-10.81s-4.9-11.06-10.93-11.06h0Zm-9.2,17.22v-12.58h9.2c3.42,0,6.29,2.91,6.29,6.42s-2.79,6.16-6.29,6.16h-9.2Zm83.26,36.19c-1.35,0-2.45,1.1-2.45,2.45v29.38h4.64v-23.09l17.98,22.63c.42,.55,1.1,.93,1.9,.93,1.35,0,2.41-1.1,2.41-2.45v-29.25h-4.64v23.22l-17.94-22.88c-.46-.59-1.14-.93-1.9-.93h0Zm101.06,.04c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.24,1.1,9.24,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.31-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-32.23,.55h-26.59v4.64h10.98v26.6h4.64v-26.6h10.97v-4.64h0Zm-92.44,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Zm-40.96,0h0Zm0,0h-5.02l-10,23.51-10.05-23.51h-5.02l12.92,30.14c.38,.89,1.27,1.48,2.24,1.48s1.77-.59,2.15-1.48l12.79-30.14h0Zm-47.03,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Z" ref={circleThreeTextLabs} />
               </svg>
              </div>
            </div>
            <div className="bubFour">
             <div className="bubbleRow bubbleRowRight">
             <svg viewBox="0 0 581 581" className="bubbleSvgTwo" onClick={handleUI}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2 circle-2-orange" cx="290.5" cy="290.5" r="284" ref={circleFourLabs} />
                <path className="circleOneText" d="M310.8,248.21c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.25,1.1,9.25,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.3-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-44.22,.08c-.97,0-1.86,.55-2.24,1.48l-12.92,30.23h5.19l9.92-23.13,9.79,23.13h5.19l-12.79-30.23c-.38-.93-1.18-1.48-2.15-1.48h0Zm102.34,.46h-26.59v4.64h10.98v26.6h4.64v-26.6h10.98v-4.64h0Zm-141.16,0h-11.36c-1.35,0-2.49,1.1-2.49,2.45v28.79h4.64v-9.37h9.2c6.04,0,10.93-4.73,10.93-10.81s-4.9-11.06-10.93-11.06h0Zm-9.2,17.22v-12.58h9.2c3.42,0,6.29,2.91,6.29,6.42s-2.79,6.16-6.29,6.16h-9.2Zm83.26,36.19c-1.35,0-2.45,1.1-2.45,2.45v29.38h4.64v-23.09l17.98,22.63c.42,.55,1.1,.93,1.9,.93,1.35,0,2.41-1.1,2.41-2.45v-29.25h-4.64v23.22l-17.94-22.88c-.46-.59-1.14-.93-1.9-.93h0Zm101.06,.04c-7.89,0-13.8,3.59-13.8,9.33,0,7.26,7.47,7.85,13.51,8.53,4.94,.51,9.24,1.1,9.24,4.94,0,2.87-3.46,4.77-9.54,4.77-4.22,0-8.19-.93-11.9-2.74l-1.94,4.18c4.26,2.15,8.91,3.25,13.85,3.25,8.15,0,14.31-3.71,14.31-9.46,0-7.51-7.51-8.61-13.93-9.24-4.31-.46-8.86-.76-8.86-4.22s3.63-4.85,9.08-4.85c3.63,0,7.35,.8,10.68,2.2l1.82-4.18c-3.67-1.56-8.15-2.49-12.49-2.49h0Zm-32.23,.55h-26.59v4.64h10.98v26.6h4.64v-26.6h10.97v-4.64h0Zm-92.44,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Zm-40.96,0h0Zm0,0h-5.02l-10,23.51-10.05-23.51h-5.02l12.92,30.14c.38,.89,1.27,1.48,2.24,1.48s1.77-.59,2.15-1.48l12.79-30.14h0Zm-47.03,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Z" ref={circleFourTextLabs} />
               </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
