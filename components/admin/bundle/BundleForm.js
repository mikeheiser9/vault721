import { Form, Input, Select } from 'antd';
import { useEffect, useState } from 'react';
import { fetchVaultCollectionFromEvent } from '../../../src/services/event';
import { fetchAllNFT } from '../../../src/services/nft';
import { fetchAllNftBundle } from '../../../src/services/bundle';

const BundleForm = ({ formRef, initialValue, setNftDataFunc }) => {
  const [collectionArrayState, setCollectionArrayState] = useState([]);
  const [nftObjState, setNftObjState] = useState([]);
  const [countTotalReservePrice, setCountTotalReservePrice] = useState(true);
  const [nftWithSameOwnerData, setNftWithSameOwnerData] = useState(null);
  const [optionsSelected, setOptionsSelected] = useState([]);

  useEffect(() => {
    initialValue && getAllNftBundle();
  }, [initialValue]);

  const getAllNftBundle = async () => {
    const data = await fetchAllNftBundle();
    const nftsIncludeInBundle = [];
    Object.values(data).map((d) => {
      nftsIncludeInBundle.push(...Object.values(d.nft_bundle));
    });
    fetchCollectionCF(Object.values(nftsIncludeInBundle));
  };

  const fetchCollectionCF = async (nftsIncludeInBundle) => {
    try {
      const collectionData = await fetchVaultCollectionFromEvent();
      collectionData && setCollectionArrayState(collectionData);
      const nftData = await fetchAllNFT();
      setNftDataFunc(nftData);
      let notAssignNFTS = {};
      Object.keys(nftData).forEach((n) => {
        if (!nftsIncludeInBundle.includes(n)) {
          notAssignNFTS[n] = nftData[n];
        }
      });
      if (initialValue !== 'false') {
        Object.keys(nftData).forEach((n) => {
          if (initialValue?.nft_bundle.includes(n)) {
            notAssignNFTS[n] = nftData[n];
          }
        });
        filterNFTByOwner(notAssignNFTS, initialValue.nft_bundle);
      }
      notAssignNFTS && setNftObjState(notAssignNFTS);
    } catch (err) {
      console.log('error', err?.message);
    }
  };

  const filterNFTByOwner = (nftData, nftKey) => {
    console.log({ nftData });
    if (nftKey.length > 0 && !nftWithSameOwnerData) {
      let nftWithSameOwner = {};
      let singleNft;
      Object.keys(nftData).forEach((key, index) => {
        if (key === nftKey[0]) {
          singleNft = nftData[key];
        }
      });
      Object.keys(nftData).forEach((key, index) => {
        if (
          nftData[key]?.owner_wallet?.toLowerCase() ===
          singleNft?.owner_wallet?.toLowerCase()
        ) {
          nftWithSameOwner[key] = {
            ...nftWithSameOwner[key],
            ...nftData[key],
          };
        }
      });
      nftWithSameOwner && setNftWithSameOwnerData(nftWithSameOwner);
    } else if (nftKey.length === 0) {
      setNftWithSameOwnerData(null);
    }
  };
  const { Option } = Select;

  return (
    <>
      <Form.Item
        label='NFT bundle (max select 10 NFT)'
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
          placeholder='Select NFT (max select 10 NFT)'
          filterOption={(input, option) =>
            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
          filterSort={(optionA, optionB) =>
            optionA.children
              .toLowerCase()
              .localeCompare(optionB.children.toLowerCase())
          }
          onChange={(e) => {
            filterNFTByOwner(nftObjState, e);
            if (formRef && countTotalReservePrice) {
              let totalReservePrice = 0;
              e.map((key) => {
                totalReservePrice += nftObjState[key].reserve_price;
              });
              formRef.setFieldsValue({
                bundle_reserve_price: totalReservePrice.toFixed(2),
              });
            }
            setOptionsSelected(e);
          }}
        >
          {optionsSelected.length < 10
            ? nftWithSameOwnerData
              ? Object.keys(nftWithSameOwnerData).map((key, index) => (
                  <Option
                    key={index}
                    value={key}
                  >{`${nftWithSameOwnerData[key].collection_name}--${nftWithSameOwnerData[key].token_id}`}</Option>
                ))
              : Object.keys(nftObjState).map((key, index) => (
                  <Option
                    key={index}
                    value={key}
                  >{`${nftObjState[key].collection_name}--${nftObjState[key].token_id}`}</Option>
                ))
            : null}
          {/* {nftWithSameOwnerData
            ? Object.keys(nftWithSameOwnerData).map((key, index) => (
                <Option
                  key={index}
                  value={key}
                >{`${nftWithSameOwnerData[key].collection_name}--${nftWithSameOwnerData[key].token_id}`}</Option>
              ))
            : Object.keys(nftObjState).map((key, index) => (
                <Option
                  key={index}
                  value={key}
                >{`${nftObjState[key].collection_name}--${nftObjState[key].token_id}`}</Option>
              ))} */}
          {/* {Object.keys(nftObjState).map((key, index) => (
            <Option
              key={index}
              value={key}
            >{`${nftObjState[key].collection_name}--${nftObjState[key].token_id}`}</Option>
          ))} */}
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
        <Input allowClear onChange={() => setCountTotalReservePrice(false)} />
      </Form.Item>

      <Form.Item
        label='Bundle Starting Bid'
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
          filterOption={(input, option) =>
            option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
          }
          filterSort={(optionA, optionB) =>
            optionA.children
              .toLowerCase()
              .localeCompare(optionB.children.toLowerCase())
          }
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
