import { db } from '../../../../firebase';
import { ref, orderByChild, equalTo, query, onValue } from 'firebase/database';
import { Button, Card, Col, Form, Row } from 'antd';
import { useState } from 'react';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import RsvpForm from '../../../../components/admin/rsvpEvent/RsvpForm';
import { addEventRsvpAPI } from '../../../../src/services/eventRsvp';
const AddRsvpEvent = () => {
  const router = useRouter();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [eventDescription, setEventDescription] = useState('');

  //submit event
  const handleSubmitForm = async (values) => {
    try {
      let event_description = eventDescription;
      const { event_image, event_name, password, max_guests } = values;
      setSubmitLoader(true);
      const eventCheckRef = query(
        ref(db, 'event-rsvp'),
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
            formData.append('event_name', event_name);
            formData.append('event_description', event_description);
            formData.append('max_guests', max_guests);
            formData.append('password', password);
            const addEventResponse = await addEventRsvpAPI(formData);
            if (addEventResponse.data.response_type === 'success') {
              openNotificationWithIcon(
                'success',
                'Event RSVP added successfully!'
              );
              router.push('/admin/rsvp');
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
              <RsvpForm
                initialValue={false}
                eventDescription={eventDescription}
                setEventDescription={setEventDescription}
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

export default AddRsvpEvent;
