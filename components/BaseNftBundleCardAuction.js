import { useEffect, useState, createRef } from 'react';
import { bidTrackerFunc, eventNftBidTitleByStage } from '../src/utils/helper';
import Link from 'next/link';
import { Carousel } from 'antd';
import { fetchNFTByID } from '../src/services/nft';

export default function BaseSoldNftBundleCardAuction(props) {
  const [bidState, setBidState] = useState(false);
  const [nftArrayState, setNftArrayState] = useState([]);
  const { bundle_name } = props.nftBundleData;
  const [autoplayCarousel, setAutoplayCarousel] = useState(true);

  useEffect(() => {
    if (props.nftBundleData) {
      fetchBundleNft();
    }
  }, [props.nftBundleData]);

  useEffect(() => {
    if (props.nftBundleData && props.eventDetail) {
      const bid = bidTrackerFunc(
        props.eventDetail.event_auction_start,
        props.eventDetail.event_auction_end,
        props.nftBundleData
      );
      if (bid.stage === 5) {
        if (!props.nftBundleData.is_sold) {
          setBidState({ ...bid, stage: 8 });
        } else {
          setBidState({ ...bid, stage: 9 });
        }
      } else {
        setBidState(bid);
      }
    }
  }, [props.nftBundleData, props.eventDetail]);

  const fetchBundleNft = () => {
    let nftArray = [];

    let nftPromiseArray = [];
    Object.keys(props.nftBundleData.nft_bundle).forEach(async (key) => {
      nftPromiseArray.push(
        new Promise(async (res, rej) => {
          try {
            const data = await fetchNFTByID(key);
            data ? res(data) : rej(false);
          } catch (err) {
            rej(err);
          }
        })
      );
    });

    Promise.all(nftPromiseArray)
      .then((res) => {
        res.forEach((nft) => {
          nft && nftArray.push(Object.values(nft)[0]);
        });
        setNftArrayState(nftArray);
      })
      .catch((err) => {
        console.log('error', err.message);
      });
  };

  const settings = {
    appendDots: (dots) => (
      <div
        onClick={(e) => {
          setAutoplayCarousel(false);
          e.preventDefault();
        }}
      >
        <ul style={{ margin: '0px' }}> {dots} </ul>
      </div>
    ),
    customPaging: (i) => (
      <div
        style={{
          width: '30px',
          backgroundColor: '#ddd',
          border: '1px blue solid',
        }}
      >
        {i + 1}
      </div>
    ),
  };

  return (
    <>
      <Link
        passHref
        href={`/nft-bundle/${props.id}?event=${props?.eventDetail?.event_name}`}
      >
        <div className='col col-3 auction-bundle-card  auction-card-column bundle-nft-card'>
          <div className='auction-card'>
            <div className='card-header'>
              <div className='auction-card-title'>
                <span>{eventNftBidTitleByStage[bidState.stage]}</span>
              </div>
              <div className='auction-card-price'>
                <p>
                  <span>{bidState.value} ETH</span>
                </p>
              </div>
            </div>
            <div className='card-body'>
              {!(nftArrayState.length > 0) ? (
                <div className='auction-asset-wrapper as-loading'>
                  <div className='site-spinner'>
                    <div className='spin-loader' aria-hidden='true'></div>
                  </div>
                </div>
              ) : (
                <Carousel
                  {...settings}
                  autoplay={autoplayCarousel}
                  dotPosition={'bottom'}
                >
                  {nftArrayState.map((nft, index) => (
                    <div className='auction-asset-wrapper' key={index}>
                      {nft.type === 'video/mp4' || nft.type === 'video/mov' ? (
                        <video
                          src={nft.url}
                          type={'video/mp4'}
                          autoPlay
                          muted
                          loop
                          playsInline
                        />
                      ) : (
                        <img src={nft.url} alt={'nft'} />
                      )}
                    </div>
                  ))}
                </Carousel>
              )}
              <div className='auction-asset-details'>
                <p>{bundle_name}</p>
              </div>
              <div className='auction-asset-colletion-wrap'></div>
            </div>
          </div>
        </div>
      </Link>
    </>
  );
}
