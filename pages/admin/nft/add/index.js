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
import { useState } from 'react';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty, isObject } from 'lodash';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import NftForm from '../../../../components/admin/nft/NftForm';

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
        orderByChild('contract_address'),
        equalTo(contractAddress)
      );

      onValue(
        nftRef,
        async (snapshot) => {
          const data = snapshot.val();
          let filteredData;
          if (isObject(data)) {
            filteredData = Object.values(data).filter(
              (value) => value.token_id == tokenId
            );
          }
          if (filteredData?.length > 0) {
            openNotificationWithIcon('error', 'This nft already exist');
            setLoadingDataFromOpensea(false);
            return;
          } else {
            //****** Testing
            try {
              let data;
              let headers = {};
              if (process.env.NEXT_PUBLIC_OPENSEA_X_API_KEY) {
                headers = {
                  'X-API-KEY': process.env.NEXT_PUBLIC_OPENSEA_X_API_KEY,
                };
              }
              // live
              data = await axios.get(
                `${process.env.NEXT_PUBLIC_OPENSEA_URL}/asset/${contractAddress}/${tokenId}/`,
                { headers }
              );

              setTimeout(async () => {
                try {
                  let collectionData = await axios.get(
                    `${process.env.NEXT_PUBLIC_OPENSEA_URL}/collection/${data?.data.collection.slug}`,
                    {
                      headers,
                    }
                  );
                  setLoadingDataFromOpensea(false);
                  if (data?.data) {
                    setNftDataFromOpensea({
                      ...data.data,
                      floor_price: collectionData.data.collection.stats
                        .floor_price
                        ? collectionData.data.collection.stats.floor_price
                        : 0.1,
                    });
                    setFormDataFunc(data.data);
                  }
                } catch (err) {
                  openNotificationWithIcon('error', err.message);
                }
              }, 1000);
            } catch (err) {
              openNotificationWithIcon('error', `Opensea:${err.message}`);
              setLoadingDataFromOpensea(false);
            }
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
    if (!values.vault_collections || values.vault_collections?.length === 0) {
      openNotificationWithIcon('error', 'Please enter vault collection!');
      return;
    }
    // setSubmitLoader(true);
    let created = serverTimestamp();
    const {
      artist_name,
      collection_name,
      collection_description,
      owner_wallet,
      starting_bid,
      reserve_price,
      vault_collections,
      url,
      type,
    } = values;
    const {
      token_id,
      asset_contract: { address: contract_address },
    } = nftDataFromOpensea;
    const floor_price = nftDataFromOpensea.floor_price;
    // const url = nftDataFromOpensea?.animation_url
    //   ? nftDataFromOpensea.animation_url
    //   : nftDataFromOpensea?.animation_original_url ??
    //     nftDataFromOpensea.image_thumbnail_url;
    // let type = await getImageType(url);
    // console.log({ type });
    // const type = await getImageType(
    //   nftDataFromOpensea?.animation_original_url
    //     ? nftDataFromOpensea.animation_original_url
    //     : nftDataFromOpensea.image_thumbnail_url
    // );
    // const url = nftDataFromOpensea?.animation_original_url
    //   ? nftDataFromOpensea.animation_original_url
    //   : nftDataFromOpensea.image_thumbnail_url;

    // if (!type) {
    //   let extension = url.split('.').pop();
    //   if (extension === 'mp4' || extension === 'mov') {
    //     type = 'video/mp4';
    //   } else {
    //     type = `image/${extension}`;
    //   }
    // }

    // let newUrl;
    // if (
    //   nftDataFromOpensea.animation_url ||
    //   nftDataFromOpensea?.animation_original_url
    // ) {
    //   newUrl = url ? url.split('=')[0] : '';
    // } else {
    //   newUrl = url ? url.split('=')[0] + '=s600' : '';
    // }

    const contractType = nftDataFromOpensea?.asset_contract?.schema_name;
    try {
      const nftRef = await ref(db, 'nft-data');
      const newNftRef = await push(nftRef, {
        nft_type: 'single_nft',
        contract_address,
        token_id,
        collection_name,
        artist_name,
        collection_description,
        owner_wallet,
        starting_bid: parseFloat(starting_bid),
        reserve_price: parseFloat(reserve_price),
        created,
        type: type ?? '',
        url: url,
        floor_price,
        is_sold: false,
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

  const setFormDataFunc = async (data) => {
    let url = data?.animation_url
      ? data.animation_url
      : data?.animation_original_url ?? data.image_thumbnail_url;
    let type = await getImageType(url);

    if (!type) {
      let extension = '';
      if (url) {
        extension = url.split('.').pop();
        if (extension === 'mp4' || extension === 'mov') {
          type = 'video/mp4';
        } else {
          type = `image/${extension}`;
        }
      } else {
        type = '';
      }
    }

    let newUrl = '';
    if (data?.animation_url || data?.animation_original_url) {
      newUrl = url ? url.split('=')[0] : '';
    } else {
      newUrl = url ? url.split('=')[0] + '=s600' : '';
    }

    let tempInitialValue = {};
    let username = data?.creator?.user?.username;
    let description = data?.collection?.description;
    let name = data?.collection?.name;
    let top_ownerships = data?.top_ownerships;
    tempInitialValue['artist_name'] = username;
    tempInitialValue['collection_name'] = name;
    tempInitialValue['collection_description'] = description;
    tempInitialValue['url'] = newUrl;
    // tempInitialValue['url'] = url;
    tempInitialValue['type'] = type;
    if (top_ownerships?.[0]?.owner?.address) {
      tempInitialValue['owner_wallet'] = top_ownerships?.[0]?.owner?.address;
    } else {
      tempInitialValue['owner_wallet'] = '';
    }
    setInitialValue(tempInitialValue);
  };

  return (
    <DashBoardWrapper>
      <Card>
        <Row>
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
                className='reportForm'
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
