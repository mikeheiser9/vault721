import { useEffect, useState } from 'react';
import { equalTo, onValue, orderByChild, query, ref } from 'firebase/database';
import { useRouter } from 'next/router';
import { db } from '../../firebase';
import { Button, Form, Input } from 'antd';
import UserRsvpForm from '../../components/UserRsvpForm';
import { openNotificationWithIcon } from '../../src/utils/helper';

//spinner
let spinner = (
  <div className='site-spinner'>
    <div className='spin-loader' aria-hidden='true'></div>
  </div>
);

const VaultRsvp = () => {
  const router = useRouter();
  const { id } = router.query;
  const [eventDetail, setEventDetail] = useState({});
  // loader
  const [loading, setLoading] = useState(false);
  const [submitLoader, setSubmitLoader] = useState(false);

  useEffect(() => {
    id && fetchEventByEventNameFunc(id);
  }, [id]);

  //fetch event details
  const fetchEventByEventNameFunc = async (id) => {
    try {
      setLoading(true);
      const eventRef = query(
        ref(db, 'event-rsvp'),
        orderByChild(`event_name`),
        equalTo(id.trim())
      );
      onValue(eventRef, (snapshot) => {
        const data = snapshot.val();
        data &&
          isObject(data) &&
          Object.values(data)?.[0] &&
          setEventDetail({
            ...Object.values(data)[0],
            key: Object.keys(data)[0],
          });
        setLoading(false);
      });
    } catch (err) {
      setLoading(false);
      console.log(err.message);
    }
  };

  //submit event
  const handleSubmitForm = async (values) => {
    if (!values.vault_collections || values.vault_collections?.length === 0) {
      openNotificationWithIcon('error', 'Please enter vault collection!');
      return;
    }
    try {
      let event_auction_start = values.event_time_range[0].format();
      let event_auction_end = values.event_time_range[1].format();
      let { venue_name, event_name, event_description, venue_address } = values;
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

  const renderSwitch = (param) => {
    switch (param) {
      case 1:
        return (
          <div>
            <Form.Item
              className='form-control login-field'
              name={['password']}
              rules={[
                {
                  required: true,
                  message: 'Password is required!',
                },
              ]}
            >
              <Input.Password
                autoComplete='new-password'
                placeholder='Password'
              />
            </Form.Item>
          </div>
        );
      case 2:
        return (
          <div>
            <Form onFinish={handleSubmitForm} className='reportForm'>
              <UserRsvpForm initialValue={false} />

              <Button
                type='primary'
                htmlType='submit'
                loading={submitLoader}
                disabled={submitLoader}
              >
                Submit
              </Button>
            </Form>
          </div>
        );
      case 3:
        return (
          <div>
            <h2>Thank you see you soon!</h2>
          </div>
        );
      default:
        return 'foo';
    }
  };

  return <>{loading ? spinner : renderSwitch(2)}</>;
};

export default VaultRsvp;
