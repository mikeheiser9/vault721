export const ENV = {
    ETH_NETWORK_CODE: parseInt(process.env.NEXT_PUBLIC_ETH_NETWORK_CODE, 10),
    ETH_NETWORK_NAME: process.env.NEXT_PUBLIC_ETH_NETWORK_NAME,
    INFURA_PROJECT_ID: process.env.NEXT_PUBLIC_INFURA_PROJECT_ID,
}

export const URL_LINKS =  {
    BUSINESS: 'https://www.vault721.io/',
    TWITTER: 'https://twitter.com/vault721',
    ETHERSCAN: function () {
        if(ENV.ETH_NETWORK_CODE === 1) {
            return `https://etherscan.io`
        } else if(ENV.ETH_NETWORK_CODE === 4) {
            return `https://rinkeby.etherscan.io`
        } else {
            new Error('Cannot Determine Etherscan Config')
        }
    }()
}
