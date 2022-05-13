import { useCallback, useLayoutEffect, useState } from 'react';
import { db } from '../../../../firebase';
import { ref, onValue } from 'firebase/database';
import { Button, Card, Col, Form, Row, Spin } from 'antd';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty } from 'lodash';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import RsvpForm from '../../../../components/admin/rsvpEvent/RsvpForm';
import { updateEventRsvpAPI } from '../../../../src/services/eventRsvp';

const EditRsvpEvent = () => {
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
  const [eventDescription, setEventDescription] = useState('');

  const handleSubmitForm = async (values) => {
    let event_description = eventDescription;
    let { event_name, max_guests, password } = values;
    let event_image = values.event_image;
    setSubmitLoader(true);
    if (!event_description) {
      event_description = '';
    }
    try {
      let formData = new FormData();
      if (event_image?.file?.originFileObj) {
        formData.append('event_image', event_image.file.originFileObj);
      }
      formData.append('event_image_path', eventsData.event_image);
      formData.append('event_name', event_name);
      formData.append('event_description', event_description);
      formData.append('max_guests', max_guests);
      formData.append('password', password);
      const addEventResponse = await updateEventRsvpAPI(formData, id);
      if (addEventResponse.data.response_type === 'success') {
        openNotificationWithIcon('success', 'Event RSVP updated successfully!');
        router.push('/admin/rsvp');
        setSubmitLoader(false);
      } else {
        openNotificationWithIcon('error', 'Server error!');
        setSubmitLoader(false);
      }
      setSubmitLoader(false);
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };
  const getEventData = useCallback(async () => {
    try {
      setLoadingData(true);
      const recentPostsRef = ref(db, `event-rsvp/${id}`);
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
    let { event_description, event_name, max_guests, password } = data;
    let event_image = data?.event_image;
    setEventDescription(event_description);
    tempInitialValue['event_name'] = event_name;
    tempInitialValue['max_guests'] = max_guests;
    tempInitialValue['password'] = '';
    if (event_image) tempInitialValue['event_image'] = event_image;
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
                  <RsvpForm
                    initialValue={initialValue}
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
          )}
        </Card>
      )}
    </DashBoardWrapper>
  );
};

export default EditRsvpEvent;
