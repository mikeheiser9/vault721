import dynamic from 'next/dynamic';
import { Button, Form, Input } from 'antd';
import { PlusOutlined, CloseCircleOutlined } from '@ant-design/icons';
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
});
const NftForm = ({ setCollectionDescription, collectionDescription }) => {
  const modules = {
    toolbar: [
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      [{ indent: '-1' }, { indent: '+1' }],
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      [{ align: [] }],
      ['clean'],
    ],
  };

  return (
    <>
      <Form.Item
        name='artist_name'
        label='Artist Name'
        rules={[
          {
            required: true,
          },
        ]}
      >
        <Input allowClear />
      </Form.Item>
      <Form.Item
        name='collection_name'
        label='Collection Name'
        rules={[
          {
            required: true,
          },
        ]}
      >
        <Input allowClear />
      </Form.Item>

      <div
        className='ant-row ant-form-item editorrow'
        style={{ rowGap: '0px' }}
      >
        <div className='ant-col ant-form-item-label'>
          <label className='ant-form-item-required'>
            Collection Description
          </label>
        </div>
        <div className='ant-col ant-form-item-control'>
          <div className='ant-form-item-control-input'>
            <ReactQuill
              modules={modules}
              defaultValue={collectionDescription.html}
              onChange={(content, delta, source, editor) => {
                setCollectionDescription({
                  html: editor.getHTML(),
                  text: editor.getText(),
                });
              }}
            />
          </div>
        </div>
      </div>

      <Form.Item name='owner_wallet' label='Owner Wallet'>
        <Input allowClear disabled />
      </Form.Item>
      <Form.Item name='url' label='File url'>
        <Input allowClear />
      </Form.Item>
      <span></span>
      <Form.Item name='type' label='File Type (video/mp4,video/mov,image/jpg)'>
        <Input allowClear />
      </Form.Item>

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
              const rx_live = /^[+-]?\d*(?:[.,]\d*)?$/;
              if (v && !rx_live.test(v)) {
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
              const rx_live = /^[+-]?\d*(?:[.,]\d*)?$/;
              if (v && !rx_live.test(v)) {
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
        <Input allowClear pattern='[+-]?\d+(?:[.,]\d+)?' />
      </Form.Item>
    </>
  );
};

export default NftForm;
