import { Button, Col, DatePicker, Form, Input, Select, TimePicker } from 'antd';
import { useEffect, useState } from 'react';
import { fetchVaultCollectionFromEvent } from '../../../src/services/event';
import { fetchAllNFT } from '../../../src/services/nft';
const BundleForm = ({ formRef }) => {
  const [collectionArrayState, setCollectionArrayState] = useState([]);
  const [nftObjState, setNftObjState] = useState([]);
  const [countTotalReservePrice, setCountTotalReservePrice] = useState(true);
  useEffect(() => {
    fetchCollectionCF();
  }, []);

  const fetchCollectionCF = async () => {
    try {
      const collectionData = await fetchVaultCollectionFromEvent();
      collectionData && setCollectionArrayState(collectionData);
      const nftData = await fetchAllNFT();
      nftData && setNftObjState(nftData);
    } catch (err) {
      console.log('error', err?.message);
    }
  };
  const { Option } = Select;

  return (
    <>
      <Form.Item
        label='NFT bundle'
        name='nft_bundle'
        rules={[
          {
            required: true,
          },
        ]}
      >
        <Select
          mode='multiple'
          allowClear
          style={{ width: '100%' }}
          placeholder='Select NFT'
          onChange={(e) => {
            if (formRef && countTotalReservePrice) {
              let totalReservePrice = 0;
              e.map((key) => {
                totalReservePrice += nftObjState[key].reserve_price;
              });
              formRef.setFieldsValue({
                bundle_reserve_price: totalReservePrice.toFixed(2),
              });
            }
          }}
        >
          {Object.keys(nftObjState).map((key, index) => (
            <Option
              key={index}
              value={key}
            >{`${nftObjState[key].collection_name}--${nftObjState[key].token_id}`}</Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item
        label='Bundle Name'
        name='bundle_name'
        rules={[
          {
            required: true,
          },
        ]}
      >
        <Input allowClear />
      </Form.Item>
      <Form.Item
        label='Bundle Reserve Price'
        name='bundle_reserve_price'
        rules={[
          {
            required: true,
            message: false,
          },
          {
            validator(e, v) {
              if (v && isNaN(parseFloat(v))) {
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
        <Input allowClear onChange={() => setCountTotalReservePrice(false)} />
      </Form.Item>
      <Form.Item name='bundle_description' label='Bundle Description'>
        <Input.TextArea allowClear />
      </Form.Item>
      <Form.Item
        label='Collection'
        name='collections'
        rules={[
          {
            required: true,
          },
        ]}
      >
        <Select
          mode='multiple'
          allowClear
          style={{ width: '100%' }}
          placeholder='Select NFT'
        >
          {collectionArrayState.map((collection, index) => (
            <Option key={index} value={collection}>
              {collection}
            </Option>
          ))}
        </Select>
      </Form.Item>
    </>
  );
};

export default BundleForm;
