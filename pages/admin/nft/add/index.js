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
import moment from 'moment';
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

  const handleSubmitForm = async (values) => {
    setSubmitLoader(true);
    let created = serverTimestamp();
    let auction_start = values.auction_range[0].format('DD-MM-YYYY HH:mm:ss:a');
    let auction_end = values.auction_range[1].format('DD-MM-YYYY HH:mm:ss:a');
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
  // const addBids = async () => {
  //   let activeBidsArray = [
  //     {
  //       bid_amount: 30,
  //       bidder_wallet: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64',
  //       timestamp: '1643639704682',
  //     },
  //   ];
  //   const nftActiveBidsRef = await ref(
  //     db,
  //     'nft-data/' + '-MvJGj2BD8A-64t_24LJ' + '/active_bids'
  //   );
  //   activeBidsArray.forEach((bid) => {
  //     push(nftActiveBidsRef, bid);
  //   });
  // };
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
