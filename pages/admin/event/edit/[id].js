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
import { updateEventAPI } from '../../../../src/services/event';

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
  const [eventDescription, setEventDescription] = useState('');

  const handleSubmitForm = async (values) => {
    if (!values.vault_collections || values.vault_collections?.length === 0) {
      openNotificationWithIcon('error', 'Please enter vault collection!');
      return;
    }
    let cronField;
    if (
      eventsData.event_auction_end_time_stamp.toString() ===
      values.event_time_range[1].format('x')
    ) {
      cronField = true;
    } else {
      cronField = false;
    }
    let event_description = eventDescription;
    let { venue_name, event_name, venue_address } = values;
    let event_auction_start = values.event_time_range[0].format();
    let event_auction_end = values.event_time_range[1].format();
    let event_auction_end_time_stamp = moment(
      values.event_time_range[1]
    ).valueOf();
    let event_date = values.event_date.format('DD-MM-YYYY');
    let vault_collections = values.vault_collections;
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
      formData.append('event_auction_start', event_auction_start);
      formData.append('event_auction_end', event_auction_end);
      formData.append('event_date', event_date);
      formData.append('venue_name', venue_name);
      formData.append('event_name', event_name);
      formData.append('event_description', event_description);
      formData.append('venue_address', venue_address);
      formData.append('cronField', cronField);
      formData.append(
        'event_auction_end_time_stamp',
        event_auction_end_time_stamp
      );
      vault_collections &&
        vault_collections?.length > 0 &&
        formData.append('vault_collections', JSON.stringify(vault_collections));
      const addEventResponse = await updateEventAPI(formData, id);
      if (addEventResponse.data.response_type === 'success') {
        openNotificationWithIcon('success', 'Event updated successfully!');
        router.push('/admin/event');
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
    setEventDescription(event_description);
    let event_image = data?.event_image;
    tempInitialValue['event_time_range'] = [
      moment(event_auction_start, 'YYYY-MM-DD HH:mm:ss'),
      moment(event_auction_end, 'YYYY-MM-DD HH:mm:ss'),
    ];
    tempInitialValue['event_date'] = moment(event_date, 'DD-MM-YYYY');
    tempInitialValue['event_name'] = event_name;
    tempInitialValue['venue_address'] = venue_address;
    tempInitialValue['venue_name'] = venue_name;

    if (event_image) tempInitialValue['event_image'] = event_image;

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
                  <EventForm
                    initialValue={initialValue}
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
          )}
        </Card>
      )}
    </DashBoardWrapper>
  );
};

export default EditEvent;
