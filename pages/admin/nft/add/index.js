import Web3 from 'web3';
import { vault721ABI } from '../../../../blockChainAssets/abis/vault721';
import { db } from '../../../../firebase';
import web3 from '../../../../ethereum/web3';
import {
  ref,
  onValue,
  push,
  query,
  serverTimestamp,
  orderByChild,
  equalTo,
  update,
} from 'firebase/database';
import axios from 'axios';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useState } from 'react';
import { openNotificationWithIcon } from '../../../../src/utils/helper';
import { isEmpty, isObject } from 'lodash';
import { useRouter } from 'next/router';
import DashBoardWrapper from '../../../../components/partials/admin/DashBoardWrapper';
import NftForm from '../../../../components/admin/nft/NftForm';

const AddNFT = () => {
  const router = useRouter();
  const [form] = Form.useForm();
  const [submitLoader, setSubmitLoader] = useState(false);
  const [loadingDataFromOpensea, setLoadingDataFromOpensea] = useState(false);
  const [nftDataFromOpensea, setNftDataFromOpensea] = useState({});
  const [initialValue, setInitialValue] = useState({});
  const [adminWallet, setAdminWallet] = useState(false);

  const getNftDataFromOpensea = async (values) => {
    const { tokenId, contractAddress } = values;
    try {
      setLoadingDataFromOpensea(true);
      const nftRef = query(
        ref(db, 'nft-data'),
        orderByChild('token_id'),
        equalTo(tokenId)
      );

      onValue(
        nftRef,
        async (snapshot) => {
          const data = snapshot.exists();
          let filteredData;
          if (isObject(data)) {
            filteredData = Object.values(data).filter(
              (value) => value.token_id == id
            );
          }
          if (filteredData) {
            openNotificationWithIcon('error', 'This nft already exist');
            setLoadingDataFromOpensea(false);
            return;
          } else {
            //****** Testing
            try {
              const data = await axios.get(
                `https://api.opensea.io/api/v1/asset/${contractAddress}/${tokenId}/`,
                {
                      headers: {
                        'X-API-KEY': 'e7c9a8f253e9406d879c17077f3f6dff',
                      },
                    }
                );
              if (data?.data) {
                setNftDataFromOpensea(data.data);
                setFormDataFunc(data.data);
              }
            } catch (err) {
              openNotificationWithIcon('error', err.message);
              setLoadingDataFromOpensea(false);
            }
            //****** Live
            // const data = await axios.get(
            //   `https://api.opensea.io/api/v1/asset/${contractAddress}/${tokenId}/`,
            //   {
            //     headers: {
            //       'X-API-KEY': 'e7c9a8f253e9406d879c17077f3f6dff',
            //     },
            //   }
            // );
          }
        },
        {
          onlyOnce: true,
        }
      );
    } catch (err) {
      setLoadingDataFromOpensea(false);
      openNotificationWithIcon('error', err.message);
    }
  };

  const handleSubmitForm = async (values) => {
    setSubmitLoader(true);
    const adminContractAddress =
      process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
    let created = serverTimestamp();
    const {
      artist_name,
      collection_name,
      collection_description,
      owner_wallet,
      starting_bid,
      reserve_price,
      vault_collections,
    } = values;
    const {
      token_id,
      asset_contract: { address: contract_address },
    } = nftDataFromOpensea;
    const type = await getImageType(
      nftDataFromOpensea?.animation_original_url
        ? nftDataFromOpensea.animation_original_url
        : nftDataFromOpensea.image_thumbnail_url
    );
    const url = nftDataFromOpensea?.animation_original_url
      ? nftDataFromOpensea.animation_original_url
      : nftDataFromOpensea.image_thumbnail_url;
    const newUrl = url.split('=')[0] + '=s600';
    const contractType = nftDataFromOpensea?.asset_contract?.schema_name;
    //add in blockchain
    // if (adminWallet) {
    //   if (typeof web3 !== 'undefined') {
    //     const web3js = new Web3(web3.currentProvider);
    //     const accounts = await ethereum.request({
    //       method: 'eth_requestAccounts',
    //     });
    //     let account = accounts[0];
    //     if (account) {
    //       const vault721 = new web3js.eth.Contract(
    //         vault721ABI,
    //         adminContractAddress
    //       );
    //       vault721.methods
    //         .setVaultData(
    //           `${contract_address}_${token_id}_${owner_wallet}`.toLowerCase(),
    //           contract_address,
    //           owner_wallet,
    //           token_id,
    //           Web3.utils.toWei(reserve_price + '', 'ether')
    //         )
    //         .send({ from: account })
    //         .then(async (res) => {
    //           try {
    //             const nftRef = await ref(db, 'nft-data');
    //             const newNftRef = await push(nftRef, {
    //               contract_address,
    //               token_id,
    //               collection_name,
    //               artist_name,
    //               collection_description,
    //               owner_wallet,
    //               starting_bid: parseFloat(starting_bid),
    //               reserve_price: parseFloat(reserve_price),
    //               created,
    //               type: 'ERC1155',
    //               url: newUrl,
    //               highest_bid: 0,
    //               ...(contractType && { contractType }),
    //             });
    //             const vaultCollectionsRef = await ref(
    //               db,
    //               'nft-data/' + newNftRef.key + '/vault_collections'
    //             );
    //             vault_collections &&
    //               vault_collections?.length > 0 &&
    //               vault_collections.forEach((collection) => {
    //                 update(vaultCollectionsRef, {
    //                   [collection.vault_collection_name]: collection,
    //                 });
    //               });
    //             router.push('/admin/nft');
    //             openNotificationWithIcon('success', 'Nft added successfully!');
    //             setSubmitLoader(false);
    //           } catch (err) {
    //             setSubmitLoader(false);
    //             console.log(err.message);
    //           }
    //         })
    //         .catch((err) => {
    //           console.log(err.message);
    //         });
    //     }
    //   } else {
    //     // Handle the case where the user doesn't have Metamask installed
    //     // Probably show them a message prompting them to install Metamask
    //   }
    // } else {
    //   setSubmitLoader(false);
    //   if (typeof window !== 'undefined' && typeof window.web3 !== 'undefined') {
    //     try {
    //       await window.ethereum.enable();
    //       const accounts = await web3.eth.getAccounts();
    //       setAdminWallet(accounts[0]);
    //     } catch (err) {
    //       console.log(err);
    //     }
    //   }
    // }
    try {
      const nftRef = await ref(db, 'nft-data');
      const newNftRef = await push(nftRef, {
        contract_address,
        token_id,
        collection_name,
        artist_name,
        collection_description,
        owner_wallet,
        starting_bid: parseFloat(starting_bid),
        reserve_price: parseFloat(reserve_price),
        created,
        type: 'ERC1155',
        url: newUrl,
        is_sold: false,
        ...(contractType && { contractType }),
      });
      const vaultCollectionsRef = await ref(
        db,
        'nft-data/' + newNftRef.key + '/vault_collections'
      );
      vault_collections &&
        vault_collections?.length > 0 &&
        vault_collections.forEach((collection) => {
          update(vaultCollectionsRef, {
            [collection.vault_collection_name]: collection,
          });
        });
      router.push('/admin/nft');
      openNotificationWithIcon('success', 'Nft added successfully!');
      setSubmitLoader(false);
    } catch (err) {
      setSubmitLoader(false);
      console.log(err.message);
    }
  };

  async function getImageType(url) {
    try {
      let resp = await axios.get(url, {
        responseType: 'stream',
      });
      const contentType = resp.headers['content-type'];
      return contentType;
    } catch (err) {
      return;
    }
  }

  const setFormDataFunc = (data) => {
    let tempInitialValue = {};
    let username = data?.creator?.user?.username;
    let description = data?.collection?.description;
    let name = data?.collection?.name;
    let top_ownerships = data?.top_ownerships;

    tempInitialValue['artist_name'] = username;
    tempInitialValue['collection_name'] = name;
    tempInitialValue['collection_description'] = description;
    if (top_ownerships?.[0]?.owner?.address) {
      tempInitialValue['owner_wallet'] = top_ownerships?.[0]?.owner?.address;
    } else {
      tempInitialValue['owner_wallet'] = '';
    }
    // tempInitialValue['vault_collections'] = [{ vault_collection_name: '' }];
    setInitialValue(tempInitialValue);
  };

  return (
    <DashBoardWrapper>
      <Card>
        <Row>
          <Col xs={24} sm={12} md={12} lg={12} xl={12}>
            <Form onFinish={getNftDataFromOpensea} className='reportForm'>
              <Form.Item
                name='contractAddress'
                label='Contract Address'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <Input allowClear />
              </Form.Item>
              <Form.Item
                name='tokenId'
                label='Token Id'
                rules={[
                  {
                    required: true,
                  },
                ]}
              >
                <Input allowClear />
              </Form.Item>
              <Row>
                <Col>
                  <Button
                    type='primary'
                    htmlType='submit'
                    loading={loadingDataFromOpensea}
                    disabled={loadingDataFromOpensea}
                  >
                    Get Data from OpenSea
                  </Button>
                </Col>
              </Row>
            </Form>
          </Col>
        </Row>
        <br></br>
        <br></br>
        {!isEmpty(initialValue) && (
          <Row>
            <Col xs={24} sm={12} md={12} lg={12} xl={12}>
              <Form
                form={form}
                initialValues={initialValue}
                key={initialValue}
                onFinish={handleSubmitForm}
              >
                <NftForm />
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
        )}
      </Card>
    </DashBoardWrapper>
  );
};

export default AddNFT;
