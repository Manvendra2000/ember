# EVVM — Ephemeral Value, Visible Meaning

A Web3 dApp for on-chain appreciation. Every participant receives 1 appreciation token daily. If not sent before the day ends, it burns automatically. When sent, it becomes a soulbound NFT—a permanent, non-transferable proof of appreciation.

## 🎯 Core Concept

- **Daily Mint**: Every user gets 1 appreciation token at UTC midnight
- **Ephemeral**: Unsent tokens burn automatically at midnight
- **Soulbound**: Sent tokens become permanent, non-transferable NFTs
- **Transparent**: All appreciations are visible on-chain

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- MetaMask or compatible wallet
- Sepolia testnet ETH

### Installation

```bash
npm install
```

### Setup Environment

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your configuration:
```env
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_KEY
PRIVATE_KEY=your_private_key
NEXT_PUBLIC_EVVM_CORE_ADDRESS=0x...
NEXT_PUBLIC_SOULBOUND_ADDRESS=0x...
```

### Deploy Smart Contracts

```bash
npm run hardhat:compile
npm run hardhat:deploy
```

### Run Frontend

```bash
npm run dev
```

Visit `http://localhost:3000` and connect your wallet!

## 📋 Features

- ✅ Daily token minting (1 per user per day)
- ✅ Ephemeral token burn at midnight UTC
- ✅ Soulbound NFT conversion
- ✅ Message validation (max 280 characters)
- ✅ Appreciation history tracking
- ✅ Statistics dashboard
- ✅ Beautiful responsive UI
- ✅ Wallet integration (MetaMask, WalletConnect)

## 🧪 Testing

```bash
npm run hardhat:test
```

## 📚 Documentation

- **ARCHITECTURE.md** - Detailed architecture and data flow
- **GETTING_STARTED.md** - Step-by-step setup guide

## 📄 License

MIT License

---

**Built with ❤️ on Ethereum**
