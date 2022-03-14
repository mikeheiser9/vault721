import { useCallback, useLayoutEffect, useState } from 'react';
import { db } from '../../../../firebase';
import { ref, onValue, serverTimestamp, update, push } from 'firebase/database';
import { Button, Card, Col, Form, Row, Spin } from 'antd';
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
  const [eventsData, setEventsData] = useState(false);

  const handleSubmitForm = async (values) => {
    let cronField;
    if (
      eventsData.event_auction_end_time_stamp.toString() ===
      values.event_time_range[1].format('x')
    ) {
      cronField = true;
    } else {
      cronField = false;
    }
    let { venue_name, event_name, event_description, venue_address } = values;
    let event_auction_start = values.event_time_range[0].format();
    let event_auction_end = values.event_time_range[1].format();
    let event_auction_end_time_stamp = moment(
      values.event_time_range[1]
    ).valueOf();
    let event_date = values.event_date.format('DD-MM-YYYY');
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
        event_date,
        venue_name,
        event_name,
        cron: cronField,
        event_description,
        venue_address,
        created,
        event_auction_end_time_stamp,
      };
      await update(ref(db), updates);
      const vaultCollectionsRef = await ref(
        db,
        'events/' + id + '/vault_collections'
      );
      vault_collections &&
        vault_collections?.length > 0 &&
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
          setEventsData(data);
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
      event_name,
      venue_address,
      venue_name,
    } = data;
    tempInitialValue['event_time_range'] = [
      moment(event_auction_start, 'YYYY-MM-DD HH:mm:ss'),
      moment(event_auction_end, 'YYYY-MM-DD HH:mm:ss'),
    ];
    tempInitialValue['event_date'] = moment(event_date, 'DD-MM-YYYY');
    tempInitialValue['event_description'] = event_description;
    tempInitialValue['event_name'] = event_name;
    tempInitialValue['venue_address'] = venue_address;
    tempInitialValue['venue_name'] = venue_name;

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
