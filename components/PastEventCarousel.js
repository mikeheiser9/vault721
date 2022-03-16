import { Fragment, useState } from 'react';
import Slider from 'react-slick';
const PastEventCarousel = ({ event, index }) => {
  const [nav1, setNav1] = useState();
  const [nav2, setNav2] = useState();

  //for carousel
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  };

  return (
    <Fragment>
      <div className={`row section-seprate ${index === 0 && 'no-line'}`}>
        <div className='col col-12 mx-auto'>
          <div className='auction-section-title'>
            {event?.event_image ? (
              <img
                className='title-img'
                src={`${process.env.NEXT_PUBLIC_API_URL}${event?.event_image}`}
                alt={'profile'}
              />
            ) : (
              <img
                className='title-img'
                src={'../imgs/vone-hompage-assets/jimmy.png'}
                alt={'profile'}
              />
            )}
            <h1 className='title'>{event.event_name}</h1>

            <div className='duration'>
              <label>Miami Boat Week</label>
              <p>02.19.2022</p>
            </div>
            <p className='desc'>{event.event_description}</p>
          </div>
        </div>
      </div>
      <div className='slider_container'>
        {(event.event_images || event.video_link) && (
          <Slider
            asNavFor={nav2}
            ref={(slider1) => setNav1(slider1)}
            className='slider_nav_cs'
            {...settings}
          >
            {event.video_link && (
              <div>
                <iframe
                  src={`${event.video_link}?autoplay=1&mute=1&loop=1&color=white&controls=0`}
                  frameBorder='0'
                  controls='0'
                ></iframe>
              </div>
            )}
            {event.event_images &&
              event.event_images.map((fileName, index) => (
                <div key={index}>
                  <img src={`${process.env.NEXT_PUBLIC_API_URL}${fileName}`} />
                </div>
              ))}
          </Slider>
        )}
        {/* {console.log(event.event_images?.length)} */}
        {console.log(
          event.event_images?.length >= 6
            ? 6
            : event.video_link
            ? event.event_images?.length
              ? event.event_images?.length + 1
              : 1
            : event.event_images?.length
            ? event.event_images?.length
            : 0
        )}
        {(event.event_images || event.video_link) && (
          <Slider
            asNavFor={nav1}
            ref={(slider2) => setNav2(slider2)}
            slidesToShow={
              event.event_images?.length >= 6
                ? 6
                : event.video_link
                ? event.event_images?.length
                  ? event.event_images?.length + 1
                  : 1
                : event.event_images?.length ?? 0
            }
            swipeToSlide={true}
            focusOnSelect={true}
            className='slider_for_cs past-event-slider-bottom'
          >
            {event.video_link && (
              <div>
                <img src='/images/video-icon.png' alt=''></img>
              </div>
            )}
            {event.event_images &&
              event.event_images.map((fileName, index) => (
                <div key={index}>
                  <img src={`${process.env.NEXT_PUBLIC_API_URL}${fileName}`} />
                </div>
              ))}
          </Slider>
        )}
      </div>
    </Fragment>
  );
};

export default PastEventCarousel;
