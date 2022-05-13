import dynamic from 'next/dynamic';
import { useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { Form, Input, Modal, Upload } from 'antd';
import { useEffect } from 'react';
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
});

const RsvpForm = ({ initialValue, eventDescription, setEventDescription }) => {
  const [state, setState] = useState({
    previewVisible: false,
    previewImage: '',
    previewTitle: '',
    fileList: [],
  });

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

      <div
        className='ant-row ant-form-item editorrow'
        style={{ rowGap: '0px' }}
      >
        <div className='ant-col ant-form-item-label'>
          <label className='ant-form-item-required'>Event Description</label>
        </div>
        <div className='ant-col ant-form-item-control'>
          <div className='ant-form-item-control-input'>
            <ReactQuill
              modules={modules}
              defaultValue={eventDescription}
              onChange={(content, delta, source, editor) => {
                setEventDescription(editor.getHTML());
              }}
            />
          </div>
        </div>
      </div>
      <Form.Item
        label={`${initialValue ? 'New Password' : 'Password'}`}
        name='password'
        rules={[
          {
            required: initialValue ? false : true,
          },
        ]}
      >
        <Input allowClear />
      </Form.Item>
      <Form.Item
        label='Max Guests'
        name={'max_guests'}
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

export default RsvpForm;
