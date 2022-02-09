import { Spin } from 'antd';
import { isObject } from 'lodash';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import AuctionBidFeed from '../../../components/AuctionBidFeed';
import AuctionTimer from '../../../components/AuctionTimer';
import NftBidTrack from '../../../components/NftBidTrack';
import PlaceBidButton from '../../../components/PlaceBidButton';
import { fetchNFTByTokenID } from '../../../src/services/nft';

const NftDetail = () => {
  const [nftDataObj, setNftDataObj] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nftId, setNftId] = useState(false);
  const router = useRouter();
  const { id } = router.query;

  useEffect(() => {
    id && fetchNftByEventNameFunc(id);
  }, [id]);

  //for fetch nft by event name
  const fetchNftByEventNameFunc = async (id) => {
    try {
      setLoading(true);
      const data = await fetchNFTByTokenID(id);
      if (data && isObject(data)) {
        setNftId(Object.keys(data)[0]);
        setNftDataObj(Object.values(data)[0]);
      }
      setLoading(false);
    } catch (err) {
      setLoading(false);
    }
  };
  //spinner
  let spinner = (
    <div className='spinner'>
      <Spin size='large' />
    </div>
  );

  return (
    <>
      {loading ? (
        spinner
      ) : (
        <div>
          <div>
            <div>
              {nftDataObj.type === 'video/mp4' ||
              nftDataObj.type === 'video/mov' ? (
                <div className='events-vid-cont'>
                  <video
                    src={nftDataObj.url}
                    type={'video/mp4'}
                    autoPlay
                    muted
                    loop
                  />
                </div>
              ) : (
                <div className='events-img-cont'>
                  <img src={nftDataObj.url} alt={''} />
                </div>
              )}
            </div>
            <div>
              <h4>About</h4>
              <div>{nftDataObj.collection_description}</div>
            </div>
          </div>
          <div>
            <h1>{`${nftDataObj.collection_name}#${nftDataObj.token_id}`}</h1>
            <a
              href={` https://etherscan.io/token/${nftDataObj.contract_address}?a=${nftDataObj.token_id}`}
              target={'_blank'}
              rel='noreferrer'
            >
              View on Etherscan
            </a>
            <span>Collection</span>
            <h5>{nftDataObj.collection_name}</h5>
            {nftDataObj && <NftBidTrack nftDataObj={nftDataObj} />}
            <AuctionTimer
              eventAuctionStart={nftDataObj.auction_start}
              eventAuctionEnd={nftDataObj.auction_end}
            />
            <PlaceBidButton
              eventAuctionStart={nftDataObj.auction_start}
              eventAuctionEnd={nftDataObj.auction_end}
            />
            <AuctionBidFeed nftDataObj={nftDataObj} nftId={nftId} />
          </div>
        </div>
      )}
    </>
  );
};

export default NftDetail;
