import { useEffect, useState } from 'react';
import { fetchNFTByOwnerAddress } from '../../src/services/nft';
import { fetchNFTBundleByOwnerAddress } from '../../src/services/bundle';
import BaseSoldNftCardAuction from '../../components/BaseNftCardAuction';
import BaseSoldNftBundleCardAuction from '../../components/BaseNftBundleCardAuction';
import { getEthToDollarPrice } from '../../src/utils/helper';
import { isObject } from 'lodash';
import { fetchAllEvents } from '../../src/services/event';
import { isEqual } from 'lodash';
import VoneHeader from '../../components/VoneHeader';

const Account = (props) => {
  const { address } = props;

  const [nftDataObj, setNftDataObj] = useState({});
  const [nftBundleDataObj, setNftBundleDataObj] = useState({});
  const [loading, setLoading] = useState(false);
  const [eventsDetail, setEventsDetail] = useState({});
  const [liveEthPriceInDollar, setLiveEthPriceInDollar] = useState(false);
  const [currentTab, setCurrentTab] = useState('NFTs');

  useEffect(() => {
    setLoading(true);
    address &&
      Promise.all([
        fetchNFTByOwnerAddressFunc(address),
        fetchNFTBundleByOwnerAddressFunc(address),
        fetchEventByEventNameFunc(),
      ])
        .then((res) => {
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
  }, [address]);

  useEffect(() => {
    const interval = setInterval(() => {
      convertEthToDollar();
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  //fetch event details
  const fetchEventByEventNameFunc = async (id) => {
    try {
      const data = await fetchAllEvents();
      setEventsDetail(data);
      return true;
    } catch (err) {
      console.log(err.message);
      return false;
    }
  };

  //get nft's
  const fetchNFTByOwnerAddressFunc = async (address) => {
    try {
      const data = await fetchNFTByOwnerAddress(address);
      data && isObject(data) && setNftDataObj(data);
      return true;
    } catch (err) {
      console.log(err.message);
      return false;
    }
  };

  //get bundles
  const fetchNFTBundleByOwnerAddressFunc = async (address) => {
    try {
      const data = await fetchNFTBundleByOwnerAddress(address);
      data && isObject(data) && setNftBundleDataObj(data);
      return true;
    } catch (err) {
      console.log(err.message);
      return false;
    }
  };

  //live ether price
  const convertEthToDollar = async () => {
    const data = await getEthToDollarPrice();
    data?.data && data?.data?.USD && setLiveEthPriceInDollar(data?.data?.USD);
  };

  const getEventByNftDataFunc = (value, collection) => {
    const eventData = Object.values(eventsDetail).find((event) => {
      if (event.vault_collections && value[collection]) {
        if (
          isEqual(
            Object.keys(event.vault_collections),
            Object.keys(value[collection])
          )
        ) {
          return event;
        } else {
          return false;
        }
      }
    });
    return eventData;
  };

  //spinner
  let spinner = (
    <div className='site-spinner'>
      <div className='spin-loader' aria-hidden='true'></div>
    </div>
  );

  return (
    <div>
      <VoneHeader {...props} />
      {loading ? (
        spinner
      ) : (
        <section className='auction-section'>
          <div className='container'>
            <div className='row nft_platform_header'>
              <div className='col col-12 mx-auto'>
                <div className='auction-section-title'>
                  <img
                    className='title-img'
                    src={'../imgs/vone-hompage-assets/jimmy.png'}
                    alt={'profile'}
                  />
                  <h1 className='title'>Notorious N.F.T</h1>
                  <p className='user_cs_name'>@notoriousnft</p>
                  <p className='para_text'>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.{' '}
                  </p>
                  <div className='ff_wrapper'>
                    <span className='following'>420 Following</span>
                    <span className='followers'>6.9M Followers</span>
                  </div>
                  <div className='crp_box_wrapper'>
                    <div className='inner_wrapper'>
                      <div className='crp_box'>
                        <div className='inner_wrapper'>
                          <p className='label'>Est Value</p>
                          <div className='gs_label'>6.96</div>
                          <div className='price'>$69,000 USD</div>
                        </div>
                      </div>
                      <div className='crp_box'>
                        <div className='inner_wrapper'>
                          <p className='label'>Est Value</p>
                          <div className='gs2_label'>Whale 1</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className='follow_btn'>FOLLOW</button>
                </div>
              </div>
            </div>
            <div className='tabbing_cs'>
              <ul>
                <li
                  className={`${currentTab === 'POAPs' ? 'active' : ''}`}
                  onClick={() => setCurrentTab('POAPs')}
                >
                  <div>POAPs</div>
                </li>
                <li
                  className={`${currentTab === 'NFTs' ? 'active' : ''}`}
                  onClick={() => setCurrentTab('NFTs')}
                >
                  <div>NFTs</div>
                </li>
                <li
                  className={`${currentTab === 'ForAuction' ? 'active' : ''}`}
                  onClick={() => setCurrentTab('ForAuction')}
                >
                  <div>For Auction</div>
                </li>
              </ul>
            </div>
            <div className='row'>
              {Object.values(nftDataObj).length > 0 &&
                Object.values(nftDataObj).map((value, index) => (
                  <BaseSoldNftCardAuction
                    listPrice={value.starting_bid}
                    dollars={liveEthPriceInDollar}
                    floor={value.floor_price}
                    collection={value.collection_name}
                    url={value.url}
                    extension={value.type}
                    key={index}
                    tokenId={value.token_id}
                    contractAddress={value.contract_address}
                    nftData={value}
                    eventDetail={
                      getEventByNftDataFunc(value, 'vault_collections') ?? false
                    }
                  />
                ))}
              {Object.keys(nftBundleDataObj).map((key, index) => (
                <BaseSoldNftBundleCardAuction
                  nftBundleData={nftBundleDataObj[key]}
                  id={key}
                  key={index}
                  eventDetail={
                    getEventByNftDataFunc(
                      nftBundleDataObj[key],
                      'collection'
                    ) ?? false
                  }
                ></BaseSoldNftBundleCardAuction>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Account;
