import { useCallback, useLayoutEffect, useState } from 'react';
import { db } from '../../../../firebase';
import { ref, onValue, serverTimestamp, update } from 'firebase/database';
import { Button, Card, Col, Form, Input, Row, Spin } from 'antd';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty, isObject } from 'lodash';
import moment from 'moment';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import NftForm from '../../../../components/admin/nft/NftForm';
const EditNFT = () => {
  const router = useRouter();
  let id = router.query.id;
  useLayoutEffect(() => {
    id && getNftData();
  }, [id, getNftData]);

  const [form] = Form.useForm();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [initialValue, setInitialValue] = useState({});
  const [nftData, setNftData] = useState(false);
  const [collectionDescription, setCollectionDescription] = useState({
    html: '',
    text: '',
  });

  const handleSubmitForm = async (values) => {
    if (!collectionDescription.text || collectionDescription.text === '\n') {
      openNotificationWithIcon(
        'error',
        'Please enter vault collection description!'
      );
      return;
    }

    if (!values.vault_collections || values.vault_collections?.length === 0) {
      openNotificationWithIcon('error', 'Please enter vault collection!');
      return;
    }
    setSubmitLoader(true);
    let created = serverTimestamp();
    let collection_description = collectionDescription.html;
    const {
      artist_name,
      collection_name,
      owner_wallet,
      starting_bid,
      vault_collections,
      contractAddress,
      tokenId,
      reserve_price,
      url,
      type,
    } = values;

    const active_bids = nftData?.active_bids;
    const contractType = nftData?.contractType;
    const is_sold = nftData.is_sold;

    const floor_price = nftData.floor_price;
    const updates = {};
    updates['/nft-data/' + id] = {
      nft_type: 'single_nft',
      contract_address: contractAddress,
      token_id: tokenId,
      collection_name,
      ...(artist_name ? { artist_name } : { artist_name: '' }),
      ...(collection_description
        ? { collection_description }
        : { collection_description: '' }),
      owner_wallet,
      starting_bid: parseFloat(starting_bid),
      reserve_price: parseFloat(reserve_price),
      created,
      is_sold,
      ...(active_bids && { active_bids }),
      ...(floor_price && { floor_price }),
      type: type ?? '',
      url: url ?? '',
      ...(contractType && { contractType }),
    };
    try {
      await update(ref(db), updates);
      const vaultCollectionsRef = await ref(
        db,
        'nft-data/' + id + '/vault_collections'
      );
      vault_collections &&
        vault_collections?.length > 0 &&
        vault_collections.forEach((collection) => {
          update(vaultCollectionsRef, {
            [collection.vault_collection_name]: collection,
          });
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
      onValue(
        recentPostsRef,
        (snapshot) => {
          const data = snapshot.val();
          if (data) {
            setFormDataFunc(data);
            setNftData(data);
            setLoadingData(false);
          }
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      setLoadingData(false);
      openNotificationWithIcon('error', err.message);
    }
  }, [id]);

  const setFormDataFunc = (data) => {
    let tempInitialValue = {};
    let {
      artist_name,
      contract_address,
      token_id,
      collection_name,
      owner_wallet,
      starting_bid,
      reserve_price,
      collection_description,
      auction_start,
      auction_end,
      url,
      type,
    } = data;
    setCollectionDescription({ html: collection_description, text: '' });
    tempInitialValue['artist_name'] = artist_name;
    tempInitialValue['contractAddress'] = contract_address;
    tempInitialValue['tokenId'] = token_id;
    tempInitialValue['collection_name'] = collection_name;
    tempInitialValue['starting_bid'] = starting_bid;
    tempInitialValue['reserve_price'] = reserve_price;
    tempInitialValue['url'] = url;
    tempInitialValue['type'] = type;
    tempInitialValue['auction_range'] = [
      moment(auction_start, 'YYYY-MM-DD hh:mm:ss'),
      moment(auction_end, 'YYYY-MM-DD hh:mm:ss'),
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
    tempInitialValue['vault_collections'] = tempVaultCollections;
    setInitialValue(tempInitialValue);
  };

  //spinner
  let spinner = (
    <div className='spinner'>
      <Spin size='large' />
    </div>
  );
  return (
    <DashBoardWrapper>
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
                  className='reportForm'
                >
                  <Form.Item name='contractAddress' label='Contract Address'>
                    <Input allowClear disabled />
                  </Form.Item>
                  <Form.Item name='tokenId' label='Token Id'>
                    <Input allowClear disabled />
                  </Form.Item>
                  <NftForm
                    setCollectionDescription={setCollectionDescription}
                    collectionDescription={collectionDescription}
                  />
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
    </DashBoardWrapper>
  );
};

export default EditNFT;
