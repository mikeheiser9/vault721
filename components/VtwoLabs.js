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
    // gsap.timeline()
    gsap.fromTo(
      circleOneLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".bubbleCont",
          start: "top bottom",
          end: "+=350",
          scrub: 3
      } 
     }, 0
    )
    // gsap.fromTo(
    //   circleOneTextLabs.current,
    //   { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
    //   scrollTrigger: {
    //     trigger: ".bubbleCont",
    //     start: "top bottom",
    //     end: "+=550",
    //     scrub: 3
    //   } 
    //  }, 0
    // )
    gsap.fromTo(
      circleTwoLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "top top",
          end: "+=350",
          scrub: "true",
      } 
     }, 0
    )
    // gsap.fromTo(
    //   circleTwoTextLabs.current,
    //   { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
    //   scrollTrigger: {
    //     trigger: ".vTwoLabs",
    //       start: "top top",
    //       end: "+=500",
    //       scrub: 3,
    //   } 
    //  }, 0
    // )
    gsap.fromTo(
      circleThreeLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "center center",
          end: "+=450",
          scrub: "true",
      } 
     }, 0
    )
    // gsap.fromTo(
    //   circleThreeTextLabs.current,
    //   { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
    //   scrollTrigger: {
    //     trigger: ".vTwoLabs",
    //       start: "center center",
    //       end: "+=550",
    //       scrub: 3,
    //   } 
    //  }, 0
    // )
    gsap.fromTo(
      circleFourLabs.current,
      { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".vTwoLabs",
          start: "center center",
          end: "+=650",
          scrub: "true",
      } 
     },0
    )
    // gsap.fromTo(
    //   circleFourTextLabs.current,
    //   { drawSVG: "0" }, { duration: 3, drawSVG: "100%", 
    //   scrollTrigger: {
    //     trigger: ".vTwoLabs",
    //       start: "top center",
    //       end: "+=150",
    //       scrub: 3,
    //   }
    //  },0 
    // )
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
          scrub: 2
      } 
     }, 0
    )
    .fromTo(
      vaTwoLabs.current,
      { drawSVG: "0" }, { duration: 1, drawSVG: "100%", 
      scrollTrigger: {
        trigger: ".bubbleRowLeft",
          start: "center",
          end: "+=250",
          scrub: 1
      }
     }, 0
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
            {/* <h3 className="blackVault primaryText">Vault721</h3>
            <h3 className="purpVault primaryText">Vault721</h3>
            <h3 className="orangeVault primaryText">Vault721</h3> */}
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
            {/* <img className="blackVaultLogo" src="../../images/scroll-imgs/vault721-logo-black.png" alt="vault721-logo-black" />
            <img className="purpVaultLogo" src="../../images/scroll-imgs/vault721-logo-purp.png" alt="vault721-logo-purp" />
            <img className="orangeVaultLogo" src="../../images/scroll-imgs/vault721-logo-orange.png" alt="vault721-logo-orange" /> */}
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
            {/* <h3 className="blackVault primaryText">Vault721</h3>
            <h3 className="purpVault primaryText">Vault721</h3>
            <h3 className="orangeVault primaryText">Vault721</h3> */}
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
            {/* <img className="blackVaultLogo" src="../../images/scroll-imgs/vault721-logo-black.png" alt="vault721-logo-black" />
            <img className="purpVaultLogo" src="../../images/scroll-imgs/vault721-logo-purp.png" alt="vault721-logo-purp" />
            <img className="orangeVaultLogo" src="../../images/scroll-imgs/vault721-logo-orange.png" alt="vault721-logo-orange" /> */}
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
            {/* <h3 className="blackVault primaryText">Vault721</h3>
            <h3 className="purpVault primaryText">Vault721</h3>
            <h3 className="orangeVault primaryText">Vault721</h3> */}
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
            {/* <img className="blackVaultLogo" src="../../images/scroll-imgs/vault721-logo-black.png" alt="vault721-logo-black" />
            <img className="purpVaultLogo" src="../../images/scroll-imgs/vault721-logo-purp.png" alt="vault721-logo-purp" />
            <img className="orangeVaultLogo" src="../../images/scroll-imgs/vault721-logo-orange.png" alt="vault721-logo-orange" /> */}
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
            {/* <h3 className="blackVault primaryText">Vault721</h3>
            <h3 className="purpVault primaryText">Vault721</h3>
            <h3 className="orangeVault primaryText">Vault721</h3> */}
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
            {/* <img className="blackVaultLogo" src="../../images/scroll-imgs/vault721-logo-black.png" alt="vault721-logo-black" />
            <img className="purpVaultLogo" src="../../images/scroll-imgs/vault721-logo-purp.png" alt="vault721-logo-purp" />
            <img className="orangeVaultLogo" src="../../images/scroll-imgs/vault721-logo-orange.png" alt="vault721-logo-orange" /> */}
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
            {/* <h3 className="blackVault primaryText">Vault721</h3>
            <h3 className="purpVault primaryText">Vault721</h3>
            <h3 className="orangeVault primaryText">Vault721</h3> */}
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
            {/* <img className="blackVaultLogo" src="../../images/scroll-imgs/vault721-logo-black.png" alt="vault721-logo-black" />
            <img className="purpVaultLogo" src="../../images/scroll-imgs/vault721-logo-purp.png" alt="vault721-logo-purp" />
            <img className="orangeVaultLogo" src="../../images/scroll-imgs/vault721-logo-orange.png" alt="vault721-logo-orange" /> */}
          </div>
          <div className="vTwoPrimaryTextCont">
            <h3 className="whiteVault primaryText">Vault721</h3>
            {/* <h3 className="blackVault primaryText">Vault721</h3>
            <h3 className="purpVault primaryText">Vault721</h3>
            <h3 className="orangeVault primaryText">Vault721</h3> */}
          </div>
          <div className="scrollImg">
            <img className="whiteVaultLogo" src="../../images/scroll-imgs/vault721-logo-white.png" alt="vault721-logo-white" />
            {/* <img className="blackVaultLogo" src="../../images/scroll-imgs/vault721-logo-black.png" alt="vault721-logo-black" />
            <img className="purpVaultLogo" src="../../images/scroll-imgs/vault721-logo-purp.png" alt="vault721-logo-purp" />
            <img className="orangeVaultLogo" src="../../images/scroll-imgs/vault721-logo-orange.png" alt="vault721-logo-orange" /> */}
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
              <svg viewBox="0 0 581 581" onClick={handleWebThree}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2 circle-2-orange" cx="290.5" cy="290.5" r="284" ref={circleOneLabs} /> 
                <path transform="translate(112.5, 225)" className="circleOneText" d="M233.12,2.5h-15.46V6.63h10.85l-6.72,7.21c-.3,.38-.53,.86-.53,1.39,0,1.16,.9,2.06,2.06,2.06h4.05c2.33,0,4.35,2.1,4.35,4.5s-1.99,4.35-4.35,4.35h-9.53v4.13h9.53c4.69,0,8.48-3.83,8.48-8.48,0-4.2-3.26-8.18-7.77-8.56h-.3l6.83-7.28c.34-.38,.56-.86,.56-1.39,0-1.16-.94-2.06-2.06-2.06h0Zm-34.73,0h-11.41c-1.2,0-2.21,.98-2.21,2.18V28.05c0,1.2,1.01,2.21,2.21,2.21h12.38c4.39,0,7.95-3.6,7.95-8.03,0-2.81-1.46-4.99-3.71-6.15,1.73-1.28,2.78-3.19,2.78-5.63,0-4.39-3.57-7.95-7.99-7.95h0Zm-9.49,11.82V6.63h9.49c2.14,0,3.87,1.73,3.87,3.83s-1.73,3.87-3.87,3.87h-9.49Zm0,11.82v-7.69h10.47c2.1,0,3.83,1.69,3.83,3.79s-1.73,3.9-3.83,3.9h-10.47ZM172.76,2.5h-19.14c-1.2,0-2.21,.98-2.21,2.18V28.05c0,1.2,1.01,2.21,2.21,2.21h19.14v-4.13h-17.22v-7.69h16.1v-4.13h-16.1V6.63h17.22V2.5h0Zm-31.11,0h0Zm0,0h-4.28l-3.98,21.01-8.22-15.01-8.22,15.01-3.98-21.01h-4.28l5.22,26.49c.19,.94,1.09,1.69,2.14,1.69,.75,0,1.43-.41,1.84-1.05l7.28-13.25,7.32,13.25c.38,.64,1.05,1.05,1.84,1.05,1.01,0,1.95-.75,2.14-1.69l5.18-26.49h0Zm164.2,47.47c-1.2,0-2.18,.98-2.18,2.18v26.12h4.13v-20.53l15.98,20.11c.38,.49,.98,.83,1.69,.83,1.2,0,2.14-.98,2.14-2.18v-26h-4.13v20.64l-15.95-20.34c-.41-.52-1.01-.83-1.69-.83h0Zm-129.32,0c-7.88,0-14.26,6.27-14.26,14.26s6.38,14.41,14.26,14.41,14.22-6.42,14.22-14.41-6.49-14.26-14.22-14.26h0Zm0,24.62c-5.59,0-10.13-4.69-10.13-10.36-.04-5.7,4.54-10.21,10.13-10.21s10.13,4.5,10.09,10.21c0,5.7-4.5,10.36-10.09,10.36h0Zm79.67-24.54c-.67,0-1.28,.3-1.65,.79l-9.79,14-9.76-14c-.41-.49-.98-.79-1.65-.79-1.2,0-2.14,.94-2.14,2.1v26.12h4.13v-20.41l9.42,13.7,9.42-13.66v20.38h4.13v-26.12c0-1.16-.94-2.1-2.1-2.1h0Zm104.03,.45h-23.64v4.13h9.76v23.64h4.13v-23.64h9.76v-4.13h0Zm-68.57,0h-19.14c-1.2,0-2.21,.98-2.21,2.18v23.38c0,1.2,1.01,2.21,2.21,2.21h19.14v-4.13h-17.22v-7.69h16.1v-4.13h-16.1v-7.69h17.22v-4.13h0Zm-79.2,0h-10.09c-1.2,0-2.21,.98-2.21,2.18v25.59h4.13v-8.33h8.18c5.36,0,9.72-4.2,9.72-9.61s-4.35-9.83-9.72-9.83h0Zm-8.18,15.31v-11.18h8.18c3.04,0,5.59,2.59,5.59,5.7s-2.48,5.48-5.59,5.48h-8.18Zm-65.08-15.31h-4.13v25.55c0,1.2,1.01,2.21,2.21,2.21h18.61v-4.13h-16.7v-23.64h0Zm-16.14,0h-19.14c-1.2,0-2.21,.98-2.21,2.18v23.38c0,1.2,1.01,2.21,2.21,2.21h19.14v-4.13h-17.22v-7.69h16.1v-4.13h-16.1v-7.69h17.22v-4.13h0Zm-29.61,0h0Zm0,0h-4.46l-8.89,20.9-8.93-20.9h-4.46l11.48,26.79c.34,.79,1.13,1.31,1.99,1.31s1.58-.53,1.91-1.31l11.37-26.79h0Zm-35,0h-19.14c-1.2,0-2.21,.98-2.21,2.18v23.38c0,1.2,1.01,2.21,2.21,2.21h19.14v-4.13h-17.22v-7.69h16.1v-4.13h-16.1v-7.69h17.22v-4.13h0Zm-45.12,0H4.6c-1.2,0-2.1,.94-2.1,2.1v23.57c0,1.16,.94,2.1,2.14,2.1H13.34c7.77,0,14-6.15,14-13.88s-6.27-13.88-14-13.88h0Zm-6.72,23.64v-19.51h6.72c5.48,0,9.87,4.32,9.87,9.76-.04,5.44-4.35,9.76-9.87,9.76H6.63Z" ref={circleOneTextLabs} />
              </svg>
             </div>
            </div>
            <div className="bubTwo">
             <div className="bubbleRow bubbleRowRight">
              <svg viewBox="0 0 581 581" className="bubbleSvg" onClick={handleMobileApp}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2 circle-2-purp" cx="290.5" cy="290.5" r="284" ref={circleTwoLabs} /> 
                <path className="circleOneText" d="M391.05,262.67h0m-248.11-3.5c-8.86,0-16.04,7.05-16.04,16.04s7.18,16.21,16.04,16.21,16-7.22,16-16.21-7.3-16.04-16-16.04h0Zm0,27.69c-6.29,0-11.4-5.28-11.4-11.65-.04-6.42,5.11-11.48,11.4-11.48s11.4,5.07,11.36,11.48c0,6.42-5.07,11.65-11.36,11.65h0Zm-37.46-27.61c-.76,0-1.43,.34-1.86,.89l-11.02,15.74-10.98-15.74c-.46-.55-1.1-.89-1.86-.89-1.35,0-2.41,1.06-2.41,2.36v29.38h4.64v-22.96l10.6,15.41,10.59-15.37v22.92h4.64v-29.38c0-1.31-1.05-2.36-2.36-2.36h0Zm283.18,.04c-.97,0-1.86,.55-2.24,1.48l-12.92,30.23h5.19l9.92-23.13,9.79,23.13h5.19l-12.79-30.23c-.38-.93-1.18-1.48-2.15-1.48h0Zm88.73,.46h-11.36c-1.35,0-2.49,1.1-2.49,2.45v28.79h4.64v-9.37h9.2c6.04,0,10.93-4.73,10.93-10.81s-4.9-11.06-10.93-11.06h0Zm-9.2,17.22v-12.58h9.2c3.42,0,6.29,2.91,6.29,6.42s-2.79,6.16-6.29,6.16h-9.2Zm-33.78-17.22h-11.36c-1.35,0-2.49,1.1-2.49,2.45v28.79h4.64v-9.37h9.2c6.04,0,10.93-4.73,10.93-10.81s-4.9-11.06-10.93-11.06h0Zm-9.2,17.22v-12.58h9.2c3.42,0,6.29,2.91,6.29,6.42s-2.79,6.16-6.29,6.16h-9.2Zm-96.12-17.22h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Zm-61,0h-4.64v28.75c0,1.35,1.14,2.49,2.49,2.49h20.94v-4.64h-18.79v-26.59h0Zm-24.12,0h-23.64v4.64h9.5v21.95h-9.5v4.64h23.64v-4.64h-9.5v-21.95h9.5v-4.64h0Zm-52.35,0h-12.83c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h13.93c4.94,0,8.95-4.05,8.95-9.03,0-3.17-1.65-5.61-4.18-6.92,1.94-1.43,3.12-3.59,3.12-6.33,0-4.94-4.01-8.95-8.99-8.95h0Zm-10.68,13.3v-8.65h10.68c2.41,0,4.35,1.94,4.35,4.31s-1.94,4.35-4.35,4.35h-10.68Zm0,13.3v-8.65h11.78c2.36,0,4.31,1.9,4.31,4.26s-1.94,4.39-4.31,4.39h-11.78Zm285.03,26.81c-1.35,0-2.45,1.1-2.45,2.45v29.38h4.64v-23.09l17.98,22.63c.42,.55,1.1,.93,1.9,.93,1.35,0,2.41-1.1,2.41-2.45v-29.25h-4.64v23.22l-17.94-22.88c-.46-.59-1.14-.93-1.9-.93h0Zm-176.08,0c-8.86,0-16.04,7.05-16.04,16.04s7.18,16.21,16.04,16.21,16-7.22,16-16.21-7.3-16.04-16-16.04h0Zm0,27.69c-6.29,0-11.4-5.28-11.4-11.65-.04-6.42,5.11-11.48,11.4-11.48s11.4,5.07,11.36,11.48c0,6.42-5.07,11.65-11.36,11.65h0Zm104.93-27.61c-.76,0-1.43,.34-1.86,.89l-11.02,15.74-10.98-15.74c-.46-.55-1.1-.89-1.86-.89-1.35,0-2.41,1.06-2.41,2.36v29.38h4.64v-22.96l10.6,15.41,10.6-15.37v22.92h4.64v-29.38c0-1.31-1.06-2.36-2.36-2.36h0Zm139.99,.51h-26.59v4.64h10.98v26.6h4.64v-26.6h10.98v-4.64h0Zm-92.44,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Zm-104.4,0h-11.36c-1.35,0-2.49,1.1-2.49,2.45v28.79h4.64v-9.37h9.2c6.04,0,10.93-4.73,10.93-10.81s-4.9-11.06-10.93-11.06h0Zm-9.2,17.22v-12.58h9.2c3.42,0,6.29,2.91,6.29,6.42s-2.79,6.16-6.29,6.16h-9.2Zm-88.51-17.22h-4.64v28.75c0,1.35,1.14,2.49,2.49,2.49h20.94v-4.64h-18.79v-26.59h0Zm-25.8,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Zm-40.96,0h0Zm0,0h-5.02l-10.01,23.51-10.05-23.51h-5.02l12.92,30.14c.38,.89,1.27,1.48,2.24,1.48s1.77-.59,2.15-1.48l12.79-30.14h0Zm-47.03,0h-21.53c-1.35,0-2.49,1.1-2.49,2.45v26.3c0,1.35,1.14,2.49,2.49,2.49h21.53v-4.64h-19.38v-8.65h18.11v-4.64h-18.11v-8.65h19.38v-4.64h0Zm-58.4,0h-9.84c-1.35,0-2.36,1.06-2.36,2.36v26.51c0,1.31,1.06,2.36,2.41,2.36h9.79c8.74,0,15.75-6.92,15.75-15.62s-7.05-15.62-15.75-15.62h0Zm-7.56,26.59v-21.95h7.56c6.16,0,11.1,4.86,11.1,10.98-.04,6.12-4.9,10.98-11.1,10.98h-7.56Z" ref={circleTwoTextLabs} />
              </svg>
             </div>
            </div>
            <div className="bubThree">
             <div className="bubbleRow bubbleRowLeft">
              <svg viewBox="0 0 581 581" onClick={handleFullStack}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2 circle-2-purp" cx="290.5" cy="290.5" r="284" ref={circleThreeLabs} />
                <path transform="translate(65, 225)" className="circleOneText" d="M364.99,3c-8.47,0-15.33,6.74-15.33,15.33s6.86,15.53,15.33,15.53c5.08,0,9.6-2.3,12.34-6.17l-3.47-2.7c-1.98,2.86-5.2,4.48-8.87,4.48-6.01,0-10.89-5.04-10.89-11.13s4.88-10.93,10.89-10.93c3.35,0,6.29,1.53,8.31,3.99l3.35-2.9c-2.82-3.35-7.02-5.49-11.66-5.49h0Zm-124.33,.04c-7.54,0-13.19,3.43-13.19,8.92,0,6.94,7.14,7.5,12.91,8.15,4.72,.48,8.83,1.05,8.83,4.72,0,2.74-3.31,4.56-9.12,4.56-4.03,0-7.83-.89-11.38-2.62l-1.86,3.99c4.07,2.06,8.51,3.11,13.23,3.11,7.79,0,13.67-3.55,13.67-9.04,0-7.18-7.18-8.23-13.31-8.83-4.11-.44-8.47-.73-8.47-4.03s3.47-4.64,8.67-4.64c3.47,0,7.02,.77,10.2,2.1l1.74-3.99c-3.51-1.49-7.79-2.38-11.94-2.38h0Zm80.96,.08c-.93,0-1.78,.52-2.14,1.41l-12.34,28.88h4.96l9.48-22.1,9.36,22.1h4.96l-12.22-28.88c-.36-.89-1.13-1.41-2.06-1.41h0Zm97.45,.44h0Zm0,0h-5.93l-13.11,13.43c-.28,.36-.48,.85-.48,1.41s.2,1.09,.52,1.49l13.11,13.51h6.13l-14.56-15.05,14.32-14.8h0Zm-20.29,0h-4.44v29.85h4.44V3.56h0Zm-102.58,0h-25.41v4.44h10.49v25.41h4.44V8h10.49V3.56h0Zm-124.07,0h-4.44V31.03c0,1.29,1.09,2.38,2.38,2.38h20.01v-4.44h-17.95V3.56h0Zm-39.77,0h-4.44V31.03c0,1.29,1.09,2.38,2.38,2.38h20.01v-4.44h-17.95V3.56h0Zm-23.95,0h-4.44V20.63c0,4.76-3.87,8.59-8.63,8.59s-8.67-3.83-8.67-8.59V3.56h-4.44V20.63c0,7.22,5.89,13.07,13.11,13.07s13.07-5.85,13.07-13.07V3.56h0Zm-43.59,0h-19.77c-1.29,0-2.38,1.05-2.38,2.34v27.51h4.44v-12.71h16.5v-4.44h-16.5V8h17.71V3.56h0ZM394.89,55c-1.29,0-2.34,1.05-2.34,2.34v28.07h4.44v-22.06l17.18,21.62c.4,.52,1.05,.89,1.82,.89,1.29,0,2.3-1.05,2.3-2.34v-27.95h-4.44v22.19l-17.14-21.86c-.44-.57-1.09-.89-1.82-.89h0Zm-168.26,0c-8.47,0-15.33,6.74-15.33,15.33s6.86,15.49,15.33,15.49,15.29-6.9,15.29-15.49-6.98-15.33-15.29-15.33h0Zm0,26.46c-6.01,0-10.89-5.04-10.89-11.13-.04-6.13,4.88-10.97,10.89-10.97s10.89,4.84,10.85,10.97c0,6.13-4.84,11.13-10.85,11.13h0Zm100.27-26.38c-.73,0-1.37,.32-1.78,.85l-10.53,15.05-10.49-15.05c-.44-.52-1.05-.85-1.77-.85-1.29,0-2.3,1.01-2.3,2.26v28.07h4.44v-21.94l10.12,14.72,10.12-14.68v21.9h4.44v-28.07c0-1.25-1.01-2.26-2.26-2.26h0Zm133.76,.48h-25.41v4.44h10.49v25.41h4.44v-25.41h10.49v-4.44h0Zm-88.33,0h-20.57c-1.29,0-2.38,1.05-2.38,2.34v25.13c0,1.29,1.09,2.38,2.38,2.38h20.57v-4.44h-18.52v-8.27h17.3v-4.44h-17.3v-8.27h18.52v-4.44h0Zm-99.76,0h-10.85c-1.29,0-2.38,1.05-2.38,2.34v27.51h4.44v-8.95h8.79c5.77,0,10.45-4.52,10.45-10.33s-4.68-10.57-10.45-10.57h0Zm-8.79,16.46v-12.02h8.79c3.27,0,6.01,2.78,6.01,6.13s-2.66,5.89-6.01,5.89h-8.79Zm-84.58-16.46h-4.44v27.47c0,1.29,1.09,2.38,2.38,2.38h20.01v-4.44h-17.95v-25.41h0Zm-24.66,0h-20.57c-1.29,0-2.38,1.05-2.38,2.34v25.13c0,1.29,1.09,2.38,2.38,2.38h20.57v-4.44h-18.51v-8.27h17.3v-4.44h-17.3v-8.27h18.51v-4.44h0Zm-39.14,0h0Zm0,0h-4.8l-9.56,22.47-9.6-22.47h-4.8l12.34,28.8c.36,.85,1.21,1.41,2.14,1.41s1.69-.56,2.06-1.41l12.22-28.8h0Zm-44.94,0h-20.57c-1.29,0-2.38,1.05-2.38,2.34v25.13c0,1.29,1.09,2.38,2.38,2.38h20.57v-4.44h-18.51v-8.27h17.31v-4.44h-17.31v-8.27h18.51v-4.44h0Zm-55.81,0H5.26c-1.29,0-2.26,1.01-2.26,2.26v25.33c0,1.25,1.01,2.26,2.3,2.26H14.66c8.35,0,15.05-6.61,15.05-14.92s-6.74-14.92-15.05-14.92h0Zm-7.22,25.41v-20.98h7.22c5.89,0,10.61,4.64,10.61,10.49-.04,5.85-4.68,10.49-10.61,10.49H7.44Z" ref={circleThreeTextLabs} />
               </svg>
              </div>
            </div>
            <div className="bubFour">
             <div className="bubbleRow bubbleRowRight">
              <svg viewBox="0 0 581 581" className="bubbleSvgTwo" onClick={handleUI}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2 circle-2-orange" cx="290.5" cy="290.5" r="284" ref={circleFourLabs} />
                <path transform="translate(135, 260)" className="circleOneText" d="M299.07,3h0Zm0,0h-6.56l-10.24,13.92-10.24-13.92h-6.56l13.52,18.4-13.52,18.4h6.56l10.24-13.92,10.24,13.92h6.56l-13.52-18.4,13.52-18.4h0Zm-55.56,0h-5.47V24.03c0,5.87-4.77,10.59-10.64,10.59s-10.69-4.72-10.69-10.59V3h-5.47V24.03c0,8.9,7.26,16.11,16.16,16.11s16.11-7.21,16.11-16.11V3h0Zm-83.02,0h0Zm0,0h-5.47l-19.24,46.74h5.52L160.49,3h0Zm-72.45,0h-27.84v5.47h11.19v25.85h-11.19v5.47h27.84v-5.47h-11.19V8.47h11.19V3h0Zm-52.77,0h-5.47V24.03c0,5.87-4.77,10.59-10.64,10.59s-10.69-4.72-10.69-10.59V3H3V24.03c0,8.9,7.26,16.11,16.16,16.11s16.11-7.21,16.11-16.11V3h0Z" ref={circleFourTextLabs}/>
               </svg>
              </div>
            </div>
            {/* <div className="bubFive">
             <div className="bubbleRow bubbleRowLeft">
              <svg viewBox="0 0 581 581" className="bubbleSvgFive" onClick={handleUI}>
                <circle className="circle-1" cx="290.5" cy="290.5" r="290.5"/>
                <circle className="circle-2 circle-2-orange" cx="290.5" cy="290.5" r="284" ref={circleFourLabs} />
                <path transform="translate(135, 260)" className="circleOneText" d="M299.07,3h0Zm0,0h-6.56l-10.24,13.92-10.24-13.92h-6.56l13.52,18.4-13.52,18.4h6.56l10.24-13.92,10.24,13.92h6.56l-13.52-18.4,13.52-18.4h0Zm-55.56,0h-5.47V24.03c0,5.87-4.77,10.59-10.64,10.59s-10.69-4.72-10.69-10.59V3h-5.47V24.03c0,8.9,7.26,16.11,16.16,16.11s16.11-7.21,16.11-16.11V3h0Zm-83.02,0h0Zm0,0h-5.47l-19.24,46.74h5.52L160.49,3h0Zm-72.45,0h-27.84v5.47h11.19v25.85h-11.19v5.47h27.84v-5.47h-11.19V8.47h11.19V3h0Zm-52.77,0h-5.47V24.03c0,5.87-4.77,10.59-10.64,10.59s-10.69-4.72-10.69-10.59V3H3V24.03c0,8.9,7.26,16.11,16.16,16.11s16.11-7.21,16.11-16.11V3h0Z" ref={circleFourTextLabs}/>
               </svg>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}
