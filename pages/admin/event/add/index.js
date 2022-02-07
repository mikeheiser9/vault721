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
import { useState } from 'react/cjs/react.development';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import moment from 'moment';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import EventForm from '../../../../components/admin/event/EventForm';
const AddEvent = () => {
  const router = useRouter();
  const [submitLoader, setSubmitLoader] = useState(false);

  //submit nft
  const handleSubmitForm = async (values) => {
    try {
      let { venue_name, event_name, event_description, venue_address } = values;
      let event_auction_start = moment(values.event_auction_start).format(
        'YYYY-MM-YY'
      );
      let event_auction_end = moment(values.event_auction_end).format(
        'YYYY-MM-YY'
      );
      let event_start_time = moment(values.event_start_time).format(
        'HH:mm:ss:a'
      );
      let event_end_time = moment(values.event_end_time).format('HH:mm:ss:a');
      let event_date = moment(values.event_date).format('YYYY-MM-YY');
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
              event_start_time,
              event_end_time,
              event_date,
              venue_name,
              event_name,
              event_description,
              venue_address,
              created,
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
                // push(vaultCollectionsRef, collection);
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
