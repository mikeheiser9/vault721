import { useCallback, useLayoutEffect } from 'react';
import { db } from '../../../../firebase';
import { ref, onValue, push, serverTimestamp, update } from 'firebase/database';
import { Button, Card, Col, DatePicker, Form, Input, Row, Spin } from 'antd';
import { PlusOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { useState } from 'react/cjs/react.development';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty, isObject } from 'lodash';
import moment from 'moment';
import { useRouter } from 'next/router';
const EditNFT = () => {
  const router = useRouter();
  let id = router.query.id;
  useLayoutEffect(() => {
    id && getNftData();
  }, [id, getNftData]);

  const [form] = Form.useForm();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [nftData, setNftData] = useState({});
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
      contractAddress,
      tokenId,
    } = values;
    const updates = {};
    updates['/nft-data/' + id] = {
      contract_address: contractAddress,
      token_id: tokenId,
      collection_name,
      artist_name,
      collection_description,
      owner_wallet,
      starting_bid,
      auction_start,
      auction_end,
      created,
    };
    try {
      await update(ref(db), updates);
      const vaultCollectionsRef = await ref(
        db,
        'nft-data/' + id + '/vault_collections'
      );
      vault_collections.forEach((collection) => {
        push(vaultCollectionsRef, collection);
      });
      router.push('/admin/nft');
      setSubmitLoader(false);
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };

  const getNftData = useCallback(async () => {
    try {
      setLoadingData(true);
      const recentPostsRef = ref(db, `nft-data/${id}`);
      onValue(recentPostsRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          setNftData(data);
          setFormDataFunc(data);
          setLoadingData(false);
        }
      });
    } catch (err) {
      setLoadingData(false);
      openNotificationWithIcon('error', err.message);
    }
  }, [id]);

  const setFormDataFunc = (data) => {
    let tempInitialValue = {};
    let {
      artist_name,
      collection_description,
      contract_address,
      token_id,
      collection_name,
      owner_wallet,
      starting_bid,
      auction_start,
      auction_end,
    } = data;
    tempInitialValue['artist_name'] = artist_name;
    tempInitialValue['contractAddress'] = contract_address;
    tempInitialValue['tokenId'] = token_id;
    tempInitialValue['collection_name'] = collection_name;
    tempInitialValue['collection_description'] = collection_description;
    tempInitialValue['starting_bid'] = starting_bid;
    tempInitialValue['auction_range'] = [
      moment(auction_start, 'YYYY-MM-DD HH:mm:ss'),
      moment(auction_end, 'YYYY/MM/DD HH:mm:ss'),
    ];
    if (owner_wallet) {
      tempInitialValue['owner_wallet'] = owner_wallet;
    } else {
      tempInitialValue['owner_wallet'] = '';
    }
    if (data?.vault_collections && isObject(data?.vault_collections)) {
      let tempVaultCollections = Object.values(data?.vault_collections);
      if (tempVaultCollections) {
        tempInitialValue['vault_collections'] = tempVaultCollections;
      }
    }
    setInitialValue(tempInitialValue);
  };

  //spinner
  let spinner = (
    <div className='spinner'>
      <Spin size='large' />
    </div>
  );
  console.log({ loadingData });
  return (
    <>
      {loadingData ? (
        spinner
      ) : (
        <Card>
          {!isEmpty(initialValue) && (
            <Row>
              <Col xs={24} sm={12} md={12} lg={12} xl={12}>
                <Form
                  form={form}
                  initialValues={initialValue}
                  key={initialValue}
                  onFinish={handleSubmitForm}
                >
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
                              fieldKey={[
                                field.fieldKey,
                                'vault_collection_name',
                              ]}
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
      )}
    </>
  );
};

export default EditNFT;
