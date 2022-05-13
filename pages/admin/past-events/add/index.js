import { db } from '../../../../firebase';
import { ref, orderByChild, equalTo, query, onValue } from 'firebase/database';
import { Button, Card, Col, Form, Row } from 'antd';
import { useState } from 'react';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import PastEventForm from '../../../../components/admin/pastEvent/PastEventForm';
import { addPastEventAPI } from '../../../../src/services/pastEvent';
import moment from 'moment';
const AddPastEvent = () => {
  const router = useRouter();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [eventDescription, setEventDescription] = useState({
    text: '',
    html: '',
  });

  //submit pastEvent
  const handleSubmitForm = async (values) => {
    try {
      if (!eventDescription.text || eventDescription.text === '\n') {
        openNotificationWithIcon(
          'error',
          'Please enter vault event description!'
        );
        return;
      }
      let { event_name, event_during, video_link } = values;
      let event_description = eventDescription.html;
      let event_date = values.event_date.format('DD-MM-YYYY');
      let event_image = values.event_image;
      let event_images = values.event_images;

      setSubmitLoader(true);
      const pastEventCheckRef = query(
        ref(db, 'pastEvents'),
        orderByChild('event_name'),
        equalTo(event_name)
      );
      onValue(
        pastEventCheckRef,
        async (snapshot) => {
          const data = snapshot.exists();
          if (data) {
            openNotificationWithIcon('error', 'This pastEvent already exist');
            setSubmitLoader(false);
            false;
            return;
          } else {
            let formData = new FormData();
            if (event_image?.file?.originFileObj) {
              formData.append('event_image', event_image.file.originFileObj);
            }
            if (event_images) {
              event_images.fileList.forEach((file) => {
                formData.append('event_images', file.originFileObj);
              });
            }
            let event_date_time_stamp = moment(values.event_date).valueOf();
            formData.append('event_date', event_date);
            formData.append('event_date_time_stamp', event_date_time_stamp);

            formData.append('event_name', event_name);
            formData.append('event_description', event_description);
            event_during && formData.append('event_during', event_during);
            video_link && formData.append('video_link', video_link);

            const addPastEventResponse = await addPastEventAPI(formData);

            if (addPastEventResponse.data.response_type === 'success') {
              openNotificationWithIcon(
                'success',
                'PastEvent added successfully!'
              );
              router.push('/admin/past-events');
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
              <PastEventForm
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

export default AddPastEvent;
