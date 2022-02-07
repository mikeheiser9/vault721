import { useCallback, useLayoutEffect } from 'react';
import { db } from '../../../../firebase';
import { ref, onValue, serverTimestamp, update, push } from 'firebase/database';
import { Button, Card, Col, Form, Row, Spin } from 'antd';
import { useState } from 'react/cjs/react.development';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty, isObject } from 'lodash';
import moment from 'moment';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import EventForm from '../../../../components/admin/event/EventForm';

const EditEvent = () => {
  const router = useRouter();
  let id = router.query.id;
  useLayoutEffect(() => {
    id && getEventData();
  }, [id, getEventData]);

  const [form] = Form.useForm();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [initialValue, setInitialValue] = useState({});

  const handleSubmitForm = async (values) => {
    let { venue_name, event_name, event_description, venue_address } = values;
    let event_auction_start = moment(values.event_auction_start).format(
      'YYYY-MM-YY'
    );
    let event_auction_end = moment(values.event_auction_end).format(
      'YYYY-MM-YY'
    );
    let event_start_time = moment(values.event_start_time).format('HH:mm:ss:a');
    let event_end_time = moment(values.event_end_time).format('HH:mm:ss:a');
    let event_date = moment(values.event_date).format('YYYY-MM-YY');
    let vault_collections = values.vault_collections;
    let created = serverTimestamp();
    setSubmitLoader(true);
    if (!event_description) {
      event_description = '';
    }
    try {
      const updates = {};
      updates['/events/' + id] = {
        event_auction_start,
        event_auction_end,
        event_start_time,
        event_end_time,
        event_date,
        venue_name,
        event_name,
        event_description,
        venue_address,
        created,
      };
      await update(ref(db), updates);
      const vaultCollectionsRef = await ref(
        db,
        'events/' + id + '/vault_collections'
      );
      vault_collections.forEach((collection) => {
        update(vaultCollectionsRef, {
          [collection.vault_collection_name]: collection,
        });
        // push(vaultCollectionsRef, collection);
      });
      openNotificationWithIcon('success', 'Event updated successfully!');
      router.push('/admin/event');
      setSubmitLoader(false);
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };
  const getEventData = useCallback(async () => {
    try {
      setLoadingData(true);
      const recentPostsRef = ref(db, `events/${id}`);
      onValue(recentPostsRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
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
      event_auction_end,
      event_auction_start,
      event_date,
      event_description,
      event_end_time,
      event_name,
      event_start_time,
      venue_address,
      venue_name,
    } = data;
    tempInitialValue['event_auction_end'] = moment(
      event_auction_end,
      'YYYY-MM-DD'
    );
    tempInitialValue['event_auction_start'] = moment(
      event_auction_start,
      'YYYY-MM-DD'
    );
    tempInitialValue['event_date'] = moment(event_date, 'YYYY-MM-DD');
    tempInitialValue['event_description'] = event_description;
    tempInitialValue['event_name'] = event_name;
    tempInitialValue['venue_address'] = venue_address;
    tempInitialValue['venue_name'] = venue_name;
    tempInitialValue['event_end_time'] = moment(event_end_time, 'HH:mm:ss');
    tempInitialValue['event_start_time'] = moment(event_start_time, 'HH:mm:ss');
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
                  <EventForm />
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

export default EditEvent;
