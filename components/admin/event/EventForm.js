import { useState } from 'react';
import { PlusOutlined, CloseCircleOutlined } from '@ant-design/icons';
import { Button, DatePicker, Form, Input, Modal, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useEffect } from 'react';

const EventForm = ({ initialValue }) => {
  const [state, setState] = useState({
    previewVisible: false,
    previewImage: '',
    previewTitle: '',
    fileList: [],
  });

  useEffect(() => {
    if (initialValue?.event_image) {
      setState({
        ...state,
        fileList: [
          {
            uid: '-1',
            name: 'image.png',
            status: 'done',
            url: `${process.env.NEXT_PUBLIC_API_URL}${initialValue.event_image}`,
          },
        ],
      });
    }
  }, [initialValue?.event_image]);

  function getBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  const handleChange = ({ fileList }) => setState({ ...state, fileList });

  const handlePreview = async (file) => {
    if (!file.url && !file.preview) {
      file.preview = await getBase64(file.originFileObj);
    }
    setState({
      ...state,
      previewImage: file.url || file.preview,
      previewVisible: true,
      previewTitle:
        file.name || file.url.substring(file.url.lastIndexOf('/') + 1),
    });
  };

  const handleCancel = () => setState({ ...state, previewVisible: false });

  const uploadButton = (
    <div>
      <PlusOutlined />
      <div style={{ marginTop: 8 }}>Upload</div>
    </div>
  );
  const { previewVisible, previewImage, fileList, previewTitle } = state;
  return (
    <>
      <Form.Item
        label='Event Image'
        name='event_image'
        rules={[
          {
            required: true,
          },
        ]}
      >
        {/* <Upload
          listType='picture-card'
          beforeUpload={() => false}
          showUploadList={false}
          accept='.png,.jpg'
          maxCount={1}
          multiple={false}
        >
          <Button icon={<UploadOutlined />}>Upload</Button>
          {uploadButton}
        </Upload> */}
        <Upload
          listType='picture-card'
          fileList={fileList}
          accept='.png,.jpg,.jpeg'
          onPreview={handlePreview}
          onChange={handleChange}
          multiple={false}
        >
          {fileList.length >= 1 ? null : uploadButton}
        </Upload>
      </Form.Item>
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
        name='event_time_range'
        label='Event Time Range'
        rules={[
          {
            required: true,
          },
        ]}
      >
        <DatePicker.RangePicker
          className='admin-range-picker'
          showTime={{ format: 'HH:mm:ss' }}
          format='YYYY-MM-DD HH:mm:ss'
          allowClear={true}
        />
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
      <Modal
        visible={previewVisible}
        title={previewTitle}
        footer={null}
        onCancel={handleCancel}
      >
        <img alt='example' style={{ width: '100%' }} src={previewImage} />
      </Modal>
    </>
  );
};

export default EventForm;
