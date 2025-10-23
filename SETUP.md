# EVVM Complete Setup Guide

## 📦 Project Structure

Your EVVM dApp is now fully implemented in `/Users/manvendrasingh/Desktop/ember/`

```
ember/
├── Smart Contracts (Solidity)
│   ├── contracts/EVVMCore.sol
│   ├── contracts/SoulboundAppreciation.sol
│   ├── scripts/deploy.js
│   ├── test/EVVM.test.js
│   └── hardhat.config.js
│
├── Frontend (Next.js + TypeScript)
│   ├── app/layout.tsx
│   ├── app/page.tsx
│   ├── app/globals.css
│   ├── app/providers.tsx
│   ├── components/LandingPage.tsx
│   ├── components/Dashboard.tsx
│   ├── components/TokenStatus.tsx
│   ├── components/SendAppreciation.tsx
│   ├── components/AppreciationHistory.tsx
│   ├── components/AppreciationGraph.tsx
│   ├── abi/EVVMCore.json
│   ├── abi/SoulboundAppreciation.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── tsconfig.json
│
├── Configuration
│   ├── package.json
│   ├── .env.example
│   ├── .gitignore
│   ├── postcss.config.js
│   └── deployment.json (created after deploy)
│
└── Documentation
    ├── README.md
    ├── QUICK_START.md
    ├── ARCHITECTURE.md
    └── SETUP.md (this file)
```

## 🚀 Step-by-Step Setup

### Step 1: Install Dependencies

```bash
cd /Users/manvendrasingh/Desktop/ember
npm install
```

**What gets installed:**
- Hardhat & plugins for smart contracts
- Next.js & React for frontend
- Wagmi & RainbowKit for wallet integration
- TailwindCSS for styling
- OpenZeppelin contracts for ERC721

### Step 2: Get API Keys

You'll need:

1. **Infura API Key** (for Sepolia RPC)
   - Go to https://infura.io
   - Sign up and create a project
   - Copy your Sepolia RPC URL

2. **Etherscan API Key** (for contract verification)
   - Go to https://etherscan.io/apis
   - Sign up and create an API key
   - Copy your API key

3. **Private Key** (for contract deployment)
   - Export from MetaMask
   - ⚠️ NEVER commit this to version control!

### Step 3: Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:

```env
# Your Infura Sepolia RPC URL
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_PROJECT_ID

# Your wallet private key (KEEP SECRET!)
PRIVATE_KEY=0x...

# Your Etherscan API key
ETHERSCAN_API_KEY=YOUR_ETHERSCAN_KEY

# These will be filled after deployment
NEXT_PUBLIC_EVVM_CORE_ADDRESS=0x...
NEXT_PUBLIC_SOULBOUND_ADDRESS=0x...
NEXT_PUBLIC_NETWORK_ID=11155111
```

### Step 4: Compile Smart Contracts

```bash
npm run hardhat:compile
```

**Output:**
- Compiles Solidity contracts
- Generates ABIs in `artifacts/`
- Validates contract syntax

### Step 5: Deploy Smart Contracts

**Option A: Deploy to Sepolia Testnet**

```bash
npm run hardhat:deploy
```

**What happens:**
1. Deploys SoulboundAppreciation contract
2. Deploys EVVMCore contract
3. Sets EVVMCore as minter in SoulboundAppreciation
4. Saves addresses to `deployment.json`

**Output example:**
```
Deploying EVVM contracts...
SoulboundAppreciation deployed to: 0x1234...
EVVMCore deployed to: 0x5678...
EVVMCore set as minter
Deployment addresses saved to deployment.json
```

**Option B: Deploy Locally (for testing)**

Terminal 1:
```bash
npm run hardhat:node
```

Terminal 2:
```bash
npm run hardhat:deploy:local
```

### Step 6: Update Contract Addresses

After deployment, update `.env.local`:

```bash
# Copy from deployment.json
NEXT_PUBLIC_EVVM_CORE_ADDRESS=0x... (evvmCore address)
NEXT_PUBLIC_SOULBOUND_ADDRESS=0x... (soulboundAppreciation address)
```

### Step 7: Run Frontend

```bash
npm run dev
```

**Output:**
```
> next dev

  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.5s
```

Visit `http://localhost:3000` in your browser!

