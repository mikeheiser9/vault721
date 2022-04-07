import { useCallback, useLayoutEffect, useState } from 'react';
import { db } from '../../../../firebase';
import { ref, onValue, serverTimestamp, update } from 'firebase/database';
import { Button, Card, Col, Form, Row, Spin } from 'antd';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty, isObject } from 'lodash';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import BundleForm from '../../../../components/admin/bundle/BundleForm';

const EditBundle = () => {
  const router = useRouter();
  let id = router.query.id;
  useLayoutEffect(() => {
    id && getBundleData();
  }, [id, getBundleData]);

  const [form] = Form.useForm();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [initialValue, setInitialValue] = useState({});
  const [nftBundleData, setNftBundleData] = useState(false);
  const [nftsData, setNftsData] = useState({});

  const handleSubmitForm = async (values) => {
    let owner_wallet = nftsData[values.nft_bundle[0]].owner_wallet;
    let {
      collections,
      bundle_name,
      bundle_description,
      bundle_reserve_price,
      starting_bid,
      nft_bundle,
    } = values;

    let created = serverTimestamp();
    setSubmitLoader(true);
    try {
      const updates = {};
      const active_bids = nftBundleData?.active_bids;
      // const starting_bid = nftBundleData?.starting_bid;

      const is_sold = nftBundleData.is_sold;
      updates['/bundles/' + id] = {
        owner_wallet,
        bundle_reserve_price: parseFloat(bundle_reserve_price),
        starting_bid: parseFloat(starting_bid),
        bundle_name,
        nft_type: 'bundle_nft',
        ...(bundle_description
          ? { bundle_description }
          : { bundle_description: '' }),
        ...(active_bids && { active_bids }),
        is_sold,
        created,
      };
      await update(ref(db), updates);
      const collectionsRef = await ref(db, 'bundles/' + id + '/collections');
      collections &&
        collections?.length > 0 &&
        collections.forEach((collection) => {
          update(collectionsRef, {
            [collection]: collection,
          });
        });
      const nftBundleRef = await ref(db, 'bundles/' + id + '/nft_bundle');
      nft_bundle &&
        nft_bundle?.length > 0 &&
        nft_bundle.forEach((nft) => {
          update(nftBundleRef, {
            [nft]: nft,
          });
        });
      openNotificationWithIcon('success', 'Bundle updated successfully!');
      router.push('/admin/bundle');
      setSubmitLoader(false);
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };

  const getBundleData = useCallback(async () => {
    try {
      setLoadingData(true);
      const recentPostsRef = ref(db, `bundles/${id}`);
      onValue(
        recentPostsRef,
        (snapshot) => {
          const data = snapshot.val();
          if (data) {
            setFormDataFunc(data);
            setNftBundleData(data);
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
      bundle_description,
      bundle_name,
      bundle_reserve_price,
      starting_bid,
    } = data;
    tempInitialValue['bundle_description'] = bundle_description;
    tempInitialValue['bundle_name'] = bundle_name;
    tempInitialValue['bundle_reserve_price'] = bundle_reserve_price;
    tempInitialValue['starting_bid'] = starting_bid;

    if (data?.collections && isObject(data?.collections)) {
      let tempCollections = Object.values(data?.collections);
      if (tempCollections) {
        tempInitialValue['collections'] = tempCollections;
      }
    }
    if (data?.nft_bundle && isObject(data?.nft_bundle)) {
      let tempNftBundle = Object.values(data?.nft_bundle);
      if (tempNftBundle) {
        tempInitialValue['nft_bundle'] = tempNftBundle;
      }
    }
    setInitialValue(tempInitialValue);
  };

  //set all NFT's data
  const setNftDataFunc = (data) => {
    isObject(data) && setNftsData(data);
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
                  <BundleForm
                    initialValue={initialValue}
                    setNftDataFunc={setNftDataFunc}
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

export default EditBundle;
