import { useState, useEffect } from 'react';
import gsap from 'gsap';
import Draggable from 'gsap/dist/Draggable';
import InertiaPlugin from 'gsap/dist/InertiaPlugin';

export default function InfoSliderCoachella() {

// start slider functionality

gsap.registerPlugin(Draggable, InertiaPlugin);

// var autoPlay = useState(true)

var slideDelay = 1.5;
var slideDuration = 0.3;
let snapX;

var slides = document.querySelectorAll(".is-slide");
var progressWrap = gsap.utils.wrap(0, 1);

var numSlides = slides.length;

gsap.set(slides, {
    xPercent: i => i * 100
});

var wrap = gsap.utils.wrap(-100, (numSlides - 1) * 100);
var timer = gsap.delayedCall(slideDelay);

var animation = gsap.to(slides, {
    xPercent: "+=" + (numSlides * 100),
    duration: 1,
    ease: "none",
    paused: true,
    repeat: -1,
    modifiers: {
      xPercent: wrap
    }
  });

var proxy = document.createElement("div");
var slideAnimation = gsap.to({}, {});
var wrapWidth = 0;
var slideWidth = window.innerWidth - slides[0]?.getBoundingClientRect().right;

var draggable = new Draggable(proxy, {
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



window.addEventListener("resize", resize);

function updateDraggable() {
    timer.restart(true);
    slideAnimation.kill();
    this.update();
}

var animateSlides = (direction) => {
    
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
        <div className='isc-info-slider-cont'>
           <div className="isc-slides-container">
            <div className="isc-slides-inner">
                <div className="isc-slide">
                 <div className='isc-slide-inner-cont' id='iscSlide1'>
                    <h1>Vault721</h1>
                    <h2>Live Silent NFT Auction</h2>
                    <h3>OFF THE CHAIN</h3>
                    <h4>NFT Miami x Bitcoin Week</h4>
                    <h4>April 1-9</h4>
                    <button className={"isc-slide-btn-primary"}><p>Learn More</p></button>
                 </div>
                </div>
                <div className="isc-slide">
                    <div className='isc-slide-inner-cont' id='iscSlide2'>
                        <div className='isc-slide-side-by'>
                        <h1>Vault721</h1>
                        <h2> Presents:</h2>
                        </div>
                        <h2>The First Ever NFT Hotel Takeover</h2>
                        <h3>Villa Royale, Palm Springs</h3>
                        <h4>Coachella Weekend 1</h4>
                        <h4>April 15-18</h4>
                        <button className={"isc-slide-btn-primary"}><p>Learn More</p></button>
                    </div>
                </div>
                <div className="isc-slide">
                    <div className='isc-slide-inner-cont' id='iscSlide3'>
                        <div className='isc-slide-side-by'>
                        <h1>Vault721</h1>
                        <h2> Presents:</h2>
                        </div>
                        <h2>Formula 1 Miami</h2>
                        <h4>Were doing things</h4>
                        <h4>May 7</h4>
                        <button className={"isc-slide-btn-primary"}><p>Learn More</p></button>
                    </div>
                </div>
            </div>
           </div>
            <div className="isc-controls">
                <button id="iscPrevButton" onClick={()=>animateSlides(1)}>Prev</button>
                <button id="iscNextButton" onClick={()=>animateSlides(-1)}>Next</button>
            </div>
        </div>
    )
}