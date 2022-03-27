import { useState, useEffect, useCallback } from 'react';
import gsap from 'gsap';
import Draggable from 'gsap/dist/Draggable';
import InertiaPlugin from 'gsap/dist/InertiaPlugin';
// import { useCallback } from 'react/cjs/react.production.min';

export default function InfoSlider() {

// start slider functionality

gsap.registerPlugin(Draggable, InertiaPlugin);

// var autoPlay = useState(true)

var slideDelay;
var slideDuration;
let snapX;

var slides;
var progressWrap;

var numSlides;

// gsap.set(slides, {
//     xPercent: i => i * 100
// });

var wrap;
var timer;

var animation;

var proxy;
var slideAnimation; 
var wrapWidth;
var slideWidth;
var draggable;
var animateSlides;

useEffect(() => {
   slideDelay = 1.5;
   slideDuration = 0.3;
   slides = document.querySelectorAll(".is-slide");
   progressWrap = gsap.utils.wrap(0, 1);
   numSlides = slides.length;

   gsap.set(slides, {
    xPercent: i => i * 100
  });

   wrap = gsap.utils.wrap(-100, (numSlides - 1) * 100);
   timer = gsap.delayedCall(slideDelay);
   animation = gsap.to(slides, {
    xPercent: "+=" + (numSlides * 100),
    duration: 1,
    ease: "none",
    paused: true,
    repeat: -1,
    modifiers: {
      xPercent: wrap
    }
  });
   proxy = document.createElement("div");
   slideAnimation = gsap.to({}, {});
   wrapWidth = 0;
   slideWidth = window.innerWidth - slides[0]?.getBoundingClientRect().right;
    draggable = new Draggable(proxy, {
      trigger: ".is-slides-container",
      inertia: true,
      onPress: updateDraggable,
      onDrag: updateProgress,
      onThrowUpdate: updateProgress,
      snap: {     
        x: snapX
      }
    });
    resize();
},[])

window.addEventListener("resize", resize);

function updateDraggable() {
    timer.restart(true);
    slideAnimation.kill();
    this.update();
}

function animateSlides(direction) {
    
    timer.restart(true);
    slideAnimation.kill();
    
    var x = snapX(gsap.getProperty(proxy, "x") + direction * slideWidth);
    slideAnimation = gsap.to(proxy, {
      x: x,
      duration: slideDuration,
      onUpdate: updateProgress
    });  
}
  
  function autoPlay () {
    if (draggable.isPressed || draggable.isDragging || draggable.isThrowing) {
      timer.restart(true);
    } else {
      animateSlides(-1);
    }
  }
  
  function updateProgress() { 
    animation.progress(progressWrap(gsap.getProperty(proxy, "x") / wrapWidth));
  }
  
  function resize() {
    var norm = (gsap.getProperty(proxy, "x") / wrapWidth) || 0;
    
    wrapWidth = slideWidth * numSlides;
    snapX = gsap.utils.snap(slideWidth);
    
    gsap.set(proxy, {
      x: norm * wrapWidth
    });
    
    slideAnimation.progress(1);
  }

// end slider functionality

    return (
        <div className='is-info-slider-cont'>
           <div className="is-slides-container">
            <div className="is-slides-inner">
                <div className="is-slide">
                 <div className='is-slide-inner-cont' id='isSlide1'>
                    <h1>Vault721</h1>
                    <h2>Live Silent NFT Auction</h2>
                    <h3>OFF THE CHAIN</h3>
                    <h4>NFT Miami x Bitcoin Week</h4>
                    <h4>April 1-9</h4>
                    <button className={"is-slide-btn-primary"}><p>Learn More</p></button>
                 </div>
                </div>
                <div className="is-slide">
                    <div className='is-slide-inner-cont' id='isSlide2'>
                        <div className='is-slide-side-by'>
                        <h1>Vault721</h1>
                        <h2> Presents:</h2>
                        </div>
                        <h2>The First Ever NFT Hotel Takeover</h2>
                        <h3>Villa Royale, Palm Springs</h3>
                        <h4>Coachella Weekend 1</h4>
                        <h4>April 15-18</h4>
                        <button className={"is-slide-btn-primary"}><p>Learn More</p></button>
                    </div>
                </div>
                <div className="is-slide">
                    <div className='is-slide-inner-cont' id='isSlide3'>
                        <div className='is-slide-side-by'>
                        <h1>Vault721</h1>
                        <h2> Presents:</h2>
                        </div>
                        <h2>Formula 1 Miami</h2>
                        <h4>Were doing things</h4>
                        <h4>May 7</h4>
                        <button className={"is-slide-btn-primary"}><p>Learn More</p></button>
                    </div>
                </div>
            </div>
           </div>
            <div className="is-controls">
                <button id="isPrevButton" onClick={()=>animateSlides(1)}>Prev</button>
                <button id="isNextButton" onClick={()=>animateSlides(-1)}>Next</button>
            </div>
        </div>
    )
}