import { Form, Input } from 'antd';

const UserRsvpForm = ({ isEditForm, eventDetail }) => {
  return (
    <>
      <Form.Item
        name='first_name'
        rules={[
          {
            required: true,
          },
        ]}
      >
        <Input placeholder='First Name*' allowClear />
      </Form.Item>
      <Form.Item
        name='last_name'
        rules={[
          {
            required: true,
          },
        ]}
      >
        <Input placeholder='Last Name*' allowClear />
      </Form.Item>
      <Form.Item
        name={'email'}
        rules={[
          {
            type: 'email',
            required: true,
            message: 'Email is not a valid email!',
          },
        ]}
      >
        <Input
          placeholder='Email Address*'
          disabled={isEditForm ? true : false}
        />
      </Form.Item>
      <Form.Item
        name={'phone'}
        rules={[
          {
            required: false,
            message: false,
          },
          {
            validator(e, v) {
              const rx_live = /^[+-]?\d*(?:[.,]\d*)?$/;
              if (v && !rx_live.test(v)) {
                return Promise.reject('Invalid input');
              } else {
                return Promise.resolve();
              }
            },
          },
        ]}
      >
        <Input
          allowClear
          pattern='[+-]?\d+(?:[.,]\d+)?'
          placeholder='Phone (optional)'
        />
      </Form.Item>
      <Form.Item name='wallet_address'>
        <Input allowClear placeholder='Ethereum Wallet Address (optional)' />
      </Form.Item>
      <Form.Item
        name={'max_guests'}
        rules={[
          {
            required: false,
            message: false,
          },
          {
            validator(e, v) {
              if (eventDetail) {
                if (Number(eventDetail.max_guests) < Number(v)) {
                  return Promise.reject(`Maximum guest limit reached`);
                }
              }
              const rx_live = /^\d+$/;
              if (v && !rx_live.test(v)) {
                return Promise.reject('Invalid input');
              } else {
                return Promise.resolve();
              }
            },
          },
        ]}
      >
        <Input
          allowClear
          pattern='[+-]?\d+(?:[.,]\d+)?'
          placeholder='Number of Guests'
        />
      </Form.Item>
    </>
  );
};

export default UserRsvpForm;
