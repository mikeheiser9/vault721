import dynamic from 'next/dynamic';
import { useState } from 'react';
import { PlusOutlined } from '@ant-design/icons';
import { Button, DatePicker, Form, Input, Modal, Upload } from 'antd';
import { useEffect } from 'react';
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
});

const PastEventForm = ({
  initialValue,
  setEventDescription,
  eventDescription,
}) => {
  const [state, setState] = useState({
    previewVisible: false,
    previewImage: '',
    previewTitle: '',
    fileList: [],
    multipleFileList: [],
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
    if (initialValue) {
      let tempMultipleImageList = initialValue?.event_images?.map(
        (filePath, index) => ({
          uid: index,
          name: 'image.png',
          status: 'done',
          url: `${process.env.NEXT_PUBLIC_API_URL}${filePath}`,
          filePath: filePath,
        })
      );

      let tempImageList = false;
      if (initialValue?.event_image) {
        tempImageList = [
          {
            uid: '1',
            name: 'image.png',
            status: 'done',
            url: `${process.env.NEXT_PUBLIC_API_URL}${initialValue.event_image}`,
          },
        ];
      }

      setState({
        ...state,
        ...(tempImageList && { fileList: tempImageList }),
        ...(tempMultipleImageList && {
          multipleFileList: tempMultipleImageList,
        }),
      });
    }
  }, [initialValue]);

  function getBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  const handleChange = ({ fileList }) => setState({ ...state, fileList });

  const handleEventImagesChange = ({ fileList }) => {
    setState({ ...state, multipleFileList: fileList });
  };

  const handlePreview = async (file, type) => {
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
  const {
    previewVisible,
    previewImage,
    fileList,
    previewTitle,
    multipleFileList,
  } = state;

  return (
    <>
      <Form.Item label='Event Image' name='event_image'>
        <Upload
          listType='picture-card'
          fileList={fileList}
          accept='.png,.jpg,.jpeg'
          onPreview={(e) => handlePreview(e)}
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
      <Form.Item label='Event During' name='event_during'>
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
        <DatePicker allowClear={true} format='YYYY-MM-DD' />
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
              defaultValue={eventDescription.html}
              onChange={(content, delta, source, editor) => {
                setEventDescription({
                  html: editor.getHTML(),
                  text: editor.getText(),
                });
              }}
            />
          </div>
        </div>
      </div>
      <Form.Item label='Video Link' name='video_link'>
        <Input allowClear />
      </Form.Item>
      <Form.Item label='Event Images' name='event_images'>
        <Upload
          listType='picture-card'
          fileList={multipleFileList}
          accept='.png,.jpg,.jpeg'
          onPreview={(e) => handlePreview(e)}
          onChange={handleEventImagesChange}
          multiple={true}
          maxCount={10}
        >
          {/* {multipleFileList.length >= 4 ? null : uploadButton} */}
          {uploadButton}
        </Upload>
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

export default PastEventForm;
