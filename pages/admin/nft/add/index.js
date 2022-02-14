import { db } from '../../../../firebase';
import {
  ref,
  onValue,
  push,
  query,
  serverTimestamp,
  orderByChild,
  equalTo,
  update,
} from 'firebase/database';
import axios from 'axios';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useState } from 'react/cjs/react.development';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import NftForm from '../../../../components/admin/nft/NftForm';
import { setWinningBidByNftId } from '../../../../src/services/nft';

const AddNFT = () => {
  const router = useRouter();
  const [form] = Form.useForm();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [loadingDataFromOpensea, setLoadingDataFromOpensea] = useState(false);
  const [nftDataFromOpensea, setNftDataFromOpensea] = useState({});
  const [initialValue, setInitialValue] = useState({});

  const getNftDataFromOpensea = async (values) => {
    const { tokenId, contractAddress } = values;
    try {
      setLoadingDataFromOpensea(true);
      const nftRef = query(
        ref(db, 'nft-data'),
        orderByChild('token_id'),
        equalTo(tokenId)
      );

      onValue(
        nftRef,
        async (snapshot) => {
          const data = snapshot.exists();
          if (data) {
            openNotificationWithIcon('error', 'This nft already exist');
            setLoadingDataFromOpensea(false);
            return;
          } else {
            //****** Testing
            const data = await axios.get(
              `https://testnets-api.opensea.io/api/v1/asset/${contractAddress}/${tokenId}/`
            );
            //****** Live
            // const data = await axios.get(
            //   `https://api.opensea.io/api/v1/asset/${contractAddress}/${tokenId}/`,
            //   {
            //     headers: {
            //       'X-API-KEY': 'e7c9a8f253e9406d879c17077f3f6dff',
            //     },
            //   }
            // );
            if (data?.data) {
              setNftDataFromOpensea(data.data);
              setFormDataFunc(data.data);
            }
            setLoadingDataFromOpensea(false);
          }
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      setLoadingDataFromOpensea(false);
      openNotificationWithIcon('error', err.message);
    }
  };

  const handleSubmitForm = async (values) => {
    setSubmitLoader(true);
    let created = serverTimestamp();
    let auction_start = values.auction_range[0].format();
    let auction_end = values.auction_range[1].format();
    const {
      artist_name,
      collection_name,
      collection_description,
      owner_wallet,
      starting_bid,
      reserve_price,
      vault_collections,
    } = values;
    const {
      token_id,
      asset_contract: { address: contract_address },
    } = nftDataFromOpensea;
    const type = await getImageType(
      nftDataFromOpensea?.animation_original_url
        ? nftDataFromOpensea.animation_original_url
        : nftDataFromOpensea.image_thumbnail_url
    );
    const url = nftDataFromOpensea?.animation_original_url
      ? nftDataFromOpensea.animation_original_url
      : nftDataFromOpensea.image_thumbnail_url;

    const contractType = nftDataFromOpensea?.asset_contract?.schema_name;
    try {
      const nftRef = await ref(db, 'nft-data');
      const newNftRef = await push(nftRef, {
        contract_address,
        token_id,
        collection_name,
        artist_name,
        collection_description,
        owner_wallet,
        starting_bid,
        reserve_price,
        auction_start,
        auction_end,
        created,
        type,
        url,
        ...(contractType && { contractType }),
      });

      const vaultCollectionsRef = await ref(
        db,
        'nft-data/' + newNftRef.key + '/vault_collections'
      );
      vault_collections &&
        vault_collections?.length > 0 &&
        vault_collections.forEach((collection) => {
          update(vaultCollectionsRef, {
            [collection.vault_collection_name]: collection,
          });
        });
      router.push('/admin/nft');
      openNotificationWithIcon('success', 'Nft added successfully!');
      setSubmitLoader(false);
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };

  async function getImageType(url) {
    try {
      let resp = await axios.get(url, {
        responseType: 'stream',
      });
      const contentType = resp.headers['content-type'];
      return contentType;
    } catch (err) {
      return;
    }
  }

  const setFormDataFunc = (data) => {
    let tempInitialValue = {};
    let username = data?.creator?.user?.username;
    let description = data?.collection?.description;
    let name = data?.collection?.name;
    let top_ownerships = data?.top_ownerships;

    tempInitialValue['artist_name'] = username;
    tempInitialValue['collection_name'] = name;
    tempInitialValue['collection_description'] = description;
    if (top_ownerships?.[0]?.owner?.address) {
      tempInitialValue['owner_wallet'] = top_ownerships?.[0]?.owner?.address;
    } else {
      tempInitialValue['owner_wallet'] = '';
    }
    // tempInitialValue['vault_collections'] = [{ vault_collection_name: '' }];
    setInitialValue(tempInitialValue);
  };
  const addBids = async () => {
    try {
      setWinningBidByNftId();
      return;
      let created = serverTimestamp();
      let activeBidsArray = [
        {
          bid_amount: 110,
          bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64A',
          timestamp: created,
        },
        {
          bid_amount: 10,
          bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64',
          timestamp: created,
        },
        {
          bid_amount: 52,
          bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64',
          timestamp: created,
        },
        {
          bid_amount: 100,
          bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64',
          timestamp: created,
        },
      ];
      const nftActiveBidsRef = await ref(
        db,
        'nft-data/' + '-Mvrf5yHyd5dyaoJRR4K' + '/active_bids'
      );
      activeBidsArray.forEach((bid) => {
        push(nftActiveBidsRef, bid);
      });
    } catch (err) {
      console.log('error', err.message);
    }
  };
  return (
    <DashBoardWrapper>
      <Card>
        <Row>
          {/* <button onClick={() => addBids()}>Click</button> */}
          <Col xs={24} sm={12} md={12} lg={12} xl={12}>
            <Form onFinish={getNftDataFromOpensea} className='reportForm'>
              <Form.Item
                name='contractAddress'
                label='Contract Address'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <Input allowClear />
              </Form.Item>
              <Form.Item
                name='tokenId'
                label='Token Id'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <Input allowClear />
              </Form.Item>
              <Row>
                <Col>
                  <Button
                    type='primary'
                    htmlType='submit'
                    loading={loadingDataFromOpensea}
                    disabled={loadingDataFromOpensea}
                  >
                    Get Data from OpenSea
                  </Button>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row>
        <br></br>
        <br></br>
        {!isEmpty(initialValue) && (
          <Row>
            <Col xs={24} sm={12} md={12} lg={12} xl={12}>
              <Form
                form={form}
                initialValues={initialValue}
                key={initialValue}
                onFinish={handleSubmitForm}
              >
                <NftForm />
                <Row>
                  <Col>
                    <Button
                      type='primary'
                      htmlType='submit'
                      loading={submitLoader}
                      disabled={submitLoader}
                    >
                      Submit
                    </Button>
                  </Col>
                </Row>
              </Form>
            </Col>
          </Row>
        )}
      </Card>
    </DashBoardWrapper>
  );
};

export default AddNFT;
