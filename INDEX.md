# EVVM Project Index

## 📚 Documentation (Start Here!)

1. **[README.md](README.md)** - Project overview and features
2. **[QUICK_START.md](QUICK_START.md)** - 8-step quick start guide ⚡
3. **[SETUP.md](SETUP.md)** - Detailed setup and troubleshooting
4. **[ARCHITECTURE.md](ARCHITECTURE.md)** - Technical architecture and data flow

## 🏗️ Smart Contracts

### Main Contracts
- **[contracts/EVVMCore.sol](contracts/EVVMCore.sol)** - Main orchestrator
  - Daily token minting
  - Appreciation sending logic
  - Token burning mechanism
  - History tracking

- **[contracts/SoulboundAppreciation.sol](contracts/SoulboundAppreciation.sol)** - ERC721 NFT
  - Soulbound NFT minting
  - Non-transferable enforcement
  - Non-burnable enforcement
  - Metadata storage

### Deployment & Testing
- **[scripts/deploy.js](scripts/deploy.js)** - Deployment script
- **[test/EVVM.test.js](test/EVVM.test.js)** - Smart contract tests
- **[hardhat.config.js](hardhat.config.js)** - Hardhat configuration

## 🎨 Frontend

### Pages & Layout
- **[app/page.tsx](app/page.tsx)** - Main page (landing + dashboard)
- **[app/layout.tsx](app/layout.tsx)** - Root layout
- **[app/providers.tsx](app/providers.tsx)** - Wagmi + RainbowKit setup
- **[app/globals.css](app/globals.css)** - Global styles

### Components
- **[components/LandingPage.tsx](components/LandingPage.tsx)** - Landing page
  - Hero section
  - Feature cards
  - How-it-works
  - Why it matters

- **[components/Dashboard.tsx](components/Dashboard.tsx)** - Main dashboard
  - Tab navigation
  - Component integration

- **[components/TokenStatus.tsx](components/TokenStatus.tsx)** - Token status card
  - Real-time balance
  - Countdown timer
  - Claim button

- **[components/SendAppreciation.tsx](components/SendAppreciation.tsx)** - Send form
  - Recipient input
  - Message textarea
  - Validation
  - Success/error messages

- **[components/AppreciationHistory.tsx](components/AppreciationHistory.tsx)** - History view
  - Received appreciations
  - Sent appreciations
  - Timestamps

- **[components/AppreciationGraph.tsx](components/AppreciationGraph.tsx)** - Statistics
  - Appreciation stats
  - Network info
  - Blockscout links

### Configuration
- **[next.config.js](next.config.js)** - Next.js configuration
- **[tailwind.config.js](tailwind.config.js)** - TailwindCSS configuration
- **[postcss.config.js](postcss.config.js)** - PostCSS configuration
- **[tsconfig.json](tsconfig.json)** - TypeScript configuration

## 📋 Configuration Files

- **[package.json](package.json)** - Dependencies and scripts
- **[.env.example](.env.example)** - Environment variables template
- **[.gitignore](.gitignore)** - Git ignore rules
- **[deployment.json](deployment.json)** - Deployed contract addresses (created after deploy)

## 🔌 ABIs

- **[abi/EVVMCore.json](abi/EVVMCore.json)** - EVVMCore contract ABI
- **[abi/SoulboundAppreciation.json](abi/SoulboundAppreciation.json)** - SoulboundAppreciation ABI

## 🚀 Quick Commands

```bash
# Setup
npm install                    # Install dependencies
cp .env.example .env.local     # Setup environment

# Development
npm run dev                    # Start frontend dev server
npm run hardhat:node           # Start local blockchain

# Deployment
npm run hardhat:compile        # Compile contracts
npm run hardhat:deploy         # Deploy to Sepolia
npm run hardhat:deploy:local   # Deploy locally

# Testing
npm run hardhat:test           # Run contract tests

# Production
npm run build                  # Build frontend
npm run start                  # Start production server
```

## 📊 Project Statistics

- **Smart Contracts**: 2 (EVVMCore, SoulboundAppreciation)
- **Frontend Components**: 6
- **Test Cases**: 8+
- **Lines of Code**: 2000+
- **Documentation Pages**: 4

## 🎯 Key Features

✅ Daily token minting (1 per user per day)
✅ Ephemeral token burn at midnight UTC
✅ Soulbound NFT conversion
✅ Message validation (max 280 characters)
✅ Appreciation history tracking
✅ Statistics dashboard
✅ Beautiful responsive UI
✅ Wallet integration (MetaMask, WalletConnect)
✅ Blockscout integration
✅ Comprehensive test suite

## 🔐 Security Features

- Soulbound NFTs (non-transferable, non-burnable)
- Reentrancy guard protection
- Access control (minter-based)
- Input validation
- Time-based logic (UTC midnight)

## 📞 Getting Help

1. **Quick Start**: Read [QUICK_START.md](QUICK_START.md)
2. **Setup Issues**: Check [SETUP.md](SETUP.md) troubleshooting
3. **Architecture**: See [ARCHITECTURE.md](ARCHITECTURE.md)
4. **Code**: Check inline comments in source files

## 🗂️ Directory Structure

```
ember/
├── contracts/          # Solidity smart contracts
├── scripts/            # Deployment scripts
├── test/               # Smart contract tests
├── app/                # Next.js app directory
├── components/         # React components
├── abi/                # Contract ABIs
├── Documentation files (README, SETUP, etc.)
└── Configuration files (package.json, tsconfig, etc.)
```

## ✅ Deployment Checklist

- [ ] Read QUICK_START.md
- [ ] Install dependencies: `npm install`
- [ ] Configure .env.local
- [ ] Compile contracts: `npm run hardhat:compile`
- [ ] Deploy contracts: `npm run hardhat:deploy`
- [ ] Update .env.local with contract addresses
- [ ] Run frontend: `npm run dev`
- [ ] Connect wallet
- [ ] Test the dApp

## 🎉 You're Ready!

Everything is set up and ready to go. Start with [QUICK_START.md](QUICK_START.md) for a step-by-step guide.

**Built with ❤️ on Ethereum**

---

**Last Updated**: Oct 23, 2025
**Project**: EVVM - Ephemeral Value, Visible Meaning
**Location**: `/Users/manvendrasingh/Desktop/ember/`
