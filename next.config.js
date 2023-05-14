/** @type {import('next').NextConfig} */
const nextConfig = {
  output:'standalone',
  env: {
    baseUrl:'https://dashboard.gotimate.com',
    baseApiUrl:'https://dashboard.gotimate.com/api',
    walletUrl:'https://dashboard.gotimate.com/api/financials/wallets/balance'
  }
}

module.exports = nextConfig
