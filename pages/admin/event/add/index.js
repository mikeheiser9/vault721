import { db } from '../../../../firebase';
import { ref, push, serverTimestamp } from 'firebase/database';
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  Row,
  TimePicker,
} from 'antd';
import { useState } from 'react/cjs/react.development';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import moment from 'moment';
import { useRouter } from 'next/router';
const AddEvent = () => {
  const router = useRouter();
  const [submitLoader, setSubmitLoader] = useState(false);
  const handleSubmitForm = async (values) => {
    let { venue_name, event_name, event_description, venue_address } = values;
    let event_auction_start = moment(values.event_auction_start).format(
      'YYYY-MM-YY'
    );
    let event_auction_end = moment(values.event_auction_end).format(
      'YYYY-MM-YY'
    );
    let event_start_time = moment(values.event_start_time).format('HH:mm:ss:a');
    let event_end_time = moment(values.event_end_time).format('HH:mm:ss:a');
    let event_date = moment(values.event_date).format('YYYY-MM-YY');
    let created = serverTimestamp();
    setSubmitLoader(true);
    if (!event_description) {
      event_description = '';
    }
    try {
      const eventRef = await ref(db, 'events');
      await push(eventRef, {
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
      openNotificationWithIcon('success', 'Event added successfully!');
      router.push('/admin/event');
      setSubmitLoader(false);
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };

  return (
    <>
      <Card>
        <Row>
          <Col xs={24} sm={12} md={12} lg={12} xl={12}>
            <Form onFinish={handleSubmitForm}>
              <Form.Item
                label='Event Name'
                name='event_name'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <Input allowClear />
              </Form.Item>
              <Form.Item
                label='Event Date'
                name='event_date'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <DatePicker allowClear={true} />
              </Form.Item>
              <Form.Item name='event_description' label='Event Description'>
                <Input.TextArea allowClear />
              </Form.Item>
              <Form.Item
                name='event_auction_start'
                label='Event Auction Start'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <DatePicker />
              </Form.Item>
              <Form.Item
                name='event_auction_end'
                label='Event Auction End'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <DatePicker />
              </Form.Item>
              <Form.Item
                label='Venue Name'
                name='venue_name'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <Input allowClear />
              </Form.Item>
              <Form.Item
                name='venue_address'
                label='Venue Address'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <Input.TextArea allowClear />
              </Form.Item>
              <Form.Item
                label='Event Start time'
                name='event_start_time'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <TimePicker allowClear />
              </Form.Item>
              <Form.Item
                label='Event End Time'
                name='event_end_time'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <TimePicker allowClear />
              </Form.Item>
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
    </>
  );
};

export default AddEvent;
