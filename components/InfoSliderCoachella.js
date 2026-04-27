import { useState, useRef, useEffect } from 'react';

const SLIDE_COUNT = 3;

export default function InfoSliderCoachella() {
  const [index, setIndex] = useState(0);
  const innerRef = useRef(null);

  const go = (delta) => {
    setIndex((i) => {
      const next = i + delta;
      if (next < 0) return SLIDE_COUNT - 1;
      if (next >= SLIDE_COUNT) return 0;
      return next;
    });
  };

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    el.style.transform = `translateX(-${(index * 100) / SLIDE_COUNT}%)`;
  }, [index]);

  return (
    <div className='isc-info-slider-cont'>
      <div
        className='isc-slides-container'
        style={{ overflow: 'hidden', width: '100%' }}
      >
        <div
          ref={innerRef}
          className='isc-slides-inner'
          style={{
            display: 'flex',
            width: `${SLIDE_COUNT * 100}%`,
            transition: 'transform 0.35s ease-out',
          }}
        >
          <div
            className='isc-slide'
            style={{ flex: `0 0 ${100 / SLIDE_COUNT}%` }}
          >
            <div className='isc-slide-inner-cont' id='iscSlide1'>
              <h1>Vault721</h1>
              <h2>Live Silent NFT Auction</h2>
              <h3>OFF THE CHAIN</h3>
              <h4>NFT Miami x Bitcoin Week</h4>
              <h4>April 1-9</h4>
              <button className={'isc-slide-btn-primary'} type='button'>
                <p>Learn More</p>
              </button>
            </div>
          </div>
          <div
            className='isc-slide'
            style={{ flex: `0 0 ${100 / SLIDE_COUNT}%` }}
          >
            <div className='isc-slide-inner-cont' id='iscSlide2'>
              <div className='isc-slide-side-by'>
                <h1>Vault721</h1>
                <h2> Presents:</h2>
              </div>
              <h2>The First Ever NFT Hotel Takeover</h2>
              <h3>Villa Royale, Palm Springs</h3>
              <h4>Coachella Weekend 1</h4>
              <h4>April 15-18</h4>
              <button className={'isc-slide-btn-primary'} type='button'>
                <p>Learn More</p>
              </button>
            </div>
          </div>
          <div
            className='isc-slide'
            style={{ flex: `0 0 ${100 / SLIDE_COUNT}%` }}
          >
            <div className='isc-slide-inner-cont' id='iscSlide3'>
              <div className='isc-slide-side-by'>
                <h1>Vault721</h1>
                <h2> Presents:</h2>
              </div>
              <h2>Formula 1 Miami</h2>
              <h4>Were doing things</h4>
              <h4>May 7</h4>
              <button className={'isc-slide-btn-primary'} type='button'>
                <p>Learn More</p>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className='isc-controls'>
        <button id='iscPrevButton' type='button' onClick={() => go(1)}>
          Prev
        </button>
        <button id='iscNextButton' type='button' onClick={() => go(-1)}>
          Next
        </button>
      </div>
    </div>
  );
}
