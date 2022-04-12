import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import BaseSoldNftCardAuction from '../../components/BaseNftCardAuction';
import { isArray, isObject } from 'lodash';
import AuctionTimer from '../../components/AuctionTimer';
import { DownOutlined, UpOutlined } from '@ant-design/icons';
import {
  bidTrackerFunc,
  checkAuctionStage,
  getEthToDollarPrice,
} from '../../src/utils/helper';
import VoneHeader from '../../components/VoneHeader';
import VoneFooter from '../../components/VoneFooter';
import { equalTo, onValue, orderByChild, query, ref } from 'firebase/database';
import { db } from '../../firebase';
import { fetchNftByEventName } from '../../src/services/nft';
import { replace, startCase } from 'lodash';
import { fetchNftBundleByEventName } from '../../src/services/bundle';
import BaseSoldNftBundleCardAuction from '../../components/BaseNftBundleCardAuction';
import { Button, Select } from 'antd';

//spinner
let spinner = (
  <div className='site-spinner'>
    <div className='spin-loader' aria-hidden='true'></div>
  </div>
);

const Events = (props) => {
  const router = useRouter();
  const { id } = router.query;
  const [nftDataObj, setNftDataObj] = useState({});
  const [nftBundleDataObj, setNftBundleDataObj] = useState({});

  // --------------
  const [nftAndBundleDataArray, setNftAndBundleDataArray] = useState([]);
  const [nftAndBundleFilteredDataArray, setNftAndBundleFilteredDataArray] =
    useState([]);
  const [collectionArray, setCollectionArray] = useState([]);
  // --------------

  const [eventDetail, setEventDetail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [liveEthPriceInDollar, setLiveEthPriceInDollar] = useState(false);
  const [auctionStage, setAuctionStage] = useState('');
  const eventTitle = eventDetail.event_name;

  useEffect(() => {
    const interval = setInterval(() => {
      convertEthToDollar();
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const convertEthToDollar = async () => {
    const data = await getEthToDollarPrice();
    data?.data && data?.data?.USD && setLiveEthPriceInDollar(data?.data?.USD);
  };

  useEffect(() => {
    let auctionInterval;
    if (eventDetail) {
      let stage;
      auctionInterval = setInterval(() => {
        stage = checkAuctionStage(
          eventDetail.event_auction_start,
          eventDetail.event_auction_end
        );
        setAuctionStage(stage);
        if (stage === 'AUCTION_ENDED') {
          setAuctionStage(stage);
          clearInterval(auctionInterval);
        }
      }, 1000);
    }
    return () => {
      clearInterval(auctionInterval);
    };
  }, [eventDetail]);

  useEffect(() => {
    setLoading(true);
    id &&
      Promise.all([
        fetchNftByEventNameFunc(id),
        fetchNftBundleByEventNameFunc(id),
        fetchEventByEventNameFunc(id),
      ])
        .then((result) => {
          let tempNftAndBundleDataObj = { ...result[0], ...result[1] };
          let tempNftAndBundleDataArray = [];

          Object.keys(tempNftAndBundleDataObj).map((key) => {
            tempNftAndBundleDataArray.push({
              ...tempNftAndBundleDataObj[key],
              key: key,
            });
          });
          const uniqueCollection = [
            ...new Set(
              Object.values(tempNftAndBundleDataArray)
                .map((item) => item.collection_name)
                .filter((item) => item && item)
            ),
          ];
          uniqueCollection &&
            isArray(uniqueCollection) &&
            setCollectionArray(uniqueCollection);
          setNftAndBundleDataArray(tempNftAndBundleDataArray);
          setNftAndBundleFilteredDataArray(tempNftAndBundleDataArray);
          setLoading(false);
        })
        .catch(() => {
          setLoading(false);
        });
  }, [id]);

  //for fetch nft by event name
  const fetchNftByEventNameFunc = async (id) => {
    return new Promise(async (res, rej) => {
      try {
        const data = await fetchNftByEventName(id);
        // data && isObject(data) && setNftDataObj(data);
        if (data && isObject(data)) {
          res(data);
        } else {
          res({});
        }
      } catch (err) {
        rej(err);
      }
    });
  };
  //for fetch nft by event name
  const fetchNftBundleByEventNameFunc = async (id) => {
    return new Promise(async (res, rej) => {
      try {
        const data = await fetchNftBundleByEventName(id);
        // data && isObject(data) && setNftBundleDataObj(data);
        if (data && isObject(data)) {
          res(data);
        } else {
          res({});
        }
      } catch (err) {
        rej(err);
      }
    });
  };

  //fetch event details
  const fetchEventByEventNameFunc = async (id) => {
    return new Promise(async (res, rej) => {
      try {
        const eventRef = query(
          ref(db, 'events'),
          orderByChild(`event_name`),
          equalTo(id.trim())
        );
        onValue(eventRef, (snapshot) => {
          const data = snapshot.val();
          data && isObject(data) && setEventDetail(Object.values(data)[0]);
          res();
        });
      } catch (err) {
        console.log(err.message);
        rej(err);
      }
    });
  };

  //sortData ASC & DESC
  const sortData = (order) => {
    let tempDataArray = [...nftAndBundleFilteredDataArray];
    tempDataArray = tempDataArray.map((obj) => {
      const bid = bidTrackerFunc(
        eventDetail.event_auction_start,
        eventDetail.event_auction_end,
        obj
      );
      return { ...obj, ...(bid.value && { price: bid.value }) };
    });
    // console.log({ nftBundleDataObj });
    // console.log({ nftDataObj });
    if (order === 'ASC') {
      tempDataArray.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    } else {
      tempDataArray.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
    }
    setNftAndBundleFilteredDataArray(tempDataArray);
  };

  const handleFilter = (collection) => {
    let tempDataArray = [...nftAndBundleDataArray];
    if (collection) {
      tempDataArray = tempDataArray.filter((obj) => {
        if (obj.nft_type === 'single_nft') {
          if (obj.collection_name === collection) {
            return true;
          }
        } else {
          // if (Object.keys(obj.collections).includes(collection)) {
          return true;
          // }
        }
      });
    }
    setNftAndBundleFilteredDataArray(tempDataArray);
  };

  return (
    <>
      {loading ? (
        spinner
      ) : (
        <>
          <VoneHeader {...props} />
          <section className='auction-section'>
            <div className='container'>
              <div className='row'>
                <div className='col col-12 mx-auto'>
                  <div className='auction-section-title'>
                    <h1 className='title'>
                      {startCase(replace(eventTitle, '-', ' '))}
                    </h1>
                    <label className='sub-title'>About the event</label>
                    <div className='event-page-img-cont'>
                      {eventDetail?.event_image ? (
                        <img
                          className='title-img'
                          src={`${process.env.NEXT_PUBLIC_API_URL}${eventDetail?.event_image}`}
                          alt={'profile'}
                        />
                      ) : (
                        <img
                          className='title-img'
                          src={'../imgs/vone-hompage-assets/jimmy.png'}
                          alt={'profile'}
                        />
                      )}
                    </div>

                    <p className='desc'>{eventDetail.event_description}</p>
                  </div>
                </div>
              </div>

              <div className='row'>
                {eventDetail && (
                  <AuctionTimer
                    eventAuctionStart={eventDetail.event_auction_start}
                    eventAuctionEnd={eventDetail.event_auction_end}
                    page='event'
                    eventDetail={eventDetail}
                    key={`${eventDetail.event_auction_end}_${eventDetail?.event_auction_start}_${auctionStage}`}
                    auctionStage1={auctionStage}
                  />
                )}
                <div className='filter-wrapper'>
                  <div className='asc-des-data'>
                    <div>Sort By Price:</div>
                    <Button onClick={() => sortData('ASC')}>
                      <UpOutlined />
                    </Button>
                    <Button onClick={() => sortData('DES')}>
                      <DownOutlined />
                    </Button>
                  </div>
                  <div className='filter-by-collection'>
                    {eventDetail && eventDetail?.vault_collections && (
                      <Select
                        allowClear
                        style={{ width: '100%' }}
                        placeholder='Filter by Collection'
                        filterOption={(input, option) =>
                          option.children
                            .toLowerCase()
                            .indexOf(input.toLowerCase()) >= 0
                        }
                        filterSort={(optionA, optionB) =>
                          optionA.children
                            .toLowerCase()
                            .localeCompare(optionB.children.toLowerCase())
                        }
                        onChange={handleFilter}
                      >
                        {collectionArray.map((key, index) => (
                          <Select.Option key={index} value={key}>
                            {key}
                          </Select.Option>
                        ))}
                        {/* {Object.keys(eventDetail.vault_collections).map(
                          (key, index) => (
                            <Select.Option key={index} value={key}>
                              {key}
                            </Select.Option>
                          )
                        )} */}
                      </Select>
                    )}
                  </div>
                </div>
                {nftAndBundleFilteredDataArray.map((obj, index) =>
                  obj.nft_type === 'single_nft' ? (
                    <BaseSoldNftCardAuction
                      listPrice={obj.starting_bid}
                      dollars={liveEthPriceInDollar}
                      floor={obj.floor_price}
                      collection={obj.collection_name}
                      url={obj.url}
                      extension={obj.type}
                      key={index}
                      tokenId={obj.token_id}
                      contractAddress={obj.contract_address}
                      nftData={obj}
                      eventDetail={eventDetail}
                    />
                  ) : (
                    <BaseSoldNftBundleCardAuction
                      nftBundleData={obj}
                      id={obj.key}
                      key={index}
                      eventDetail={eventDetail}
                    />
                  )
                )}
                {/* {Object.keys(nftBundleDataObj).map((key, index) => (
                  <BaseSoldNftBundleCardAuction
                    nftBundleData={nftBundleDataObj[key]}
                    id={key}
                    key={index}
                    eventDetail={eventDetail}
                  />
                ))}
                {Object.values(nftDataObj).map((value, index) => (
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
                    eventDetail={eventDetail}
                  />
                ))} */}
              </div>
            </div>
          </section>
          <VoneFooter />
        </>
      )}
    </>
  );
};

export default Events;
