let vault721Abi = [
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
    anonymous: false,
    inputs: [
      {
        indexed: false,
        internalType: 'uint256',
        name: 'claimPointer',
        type: 'uint256',
      },
    ],
    name: 'claimPointerEvent',
    type: 'event',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: 'claimId',
        type: 'uint256',
      },
    ],
    name: 'NFTSaleByAdmin',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [],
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
        name: '_nftContracts',
        type: 'address[]',
      },
      {
        internalType: 'address',
        name: '_owner',
        type: 'address',
      },
      {
        internalType: 'uint256[][]',
        name: '_tokenIds',
        type: 'uint256[][]',
      },
      {
        internalType: 'string[]',
        name: '_nftTypes',
        type: 'string[]',
      },
      {
        internalType: 'uint256[][]',
        name: '_quantity',
        type: 'uint256[][]',
      },
      {
        internalType: 'bytes',
        name: '_data',
        type: 'bytes',
      },
      {
        internalType: 'uint256',
        name: '_claimPointer',
        type: 'uint256',
      },
    ],
    name: 'claimNFTs',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: '_claimId',
        type: 'uint256',
      },
    ],
    name: 'getVaultDataByClaimId',
    outputs: [
      {
        components: [
          {
            internalType: 'address payable',
            name: 'buyer',
            type: 'address',
          },
          {
            internalType: 'address[]',
            name: 'nftContracts',
            type: 'address[]',
          },
          {
            internalType: 'address',
            name: 'owner',
            type: 'address',
          },
          {
            internalType: 'uint256[][]',
            name: 'tokenIds',
            type: 'uint256[][]',
          },
          {
            internalType: 'string[]',
            name: 'nftTypes',
            type: 'string[]',
          },
          {
            internalType: 'uint256',
            name: 'totalPrice',
            type: 'uint256',
          },
          {
            internalType: 'uint256[][]',
            name: 'quantity',
            type: 'uint256[][]',
          },
          {
            internalType: 'bytes',
            name: 'data',
            type: 'bytes',
          },
          {
            internalType: 'bool',
            name: 'fulfilled',
            type: 'bool',
          },
        ],
        internalType: 'struct NewVault721.vault721Struct',
        name: '',
        type: 'tuple',
      },
    ],
    stateMutability: 'view',
    type: 'function',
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
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: '_claimId',
        type: 'uint256',
      },
    ],
    name: 'rejectSale',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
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
        internalType: 'uint256',
        name: '_commision',
        type: 'uint256',
      },
    ],
    name: 'setCommisionPercentage',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'uint256',
        name: '_bidderPrice',
        type: 'uint256',
      },
      {
        internalType: 'address',
        name: '_buyer',
        type: 'address',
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
        internalType: 'uint256',
        name: '',
        type: 'uint256',
      },
    ],
    name: 'vault721Data',
    outputs: [
      {
        internalType: 'address payable',
        name: 'buyer',
        type: 'address',
      },
      {
        internalType: 'address',
        name: 'owner',
        type: 'address',
      },
      {
        internalType: 'uint256',
        name: 'totalPrice',
        type: 'uint256',
      },
      {
        internalType: 'bytes',
        name: 'data',
        type: 'bytes',
      },
      {
        internalType: 'bool',
        name: 'fulfilled',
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
        name: '_amount',
        type: 'uint256',
      },
      {
        internalType: 'address payable',
        name: '_reciever',
        type: 'address',
      },
    ],
    name: 'widthdraw',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
];

export { vault721Abi };
