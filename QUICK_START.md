# EVVM Quick Start Guide

## 1️⃣ Install Dependencies

```bash
npm install
```

This installs all packages for Hardhat and Next.js.

## 2️⃣ Configure Environment

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
SEPOLIA_RPC_URL=https://sepolia.infura.io/v3/YOUR_INFURA_KEY
PRIVATE_KEY=0x...
ETHERSCAN_API_KEY=your_key
```

Get keys from:
- **Infura**: https://infura.io
- **Etherscan**: https://etherscan.io/apis

## 3️⃣ Compile Contracts

```bash
npm run hardhat:compile
```

## 4️⃣ Deploy Contracts

**To Sepolia:**
```bash
npm run hardhat:deploy
```

**Locally (for testing):**
```bash
# Terminal 1
npm run hardhat:node

# Terminal 2
npm run hardhat:deploy:local
```

## 5️⃣ Update Contract Addresses

After deployment, copy addresses from `deployment.json` to `.env.local`:

```env
NEXT_PUBLIC_EVVM_CORE_ADDRESS=0x...
NEXT_PUBLIC_SOULBOUND_ADDRESS=0x...
```

## 6️⃣ Run Frontend

```bash
npm run dev
```

Visit `http://localhost:3000`

## 7️⃣ Connect Wallet

- Click "Connect Wallet"
- Select MetaMask
- Switch to Sepolia network
- Approve connection

## 8️⃣ Test the dApp

1. **Claim Token**: Click "Claim Token" button
2. **Send Appreciation**: Enter recipient address and message
3. **View History**: Check "Received" and "Sent" tabs
4. **View Stats**: Check "Appreciation Graph" tab

## 🧪 Run Tests

```bash
npm run hardhat:test
```

## 📝 Available Scripts

- `npm run dev` - Start Next.js dev server
- `npm run build` - Build Next.js app
- `npm run start` - Start Next.js production server
- `npm run hardhat:compile` - Compile contracts
- `npm run hardhat:deploy` - Deploy to Sepolia
- `npm run hardhat:deploy:local` - Deploy locally
- `npm run hardhat:node` - Start local Hardhat node
- `npm run hardhat:test` - Run contract tests

## 🔗 Useful Links

- **Sepolia Faucet**: https://sepolia-faucet.pk910.de/
- **Etherscan Sepolia**: https://sepolia.etherscan.io/
- **MetaMask**: https://metamask.io/

## ⚠️ Troubleshooting

**"Token already claimed today"**
- Expected! You can only claim once per 24 hours.

**"No token available"**
- Claim your daily token first.

**"Invalid recipient"**
- Make sure address is valid Ethereum address (0x... 42 chars).

**Contract not found**
- Check that addresses in `.env.local` are correct.
- Verify you're on Sepolia network.

---

**Ready to spread appreciation? Let's go! ❤️**