### Step 8: Connect Your Wallet

1. Click "Connect Wallet" button
2. Select MetaMask
3. Switch to Sepolia network in MetaMask
4. Approve connection
5. You're ready to use EVVM!

## 🧪 Testing

### Run Smart Contract Tests

```bash
npm run hardhat:test
```

**Tests cover:**
- Daily token minting
- Appreciation sending
- Soulbound NFT properties
- Token burning mechanics
- Input validation
- Error handling

### Manual Testing Checklist

- [ ] Connect wallet successfully
- [ ] Claim daily token
- [ ] See token status with countdown
- [ ] Send appreciation to another address
- [ ] View received appreciations
- [ ] View sent appreciations
- [ ] Check appreciation statistics
- [ ] Test message validation (max 280 chars)
- [ ] Test invalid address handling

## 📊 Available Commands

```bash
# Frontend
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run linter

# Smart Contracts
npm run hardhat:compile  # Compile contracts
npm run hardhat:deploy   # Deploy to Sepolia
npm run hardhat:deploy:local  # Deploy locally
npm run hardhat:node     # Start local Hardhat node
npm run hardhat:test     # Run tests
```

## 🔗 Useful Resources

### Testnet Faucets
- **Sepolia ETH**: https://sepolia-faucet.pk910.de/
- **Alternative**: https://www.infura.io/faucet/sepolia

### Block Explorers
- **Etherscan Sepolia**: https://sepolia.etherscan.io/
- **Blockscout Sepolia**: https://sepolia.blockscout.com/

### Tools
- **MetaMask**: https://metamask.io/
- **Infura**: https://infura.io/
- **Etherscan**: https://etherscan.io/

## ⚠️ Troubleshooting

### "Module not found" errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

### "Contract address not configured"
- Make sure `.env.local` has `NEXT_PUBLIC_EVVM_CORE_ADDRESS`
- Check that address is correct from `deployment.json`

### "Token already claimed today"
- This is expected! You can only claim once per 24 hours
- Wait until next UTC midnight to claim again

### "Invalid recipient"
- Make sure address starts with `0x` and is 42 characters long
- Example: `0x1234567890123456789012345678901234567890`

### "No token available"
- You haven't claimed your daily token yet
- Click "Claim Token" button first

### MetaMask not connecting
- Make sure MetaMask is installed
- Make sure MetaMask is unlocked
- Switch to Sepolia network in MetaMask
- Try refreshing the page

### Contract deployment fails
- Check that you have enough Sepolia ETH
- Verify `PRIVATE_KEY` is correct in `.env.local`
- Check that `SEPOLIA_RPC_URL` is valid

## 🚀 Deployment to Production

### Deploy Smart Contracts to Mainnet

```bash
# Update hardhat.config.js to add mainnet network
# Then deploy:
npx hardhat run scripts/deploy.js --network mainnet
```

### Verify Contracts on Etherscan

```bash
npx hardhat verify --network sepolia <CONTRACT_ADDRESS> <CONSTRUCTOR_ARGS>
```

### Deploy Frontend to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to Vercel for automatic deployments.

## 📝 Next Steps

1. **Test the dApp**
   - Claim tokens
   - Send appreciations
   - View history

2. **Customize**
   - Change colors in `tailwind.config.js`
   - Modify UI in `components/`
   - Add new features

3. **Deploy**
   - Deploy contracts to mainnet
   - Deploy frontend to Vercel
   - Share with the world!

4. **Enhance**
   - Add IPFS for message storage
   - Create leaderboard
   - Add notifications
   - Build mobile app

## 📞 Support

- **Documentation**: See README.md, ARCHITECTURE.md, QUICK_START.md
- **Smart Contracts**: See contracts/ directory
- **Frontend**: See app/ and components/ directories
- **Tests**: See test/ directory

## ✅ Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] Environment configured (`.env.local`)
- [ ] Contracts compiled (`npm run hardhat:compile`)
- [ ] Contracts deployed (`npm run hardhat:deploy`)
- [ ] Contract addresses updated in `.env.local`
- [ ] Frontend running (`npm run dev`)
- [ ] Wallet connected
- [ ] Token claimed
- [ ] Appreciation sent
- [ ] History viewed

---

**🎉 You're all set! Start spreading appreciation on-chain! ❤️**
