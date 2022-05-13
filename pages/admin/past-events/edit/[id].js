import { useCallback, useLayoutEffect, useState } from 'react';
import { db } from '../../../../firebase';
import { ref, onValue } from 'firebase/database';
import { Button, Card, Col, Form, Row, Spin } from 'antd';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty } from 'lodash';
import moment from 'moment';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import PastEventForm from '../../../../components/admin/pastEvent/PastEventForm';
import { updatePastEventAPI } from '../../../../src/services/pastEvent';

const EditPastEvent = () => {
  const router = useRouter();
  let id = router.query.id;
  useLayoutEffect(() => {
    id && getPastEventData();
  }, [id, getPastEventData]);

  const [form] = Form.useForm();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [initialValue, setInitialValue] = useState({});
  const [pastEventsData, setPastEventsData] = useState(false);
  const [eventDescription, setEventDescription] = useState({
    text: '',
    html: '',
  });

  const handleSubmitForm = async (values) => {
    console.log({ eventDescription });

    if (!eventDescription.text || eventDescription.text === '\n') {
      openNotificationWithIcon(
        'error',
        'Please enter vault event description!'
      );
      return;
    }
    let event_description = eventDescription.html;
    let { event_name, event_during, video_link } = values;
    let event_date = values.event_date.format('DD-MM-YYYY');
    let event_image = values.event_image;
    let event_images = values.event_images;

    setSubmitLoader(true);
    try {
      let formData = new FormData();

      //--------single image-------
      if (event_image?.fileList?.length === 0 && pastEventsData?.event_image) {
        formData.append('event_image_delete_path', pastEventsData.event_image);
      }
      if (event_image?.file?.originFileObj) {
        formData.append('event_image', event_image.file.originFileObj);
        formData.append('event_image_delete_path', pastEventsData.event_image);
      }
      if (event_image?.length > 0) {
        formData.append('event_image_path', pastEventsData.event_image);
      }
      //-------end
      //-------multiple images--------start
      let newImagesList = [];
      let oldImagesList = [];
      let deleteImagesList = [];

      if (event_images?.fileList) {
        newImagesList = event_images.fileList.filter(
          (file) => file.originFileObj
        );
        oldImagesList = event_images.fileList
          .filter((file) => !file.originFileObj)
          .map((file) => file.filePath);

        if (pastEventsData.event_images) {
          deleteImagesList = pastEventsData.event_images.filter(
            (fileName) => !oldImagesList.includes(fileName)
          );
        }
      } else if (event_images) {
        oldImagesList = event_images;
      }
      formData.append(
        'event_images_delete_path',
        JSON.stringify(deleteImagesList)
      );
      if (newImagesList.length > 0) {
        newImagesList?.forEach((file) => {
          formData.append('event_images', file.originFileObj);
        });
      }
      formData.append('event_images_path', JSON.stringify(oldImagesList));
      //--------end
      let event_date_time_stamp = moment(values.event_date).valueOf();
      formData.append('event_date_time_stamp', event_date_time_stamp);
      formData.append('event_date', event_date);
      formData.append('event_name', event_name);
      formData.append('event_description', event_description);
      event_during && formData.append('event_during', event_during);
      video_link && formData.append('video_link', video_link);

      const updatePastEventResponse = await updatePastEventAPI(formData, id);
      if (updatePastEventResponse.data.response_type === 'success') {
        openNotificationWithIcon('success', 'PastEvent updated successfully!');
        router.push('/admin/past-events');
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
  const getPastEventData = useCallback(async () => {
    try {
      setLoadingData(true);
      const recentPostsRef = ref(db, `pastEvents/${id}`);
      onValue(recentPostsRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          setFormDataFunc(data);
          setPastEventsData(data);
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
      event_date,
      event_description,
      event_name,
      event_during,
      video_link,
    } = data;
    setEventDescription({ html: event_description, text: '' });
    let event_image = data?.event_image;
    let event_images = data?.event_images;
    tempInitialValue['event_date'] = moment(event_date, 'DD-MM-YYYY');
    tempInitialValue['event_name'] = event_name;
    if (event_during) tempInitialValue['event_during'] = event_during;
    if (video_link) tempInitialValue['video_link'] = video_link;
    if (event_image) tempInitialValue['event_image'] = event_image;
    if (event_images) tempInitialValue['event_images'] = event_images;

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
                  <PastEventForm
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

export default EditPastEvent;
