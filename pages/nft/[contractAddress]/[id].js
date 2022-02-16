import { equalTo, onValue, orderByChild, query, ref } from 'firebase/database';
import { isObject } from 'lodash';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import AuctionBidFeed from '../../../components/AuctionBidFeed';
import AuctionTimer from '../../../components/AuctionTimer';
import NftBidTrack from '../../../components/NftBidTrack';
import PlaceBidButton from '../../../components/PlaceBidButton';
import VoneHeader from '../../../components/VoneHeader';
import { db } from '../../../firebase';
import {
  changeOwnerById,
  fetchNFTByContractAddress,
  setIsApproveByOwner,
} from '../../../src/services/nft';
import { standardErc721ABI } from '../../../blockChainAssets/abis/standardErc721';
// import { erc1155, vault721ABI } from '../../../blockChainAssets/abis/vault721';
import {
  checkAuctionStage,
  getEthToDollarPrice,
} from '../../../src/utils/helper';
import Web3 from 'web3';

const NftDetail = (props) => {
  const [wallet, setWallet] = useState('');
  // const wallet = localStorage.getItem('userWallet');
  const [nftDataObj, setNftDataObj] = useState(false);
  const [eventDetail, setEventDetail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [nftId, setNftId] = useState(false);
  const [liveEthPriceInDollar, setLiveEthPriceInDollar] = useState(false);
  const [approveVisible, setApproveVisible] = useState(false);
  const [claimBtnVisible, setClaimBtnVisible] = useState(false);
  const [winnerData, setWinnerData] = useState(false);
  const [auctionStage, setAuctionStage] = useState('');
  const router = useRouter();
  const { id, event, contractAddress } = router.query;
  useEffect(() => {
    const interval = setInterval(() => {
      convertEthToDollar();
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (props.address) {
      setWallet(props.address);
    } else {
      const wallet = localStorage.getItem('userWallet');
      wallet && setWallet(wallet);
    }
  }, [props.address]);

  useEffect(() => {
    let auctionInterval;
    if (nftId && eventDetail) {
      let stage;
      auctionInterval = setInterval(() => {
        stage = checkAuctionStage(
          eventDetail.event_auction_start,
          eventDetail.event_auction_end
        );
        setAuctionStage(stage);
        if (stage === 'AUCTION_ENDED') {
          setAuctionStage(stage);
          clearInterval(auctionInterval);
          checkAuctionEndOrNot(nftId);
        }
      }, 1000);
    }
    return () => {
      clearInterval(auctionInterval);
    };
  }, [nftId, eventDetail]);

  const checkAuctionEndOrNot = (nftId) => {
    try {
      const nftRef = ref(db, `nft-data/${nftId}/winning_bid`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        if (data && isObject(data)) {
          setWinnerData(data);
          checkApprovedOrNot();
        } else {
          setWinnerData(false);
        }
      });
    } catch (err) {
      console.log('error', err.message);
    }
  };

  const convertEthToDollar = async () => {
    const data = await getEthToDollarPrice();
    data?.data && data?.data?.USD && setLiveEthPriceInDollar(data?.data?.USD);
  };

  useEffect(() => {
    contractAddress && id && fetchNftByEventNameFunc(contractAddress, id);
  }, [contractAddress, id]);

  //for fetch nft by event name
  const fetchNftByEventNameFunc = async (contractAddress, id) => {
    try {
      setLoading(true);
      const data = await fetchNFTByContractAddress(contractAddress, id);
      if (data?.data && data?.key) {
        setNftId(data?.key);
        setNftDataObj(data?.data);
      }
      const eventRef = query(
        ref(db, 'events'),
        orderByChild(`event_name`),
        equalTo(event.trim())
      );
      onValue(eventRef, (snapshot) => {
        const data = snapshot.val();
        if (isObject(data)) {
          setEventDetail(Object.values(data)[0]);
        }
        setLoading(false);
      });
    } catch (err) {
      console.log('error', err.message);
      setLoading(false);
    }
  };

  let erc721 = [
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'approved',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'Approval',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
        {
          indexed: false,
          internalType: 'bool',
          name: 'approved',
          type: 'bool',
        },
      ],
      name: 'ApprovalForAll',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'Transfer',
      type: 'event',
    },
    {
      inputs: [
        {
          internalType: 'bytes4',
          name: 'interfaceId',
          type: 'bytes4',
        },
      ],
      name: 'supportsInterface',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
      ],
      name: 'balanceOf',
      outputs: [
        {
          internalType: 'uint256',
          name: 'balance',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'ownerOf',
      outputs: [
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'transferFrom',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'approve',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'getApproved',
      outputs: [
        {
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
        {
          internalType: 'bool',
          name: '_approved',
          type: 'bool',
        },
      ],
      name: 'setApprovalForAll',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
      ],
      name: 'isApprovedForAll',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
      ],
      name: 'safeTransferFrom',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
        {
          internalType: 'bytes',
          name: 'data',
          type: 'bytes',
        },
      ],
      name: 'safeTransferFrom',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ];
  let erc1155 = [
    {
      inputs: [
        {
          internalType: 'string',
          name: 'uri_',
          type: 'string',
        },
      ],
      stateMutability: 'nonpayable',
      type: 'constructor',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
        {
          indexed: false,
          internalType: 'bool',
          name: 'approved',
          type: 'bool',
        },
      ],
      name: 'ApprovalForAll',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          indexed: false,
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
        {
          indexed: false,
          internalType: 'uint256[]',
          name: 'values',
          type: 'uint256[]',
        },
      ],
      name: 'TransferBatch',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          indexed: false,
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
        {
          indexed: false,
          internalType: 'uint256',
          name: 'value',
          type: 'uint256',
        },
      ],
      name: 'TransferSingle',
      type: 'event',
    },
    {
      anonymous: false,
      inputs: [
        {
          indexed: false,
          internalType: 'string',
          name: 'value',
          type: 'string',
        },
        {
          indexed: true,
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
      ],
      name: 'URI',
      type: 'event',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
      ],
      name: 'balanceOf',
      outputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address[]',
          name: 'accounts',
          type: 'address[]',
        },
        {
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
      ],
      name: 'balanceOfBatch',
      outputs: [
        {
          internalType: 'uint256[]',
          name: '',
          type: 'uint256[]',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'account',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
      ],
      name: 'isApprovedForAll',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256[]',
          name: 'ids',
          type: 'uint256[]',
        },
        {
          internalType: 'uint256[]',
          name: 'amounts',
          type: 'uint256[]',
        },
        {
          internalType: 'bytes',
          name: 'data',
          type: 'bytes',
        },
      ],
      name: 'safeBatchTransferFrom',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'from',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'to',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'id',
          type: 'uint256',
        },
        {
          internalType: 'uint256',
          name: 'amount',
          type: 'uint256',
        },
        {
          internalType: 'bytes',
          name: 'data',
          type: 'bytes',
        },
      ],
      name: 'safeTransferFrom',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'operator',
          type: 'address',
        },
        {
          internalType: 'bool',
          name: 'approved',
          type: 'bool',
        },
      ],
      name: 'setApprovalForAll',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'bytes4',
          name: 'interfaceId',
          type: 'bytes4',
        },
      ],
      name: 'supportsInterface',
      outputs: [
        {
          internalType: 'bool',
          name: '',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
      ],
      name: 'uri',
      outputs: [
        {
          internalType: 'string',
          name: '',
          type: 'string',
        },
      ],
      stateMutability: 'view',
      type: 'function',
    },
  ];

  let abi3 = [
    {
      anonymous: false,
      inputs: [
        {
          indexed: true,
          internalType: 'address',
          name: 'previousOwner',
          type: 'address',
        },
        {
          indexed: true,
          internalType: 'address',
          name: 'newOwner',
          type: 'address',
        },
      ],
      name: 'OwnershipTransferred',
      type: 'event',
    },
    {
      inputs: [],
      name: 'owner',
      outputs: [
        {
          internalType: 'address',
          name: '',
          type: 'address',
        },
      ],
      stateMutability: 'view',
      type: 'function',
      constant: true,
    },
    {
      inputs: [],
      name: 'renounceOwnership',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: 'newOwner',
          type: 'address',
        },
      ],
      name: 'transferOwnership',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: '',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: '',
          type: 'uint256',
        },
        {
          internalType: 'address',
          name: '',
          type: 'address',
        },
      ],
      name: 'vaultItemData',
      outputs: [
        {
          internalType: 'address',
          name: 'nftContract',
          type: 'address',
        },
        {
          internalType: 'address',
          name: 'owner',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'tokenId',
          type: 'uint256',
        },
        {
          internalType: 'address',
          name: 'bidder',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: 'bidderPrice',
          type: 'uint256',
        },
        {
          internalType: 'uint256',
          name: 'commision',
          type: 'uint256',
        },
        {
          internalType: 'bool',
          name: 'sold',
          type: 'bool',
        },
      ],
      stateMutability: 'view',
      type: 'function',
      constant: true,
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: '_nftContract',
          type: 'address',
        },
        {
          internalType: 'address',
          name: '_owner',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: '_tokenId',
          type: 'uint256',
        },
        {
          internalType: 'address',
          name: '_bidder',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: '_bidderPrice',
          type: 'uint256',
        },
      ],
      name: 'setVaultData',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'uint64',
          name: '_commision',
          type: 'uint64',
        },
      ],
      name: 'setLevelUpFee',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: '_nftContract',
          type: 'address',
        },
        {
          internalType: 'address',
          name: '_owner',
          type: 'address',
        },
        {
          internalType: 'address',
          name: '_bidder',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: '_tokenId',
          type: 'uint256',
        },
      ],
      name: 'claimERC721',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
      payable: true,
    },
    {
      inputs: [
        {
          internalType: 'address',
          name: '_nftContract',
          type: 'address',
        },
        {
          internalType: 'address',
          name: '_owner',
          type: 'address',
        },
        {
          internalType: 'address',
          name: '_bidder',
          type: 'address',
        },
        {
          internalType: 'uint256',
          name: '_tokenId',
          type: 'uint256',
        },
        {
          internalType: 'uint256',
          name: '_amount',
          type: 'uint256',
        },
        {
          internalType: 'bytes',
          name: '_data',
          type: 'bytes',
        },
      ],
      name: 'claimERC1155',
      outputs: [],
      stateMutability: 'payable',
      type: 'function',
      payable: true,
    },
    {
      inputs: [],
      name: 'withdraw',
      outputs: [],
      stateMutability: 'nonpayable',
      type: 'function',
    },
  ]; //   let contractAddress = "0x0B1a4E589FC3501c2c1233c04bF013C9E2679dab"

  //smart contract approve for all
  const approveForAll = async () => {
    const adminContractAddress =
      process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
    const wallet = localStorage.getItem('userWallet');
    if (wallet) {
      if (typeof web3 !== 'undefined') {
        const web3js = new Web3(web3.currentProvider);
        const accounts = await ethereum.request({
          method: 'eth_requestAccounts',
        });
        let account = accounts[0];
        // let nftContractAddress = contractAddress;
        let ercContractAddress = '0x88b48f654c30e99bc2e4a1559b4dcf1ad93fa656';
        if (account) {
          const vault721 = new web3js.eth.Contract(erc1155, ercContractAddress);
          // vault721.methods
          //   .isApprovedForAll(account, adminContractAddress)
          //   .call()
          //   .then(async (res) => {
          //     if (res === true) {
          //       await setIsApproveByOwner(nftId);
          //     } else {
          let contractAddress = '0x55e4cC68881884c90DcDdB997f73639dCa897666';
          vault721.methods
            .setApprovalForAll(contractAddress, true)
            .send({ from: '0xbb32269788b37321f7D330BDBd6Fd8b69aa9441D' })
            .then(async (res) => {
              await setIsApproveByOwner(nftId);
            })
            .catch((err) => {
              console.log(err.message);
            });
          //   }
          // })
          // .catch((err) => {
          //   console.log('error', err.message);
          // });
        }
      } else {
        // Handle the case where the user doesn't have Metamask installed
        // Probably show them a message prompting them to install Metamask
      }
    } else {
      console.log('please connect metamask');
    }
  };

  //smart contract approve for all
  const claimNFTFunc = async () => {
    try {
      const adminContractAddress =
        process.env.NEXT_PUBLIC_VAULT_721_CONTRACT_ADDRESS;
      const wallet = localStorage.getItem('userWallet');
      if (wallet) {
        if (typeof web3 !== 'undefined') {
          const web3js = new Web3(web3.currentProvider);
          const accounts = await ethereum.request({
            method: 'eth_requestAccounts',
          });
          let account = accounts[0];
          if (account) {
            // let nftContractAddress = contractAddress;
            let nftOwnerWallet = nftDataObj.owner_wallet;
            let nftBidderWallet = winnerData.bidder_wallet;
            let tokenId = nftDataObj.token_id;
            let contractAddress = '0x55e4cC68881884c90DcDdB997f73639dCa897666';
            let ercContractAddress =
              '0x88b48f654c30e99bc2e4a1559b4dcf1ad93fa656';
            const vault721 = new web3js.eth.Contract(abi3, contractAddress);
            // if (nftDataObj.contractType === 'ERC1155') {
            vault721.methods
              .claimERC1155(
                ercContractAddress,
                '0xbb32269788b37321f7D330BDBd6Fd8b69aa9441D',
                '0x08A487B0859ACae3922c5799D2249A8cDdC1f64A',
                '3909202202067429029008324858911674398334960901187792849023985788220277260289',
                1,
                '0x00'
              )
              .send({
                from: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64A',
                value: '200000000000000000',
              })
              .then((res) => {
                console.log({ res });
              })
              .catch((err) => {
                console.log(err.message);
              });
            // vault721.methods
            //   .claimERC1155(
            //     1,
            //     0x00,
            //     `${nftContractAddress}_${tokenId}_${nftOwnerWallet}`.toLowerCase()
            //   )
            //   .send({
            //     from: account,
            //     value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
            //   })
            //   .then((res) => {
            //     console.log({ res });
            //   })
            //   .catch((err) => {
            //     console.log(err.message);
            //   });
            // vault721.methods
            //   .claimERC1155(
            //     1,
            //     0x00,
            //     `${nftContractAddress}_${tokenId}_${nftOwnerWallet}`.toLowerCase()
            //   )
            //   .send({
            //     from: account,
            //     value: Web3.utils.toWei(`${winnerData.bid_amount}`, 'ether'),
            //   })
            //   .then((res) => {
            //     console.log({ res });
            //   })
            //   .catch((err) => {
            //     console.log(err.message);
            //   });
            // } else {
            //   vault721.methods
            //     .claimERC721(
            //       ercContractAddress,
            //       '0x6b1FA6c546b6CaFcaAd562b9d34Aa06166dC343A',
            //       '0x08A487B0859ACae3922c5799D2249A8cDdC1f64A',
            //       5
            //     )
            //     .send({
            //       from: '0x08A487B0859ACae3922c5799D2249A8cDdC1f64A',
            //       value: '300000000000000000',
            //     })
            //     .then(async (res) => {
            //       console.log(res);
            //       // await changeOwnerById(nftId, account);
            //       // await setNftIsSoldById(nftId);
            //     })
            //     .catch((err) => {
            //       console.log(err.message);
            //     });
            // }
          }
        } else {
          // Handle the case where the user doesn't have Metamask installed
          // Probably show them a message prompting them to install Metamask
        }
      } else {
        console.log('please connect metamask');
      }
    } catch (err) {
      console.log(err.message);
    }
  };

  const checkApprovedOrNot = () => {
    try {
      const nftRef = ref(db, `nft-data/${nftId}/is_approved`);
      onValue(nftRef, (snapshot) => {
        const data = snapshot.val();
        if (data) {
          setClaimBtnVisible(true);
          setApproveVisible(false);
        } else {
          setApproveVisible(true);
        }
      });
    } catch (err) {}
  };
  //spinner
  let spinner = (
    <div className='site-spinner'>
      <div className='spin-loader' aria-hidden='true'></div>
    </div>
  );

  return (
    <>
      <VoneHeader {...props} />
      {loading ? (
        spinner
      ) : (
        <>
          {/* <div className='bradcrumb-wrapper'>
            <div className='container'>
              <div className='row'>
                <div className='col col-12'>
                  <ul className='bradcrumb-listing'>
                    <li className='bradcrumb-item'>
                      <a href='#!' className='bradcrumb-link'>
                        Collation Name
                      </a>
                    </li>
                    <li className='bradcrumb-item'>
                      <a href='#!' className='bradcrumb-link'>
                        Item name
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div> */}

          <section className='auction-asset-details-sec'>
            <div className='container'>
              <div className='row'>
                <div className='col col-6'>
                  <div className='auction-asset-details-item-wrapper'>
                    {nftDataObj.type === 'video/mp4' ||
                    nftDataObj.type === 'video/mov' ? (
                      <video
                        src={nftDataObj.url}
                        type={'video/mp4'}
                        autoPlay
                        muted
                        loop
                      />
                    ) : (
                      <img
                        className='events-img-cont-img'
                        src={nftDataObj.url}
                        alt={''}
                      />
                    )}
                  </div>
                  <div className='auction-asset-detail-about'>
                    <h4>About</h4>
                    <p>{nftDataObj.collection_description}</p>
                  </div>
                </div>
                <div className='col col-6'>
                  <div className='auction-asset-info-wrapper'>
                    <div className='auction-asset-info-title'>
                      <h1
                        title={`${nftDataObj.collection_name}#${nftDataObj.token_id}`}
                      >{`${nftDataObj.collection_name}#${nftDataObj.token_id}`}</h1>
                      <a
                        href={` https://etherscan.io/token/${nftDataObj.contract_address}?a=${nftDataObj.token_id}`}
                        target={'_blank'}
                        rel='noreferrer'
                        className='desc'
                      >{`View on Etherscan >>`}</a>
                    </div>
                    <div className='auction-asset-collection'>
                      <label className='auction-asset-part-title'>
                        Collection
                      </label>
                      <p>{nftDataObj.collection_name}</p>
                    </div>
                    <div className='auction-asset-own-by'>
                      <label className='auction-asset-part-title'>
                        Own By :
                      </label>
                      <a href='#!'>
                        {`${nftDataObj.owner_wallet}` ===
                        `${wallet}`.toLowerCase()
                          ? 'You'
                          : nftDataObj.owner_wallet}
                      </a>
                    </div>
                    {nftDataObj && eventDetail && nftId && (
                      <NftBidTrack
                        nftDataObj={nftDataObj}
                        liveEthPriceInDollar={liveEthPriceInDollar}
                        eventDetail={eventDetail}
                        nftId={nftId}
                      />
                    )}
                    {eventDetail && (
                      <>
                        {auctionStage !== 'AUCTION_ENDED' && (
                          <AuctionTimer
                            eventAuctionStart={eventDetail?.event_auction_start}
                            eventAuctionEnd={eventDetail?.event_auction_end}
                            page='nft'
                          />
                        )}
                        {auctionStage &&
                          auctionStage !== 'AUCTION_ENDED' &&
                          nftDataObj &&
                          nftDataObj.owner_wallet?.toLowerCase() !==
                            wallet?.toLowerCase() && (
                            <PlaceBidButton
                              eventAuctionStart={
                                eventDetail?.event_auction_start
                              }
                              eventAuctionEnd={eventDetail?.event_auction_end}
                              nftDataObj={nftDataObj}
                              nftId={nftId}
                            />
                          )}
                        {nftDataObj &&
                          nftDataObj.owner_wallet?.toLowerCase() ===
                            wallet?.toLowerCase() &&
                          approveVisible &&
                          contractAddress && (
                            <div className='btn-wrapper'>
                              <button onClick={() => approveForAll()}>
                                Approve For Sell NFT
                              </button>
                            </div>
                          )}
                        <div className='btn-wrapper'>
                          <button onClick={() => approveForAll()}>
                            Approve For Sell NFT
                          </button>
                        </div>
                        {claimBtnVisible &&
                          nftDataObj &&
                          winnerData &&
                          winnerData.bidder_wallet?.toLowerCase() ===
                            wallet?.toLowerCase() &&
                          contractAddress && (
                            <div className='btn-wrapper'>
                              <button onClick={() => claimNFTFunc()}>
                                Claim
                              </button>
                            </div>
                          )}
                        <div className='btn-wrapper'>
                          <button onClick={() => claimNFTFunc()}>Claim</button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
              {eventDetail && nftDataObj && (
                <AuctionBidFeed
                  nftDataObj={nftDataObj}
                  nftId={nftId}
                  liveEthPriceInDollar={liveEthPriceInDollar}
                  eventDetail={eventDetail}
                />
              )}
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default NftDetail;
