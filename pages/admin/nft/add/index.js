import { useEffect } from 'react';
import { db } from '../../../../firebase';
import {
  ref,
  onValue,
  push,
  query,
  serverTimestamp,
  orderByChild,
  equalTo,
} from 'firebase/database';
import axios from 'axios';
import { Button, Card, Col, DatePicker, Form, Input, Row } from 'antd';
import { PlusOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useState } from 'react/cjs/react.development';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty } from 'lodash';
import moment from 'moment';
import { useRouter } from 'next/router';

const AddNFT = () => {
  const router = useRouter();
  const [form] = Form.useForm();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [loadingDataFromOpensea, setLoadingDataFromOpensea] = useState(false);
  const [nftDataFromOpensea, setNftDataFromOpensea] = useState({});
  const [initialValue, setInitialValue] = useState({});

  const handleSubmitForm = async (values) => {
    setSubmitLoader(true);
    let created = serverTimestamp();
    let auction_start = moment(values.auction_range[0]).format(
      'YYYY-MM-YY HH:mm:ss:a'
    );
    let auction_end = moment(values.auction_range[1]).format(
      'YYYY-MM-YY HH:mm:ss:a'
    );
    const {
      artist_name,
      collection_name,
      collection_description,
      owner_wallet,
      starting_bid,
      vault_collections,
    } = values;
    const {
      token_id,
      asset_contract: { address: contract_address },
    } = nftDataFromOpensea;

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
        auction_start,
        auction_end,
        created,
      });
      const vaultCollectionsRef = await ref(
        db,
        'nft-data/' + newNftRef.key + '/vault_collections'
      );
      vault_collections.forEach((collection) => {
        push(vaultCollectionsRef, collection);
      });
      router.push('/admin/nft');
      openNotificationWithIcon('success', 'Nft added successfully!');
      setSubmitLoader(false);
      // let activeBidsArray = [
      //   {
      //     bid_amount: '1',
      //     bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64',
      //     timestamp: '1643639704682',
      //   },
      //   {
      //     bid_amount: '1',
      //     bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64',
      //     timestamp: '1643639704682',
      //   },
      // ];
      // const nftActiveBidsRef = await ref(
      //   db,
      //   'nft-data/' + newNftRef.key + '/active_bids'
      // );
      // activeBidsArray.forEach((bid) => {
      //   push(nftActiveBidsRef, bid);
      // });
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };

  const getNftDataFromOpensea = async (values) => {
    const { tokenId, contractAddress } = values;
    try {
      setLoadingDataFromOpensea(true);

      const recentPostsRef = query(
        ref(db, 'nft-data'),
        orderByChild('token_id'),
        equalTo(tokenId)
      );

      onValue(recentPostsRef, async (snapshot) => {
        const data = snapshot.exists();
        if (data) {
          openNotificationWithIcon('error', 'This nft already exist');
          setLoadingDataFromOpensea(false);
          return;
        } else {
          const data = await axios.get(
            `https://testnets-api.opensea.io/api/v1/asset/${contractAddress}/${tokenId}/`
          );
          // const data = await axios.get(
          //   `https://api.opensea.io/api/v1/asset/0xb47e3cd837ddf8e4c57f05d70ab865de6e193bbb/1/`
          // );
          if (data?.data) {
            setNftDataFromOpensea(data.data);
            setFormDataFunc(data.data);
          }
          setLoadingDataFromOpensea(false);
        }
      });
    } catch (err) {
      setLoadingDataFromOpensea(false);
      openNotificationWithIcon('error', err.message);
    }
  };

  const setFormDataFunc = (data) => {
    let tempInitialValue = {};
    let {
      creator: {
        user: { username },
      },
      collection: { name, description },
      top_ownerships,
    } = data;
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
  return (
    <>
      <Card>
        <Row>
          <Col xs={24} sm={12} md={12} lg={12} xl={12}>
            <Form onFinish={getNftDataFromOpensea}>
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
                <Form.Item name='artist_name' label='Artist Name'>
                  <Input allowClear disabled />
                </Form.Item>
                <Form.Item name='collection_name' label='Collection Name'>
                  <Input allowClear disabled />
                </Form.Item>
                <Form.Item
                  name='collection_description'
                  label='Collection Description'
                >
                  <Input.TextArea allowClear disabled />
                </Form.Item>
                <Form.Item name='owner_wallet' label='Owner Wallet'>
                  <Input allowClear disabled />
                </Form.Item>
                <Form.List name='vault_collections'>
                  {(fields, { add, remove }) => (
                    <>
                      {fields.map((field, index) => (
                        <div key={index}>
                          <h2>Vault Collections</h2>
                          <Form.Item
                            label='Vault Collection Name'
                            name={[field.name, 'vault_collection_name']}
                            fieldKey={[field.fieldKey, 'vault_collection_name']}
                            rules={[
                              {
                                required: true,
                              },
                            ]}
                          >
                            <Input allowClear />
                          </Form.Item>
                          <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                            <CloseCircleOutlined
                              className='close-question__card'
                              onClick={() => {
                                remove(field.name);
                              }}
                            />
                          </Col>
                        </div>
                      ))}
                      <Form.Item className='questions-card__wrapper'>
                        <Button
                          type='dashed'
                          onClick={() => {
                            add();
                          }}
                          block
                          icon={<PlusOutlined />}
                        >
                          <span>Vault Collection</span>
                        </Button>
                      </Form.Item>
                    </>
                  )}
                </Form.List>
                <Form.Item
                  label='Starting Bid'
                  name={'starting_bid'}
                  rules={[
                    {
                      required: true,
                      message: false,
                    },
                    {
                      validator(e, v) {
                        if (v && !/^[0-9]\d*$/.test(v)) {
                          return Promise.reject('Invalid input');
                        } else if (!v || v == '' || v == null) {
                          return Promise.reject('PinCode required');
                        } else {
                          return Promise.resolve();
                        }
                      },
                    },
                  ]}
                >
                  <Input allowClear />
                </Form.Item>
                <Form.Item
                  name='auction_range'
                  label='Auction Range'
                  rules={[
                    {
                      required: true,
                    },
                  ]}
                >
                  <DatePicker.RangePicker
                    showTime={{ format: 'HH:mm:ss' }}
                    format='YYYY-MM-DD HH:mm:ss'
                    allowClear={true}
                  />
                </Form.Item>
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
    </>
  );
};

export default AddNFT;
