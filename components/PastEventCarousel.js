import { Fragment, useState } from 'react';
// import ReactHtmlParser from 'react-html-parser';
// import Slider from 'react-slick';
const PastEventCarousel = ({ event, index }) => {
  const [nav1, setNav1] = useState();
  const [nav2, setNav2] = useState();

  const videoLinkRejax =
    /(?:youtu\.be\/|youtube\.com(?:\/embed\/|\/v\/|\/watch\?v=|\/user\/\S+|\/ytscreeningroom\?v=))([\w\-]{10,12})\b/;

  //for carousel
  const settings1 = {
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: true,
  };

  // const settings2 = {
  //   infinite: false,
  //   responsive: [
  //     {
  //       breakpoint: 1024,
  //       settings: {
  //         slidesToShow: 2,
  //         slidesToScroll: 2,
  //         initialSlide: 2,
  //       },
  //     },
  //     {
  //       breakpoint: 600,
  //       settings: {
  //         slidesToShow: 4,
  //       },
  //     },
  //     {
  //       breakpoint: 480,
  //       settings: {
  //         slidesToShow: 2,
  //       },
  //     },
  //   ],
  // };

  var settings2 = {
    dots: true,
    // infinite: false,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 6,
    initialSlide: 6,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 6,
          slidesToScroll: 6,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 4,
          initialSlide: 4,
          // infinite: true,
          // dots: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        },
      },
    ],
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
            <p className='desc'>{ReactHtmlParser(event.event_description)}</p>
          </div>
        </div>
      </div>
      <div className='slider_container'>
        {/* {(event.event_images || event.video_link) && (
          <Slider
            asNavFor={nav2}
            ref={(slider1) => setNav1(slider1)}
            className='slider_nav_cs'
            {...settings1}
          >
            {event.video_link && (
              <div>
                {event.video_link.match(videoLinkRejax)?.[1] && (
                  <iframe
                    src={`${event.video_link}?autoplay=1&loop=1&playlist=${
                      event.video_link.match(videoLinkRejax)[1]
                    }`}
                    title='YouTube video player'
                    frameBorder='0'
                    allowFullScreen
                    className='past-event-iframe'
                  ></iframe>
                )}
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

        {(event.event_images || event.video_link) && (
          <Slider
            {...settings2}
            asNavFor={nav1}
            ref={(slider2) => setNav2(slider2)}
            // slidesToShow={6}
            swipeToSlide={true}
            focusOnSelect={true}
            className='slider_for_cs past-events-slider-bottom'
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
        )} */}
      </div>
    </Fragment>
  );
};

export default PastEventCarousel;
