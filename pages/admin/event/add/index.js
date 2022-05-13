import { db } from '../../../../firebase';
import { ref, orderByChild, equalTo, query, onValue } from 'firebase/database';
import { Button, Card, Col, Form, Row } from 'antd';
import { useState } from 'react';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import moment from 'moment';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import EventForm from '../../../../components/admin/event/EventForm';
import { addEventAPI } from '../../../../src/services/event';
const AddEvent = () => {
  const router = useRouter();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [eventDescription, setEventDescription] = useState('');

  //submit event
  const handleSubmitForm = async (values) => {
    let event_description = eventDescription;
    if (!values.vault_collections || values.vault_collections?.length === 0) {
      openNotificationWithIcon('error', 'Please enter vault collection!');
      return;
    }
    try {
      let event_auction_start = values.event_time_range[0].format();
      let event_auction_end = values.event_time_range[1].format();
      let { venue_name, event_name, venue_address } = values;
      let event_auction_end_time_stamp = moment(
        values.event_time_range[1]
      ).valueOf();
      let event_date = values.event_date.format('DD-MM-YYYY');
      let vault_collections = values.vault_collections;
      let event_image = values.event_image;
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
            let formData = new FormData();
            formData.append('event_image', event_image.file.originFileObj);
            formData.append('event_auction_start', event_auction_start);
            formData.append('event_auction_end', event_auction_end);
            formData.append('event_date', event_date);
            formData.append('venue_name', venue_name);
            formData.append('event_name', event_name);
            formData.append('event_description', event_description);
            formData.append('venue_address', venue_address);
            formData.append(
              'event_auction_end_time_stamp',
              event_auction_end_time_stamp
            );
            vault_collections &&
              vault_collections?.length > 0 &&
              formData.append(
                'vault_collections',
                JSON.stringify(vault_collections)
              );
            const addEventResponse = await addEventAPI(formData);
            if (addEventResponse.data.response_type === 'success') {
              openNotificationWithIcon('success', 'Event added successfully!');
              router.push('/admin/event');
              setSubmitLoader(false);
            } else {
              openNotificationWithIcon('error', 'Server error!');
              setSubmitLoader(false);
            }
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
              <EventForm
                initialValue={false}
                setEventDescription={setEventDescription}
                eventDescription={eventDescription}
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
      </Card>
    </DashBoardWrapper>
  );
};

export default AddEvent;
