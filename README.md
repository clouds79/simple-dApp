# Stellar Testnet Wallet

A simple wallet app built with React and Vite that connects to the Stellar testnet using the Freighter browser extension.

## What it does

- Connect and disconnect your Freighter wallet
- View your XLM balance on Stellar testnet
- Send XLM to another address
- View your last 10 transactions

## Requirements

- [Node.js](https://nodejs.org) installed
- [Freighter wallet extension](https://freighter.app) installed in your browser
- Your Freighter wallet set to **Testnet**

## Setup

1. Clone the repository

   git clone https://github.com/YOUR_USERNAME/stellar-wallet-app.git
   cd stellar-wallet-app

2. Install dependencies

   npm install

3. Start the app

   npm run dev

4. Open your browser and go to http://localhost:5173

## How to get testnet XLM

After connecting your Freighter wallet, copy your public address and paste it here:
https://friendbot.stellar.org/?addr=YOUR_ADDRESS

This gives you free testnet XLM to test with.

## Built with

- React + Vite
- Stellar SDK
- Freighter Wallet API
