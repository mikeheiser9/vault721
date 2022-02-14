import { Button, DatePicker, Form, Input } from 'antd';
import { PlusOutlined, CloseCircleOutlined } from '@ant-design/icons';
const NftForm = () => {
  return (
    <>
      <Form.Item name='artist_name' label='Artist Name'>
        <Input allowClear disabled />
      </Form.Item>
      <Form.Item name='collection_name' label='Collection Name'>
        <Input allowClear disabled />
      </Form.Item>
      <Form.Item name='collection_description' label='Collection Description'>
        <Input.TextArea allowClear disabled />
      </Form.Item>
      <Form.Item name='owner_wallet' label='Owner Wallet'>
        <Input allowClear disabled />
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
      <Form.Item
        label='Starting Bid'
        name={'starting_bid'}
        rules={[
          {
            required: true,
            message: false,
          },
          {
            validator(e, v) {
              if (v && isNaN(parseInt(v))) {
                return Promise.reject('Invalid input');
              } else if (!v || v == '' || v == null) {
                return Promise.reject('Starting bid required!');
              } else {
                return Promise.resolve();
              }
            },
          },
        ]}
      >
        <Input allowClear />
      </Form.Item>
      <Form.Item
        label='Reserve Price'
        name={'reserve_price'}
        rules={[
          {
            required: true,
            message: false,
          },
          {
            validator(e, v) {
              if (v && isNaN(parseInt(v))) {
                return Promise.reject('Invalid input');
              } else if (!v || v == '' || v == null) {
                return Promise.reject('Reverse price required!');
              } else {
                return Promise.resolve();
              }
            },
          },
        ]}
      >
        <Input allowClear />
      </Form.Item>
      <Form.Item
        name='auction_range'
        label='Auction Range'
        rules={[
          {
            required: true,
          },
        ]}
      >
        <DatePicker.RangePicker
          showTime={{ format: 'HH:mm:ss' }}
          format='YYYY-MM-DD HH:mm:ss'
          allowClear={true}
        />
      </Form.Item>
    </>
  );
};

export default NftForm;
