import { PlusOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { Button, Col, DatePicker, Form, Input, TimePicker } from 'antd';
const EventForm = () => {
  return (
    <>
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
      <h2>Vault Collections</h2>
      <Form.List name='vault_collections'>
        {(fields, { add, remove }) => (
          <>
            {fields.map((field, index) => (
              <div key={index} className='collection-wrapper'>
                <Form.Item
                  label='Vault Collection Name'
                  name={[field.name, 'vault_collection_name']}
                  fieldKey={[field.fieldKey, 'vault_collection_name']}
                  rules={[
                    {
                      required: true,
                    },
                  ]}
                >
                  <Input allowClear />
                </Form.Item>
                <CloseCircleOutlined
                  className='close-question__card'
                  onClick={() => {
                    remove(field.name);
                  }}
                />
              </div>
            ))}
            <Form.Item className='questions-card__wrapper'>
              <Button
                type='dashed'
                onClick={() => {
                  add();
                }}
                block
                icon={<PlusOutlined />}
              >
                <span>Vault Collection</span>
              </Button>
            </Form.Item>
          </>
        )}
      </Form.List>
    </>
  );
};

export default EventForm;
