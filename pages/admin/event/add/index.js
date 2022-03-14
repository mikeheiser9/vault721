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
import { useState } from 'react';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import moment from 'moment';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import EventForm from '../../../../components/admin/event/EventForm';
const AddEvent = () => {
  const router = useRouter();
  const [submitLoader, setSubmitLoader] = useState(false);

  //submit event
  const handleSubmitForm = async (values) => {
    try {
      let event_auction_start = values.event_time_range[0].format();
      let event_auction_end = values.event_time_range[1].format();
      let { venue_name, event_name, event_description, venue_address } = values;
      let event_auction_end_time_stamp = moment(
        values.event_time_range[1]
      ).valueOf();
      let event_date = values.event_date.format('DD-MM-YYYY');
      let vault_collections = values.vault_collections;
      let created = serverTimestamp();
      setSubmitLoader(true);
      const eventCheckRef = query(
        ref(db, 'events'),
        orderByChild('event_name'),
        equalTo(event_name)
      );
      onValue(
        eventCheckRef,
        async (snapshot) => {
          const data = snapshot.exists();
          if (data) {
            openNotificationWithIcon('error', 'This event already exist');
            setSubmitLoader(false);
            false;
            return;
          } else {
            if (!event_description) {
              event_description = '';
            }
            const eventRef = await ref(db, 'events');
            const newEventRef = await push(eventRef, {
              event_auction_start,
              event_auction_end,
              event_date,
              venue_name,
              event_name,
              cron: false,
              event_description,
              venue_address,
              created,
              event_auction_end_time_stamp,
            });
            const vaultCollectionsRef = await ref(
              db,
              'events/' + newEventRef.key + '/vault_collections'
            );
            vault_collections &&
              vault_collections?.length > 0 &&
              vault_collections.forEach((collection) => {
                update(vaultCollectionsRef, {
                  [collection.vault_collection_name]: collection,
                });
              });
            openNotificationWithIcon('success', 'Event added successfully!');
            router.push('/admin/event');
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
            <Form onFinish={handleSubmitForm} className='reportForm'>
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
      </Card>
    </DashBoardWrapper>
  );
};

export default AddEvent;
