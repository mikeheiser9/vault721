import { db } from '../../../../firebase';
import {
  ref,
  push,
  serverTimestamp,
  update,
  orderByChild,
  equalTo,
  query,
  onValue,
} from 'firebase/database';
import { Button, Card, Col, Form, Row } from 'antd';
import { useState, useEffect } from 'react';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import BundleForm from '../../../../components/admin/bundle/BundleForm';

const AddBundle = () => {
  const router = useRouter();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [bundleData, setBundleData] = useState(false);

  const [formRef] = Form.useForm();
  //submit bundle
  const handleSubmitForm = async (values) => {
    try {
      // let nftCheckFlag = false;
      // bundleData.forEach((bundle) => {
      //   if (
      //     isEqual(
      //       sortBy(Object.keys(bundle.nft_bundle)),
      //       sortBy(values.nft_bundle)
      //     )
      //   ) {
      //     nftCheckFlag = true;
      //   }
      // });
      // if (nftCheckFlag) {
      //   openNotificationWithIcon('error', 'Bundle error!');
      //   return;
      // }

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
      const bundleCheckRef = query(
        ref(db, 'bundles'),
        orderByChild('bundle_name'),
        equalTo(bundle_name)
      );
      onValue(
        bundleCheckRef,
        async (snapshot) => {
          const data = snapshot.exists();
          if (data) {
            openNotificationWithIcon('error', 'This bundle already exist');
            setSubmitLoader(false);
            false;
            return;
          } else {
            const bundleRef = await ref(db, 'bundles');
            const newBundleRef = await push(bundleRef, {
              bundle_reserve_price,
              starting_bid,
              bundle_name,
              nft_type: 'bundle_nft',
              ...(bundle_description
                ? { bundle_description }
                : { bundle_description: '' }),
              is_sold: false,
              created,
            });
            const collectionsRef = await ref(
              db,
              'bundles/' + newBundleRef.key + '/collections'
            );
            collections &&
              collections?.length > 0 &&
              collections.forEach((collection) => {
                update(collectionsRef, {
                  [collection]: collection,
                });
              });
            const nftBundleRef = await ref(
              db,
              'bundles/' + newBundleRef.key + '/nft_bundle'
            );
            nft_bundle &&
              nft_bundle?.length > 0 &&
              nft_bundle.forEach((nft) => {
                update(nftBundleRef, {
                  [nft]: nft,
                });
              });
            openNotificationWithIcon('success', 'Bundle added successfully!');
            router.push('/admin/bundle');
            setSubmitLoader(false);
          }
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };

  return (
    <DashBoardWrapper>
      <Card>
        <Row>
          <Col xs={24} sm={12} md={12} lg={12} xl={12}>
            <Form
              form={formRef}
              onFinish={handleSubmitForm}
              className='reportForm'
            >
              <BundleForm formRef={formRef} initialValue={'false'} />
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
      </Card>
    </DashBoardWrapper>
  );
};

export default AddBundle;
