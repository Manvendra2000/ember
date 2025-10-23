# EVVM Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    EVVM dApp Architecture                    │
└─────────────────────────────────────────────────────────────┘

Frontend (Next.js)
├── Landing Page (Hero, Features, How-it-works)
├── Dashboard (Tab-based interface)
│   ├── Token Status (Real-time countdown)
│   ├── Send Appreciation (Form)
│   ├── Appreciation History (Received/Sent)
│   └── Appreciation Graph (Stats)
└── Wallet Integration (Wagmi + RainbowKit)

Smart Contracts (Solidity)
├── SoulboundAppreciation.sol (ERC721)
│   ├── Mints soulbound NFTs
│   ├── Non-transferable
│   └── Non-burnable
└── EVVMCore.sol (Orchestrator)
    ├── Daily token minting
    ├── Appreciation sending
    ├── Token burning
    └── History tracking
```

## Smart Contract Architecture

### SoulboundAppreciation.sol (ERC721)

**Purpose**: Mints and manages soulbound appreciation NFTs

**Key Features**:
- Non-transferable (reverts on transfer attempts)
- Non-burnable (reverts on burn attempts)
- Stores sender, message, and timestamp metadata
- Minter-based access control

**State**:
```solidity
mapping(uint256 => AppreciationMetadata) appreciationMetadata
mapping(address => bool) minters
```

**Key Functions**:
- `mintAppreciation(recipient, sender, message)` → tokenId
- `getAppreciationMetadata(tokenId)` → metadata
- `setMinter(address, bool)` → void

### EVVMCore.sol (Main Orchestrator)

**Purpose**: Manages daily minting, appreciation sending, and burn mechanics

**Key Features**:
- Daily token minting (1 per user per 24h)
- Appreciation sending with validation
- Automatic token burn for expired tokens
- Comprehensive event logging
- Reentrancy protection

**State**:
```solidity
mapping(address => uint256) lastMintTime
mapping(address => uint256) dailyBalance
mapping(address => uint256) totalBurned
mapping(address => uint256) totalSent
mapping(address => AppreciationRecord[]) receivedAppreciations
mapping(address => AppreciationRecord[]) sentAppreciations
```

**Key Functions**:
- `claimDailyToken()` → void
- `sendAppreciation(recipient, message)` → void
- `burnExpiredToken(user)` → void (owner only)
- `getReceivedAppreciations(user)` → AppreciationRecord[]
- `getSentAppreciations(user)` → AppreciationRecord[]
- `hasClaimedToday(user)` → bool
- `getTimeUntilBurn(user)` → uint256

## Frontend Architecture

### Components

**LandingPage.tsx**
- Hero section with gradient text
- Feature cards (Daily Token, Send & Soulbind, Ephemeral, Visible Meaning)
- How-it-works steps
- Why it matters section

**Dashboard.tsx**
- Tab-based navigation (Send, Received, Sent, Graph)
- Integrates all dashboard components
- Smooth tab transitions

**TokenStatus.tsx**
- Real-time token balance display
- Countdown timer to burn
- Claim token button
- Status messages

**SendAppreciation.tsx**
- Recipient address input
- Message textarea (max 280 chars)
- Form validation
- Success/error messages
- Info about what happens next

**AppreciationHistory.tsx**
- Lists received or sent appreciations
- Shows sender/recipient, message, timestamp
- Avatar with initials
- Empty state handling

**AppreciationGraph.tsx**
- Statistics cards (received, sent, burned)
- Appreciation network info
- Blockscout integration links

### Styling

- **TailwindCSS** for utility-first styling
- **Glassmorphism** design with backdrop blur
- **Gradient backgrounds** (purple → pink → orange)
- **Custom animations** (fadeIn, pulse-glow)
- **Responsive layout** (mobile-first)

### Wallet Integration

- **Wagmi** for contract interaction
- **RainbowKit** for wallet UI
- **MetaMask + WalletConnect** support
- **Automatic state watching** with useContractRead

## Data Flow

### 1. Daily Token Minting

```
User → claimDailyToken()
  ↓
Check: block.timestamp >= lastMintTime[user] + 1 day
  ↓
Set: lastMintTime[user] = block.timestamp
Set: dailyBalance[user] = 1
  ↓
Emit: DailyTokenMinted(user, timestamp)
```

### 2. Sending Appreciation

```
User → sendAppreciation(recipient, message)
  ↓
Validate:
  - recipient != address(0)
  - recipient != sender
  - dailyBalance[sender] > 0
  - message.length > 0 && <= 280
  - block.timestamp < lastMintTime[sender] + 1 day
  ↓
Burn ephemeral token:
  - dailyBalance[sender] = 0
  ↓
Mint soulbound NFT:
  - soulboundNFT.mintAppreciation(recipient, sender, message)
  ↓
Store appreciation record:
  - receivedAppreciations[recipient].push(record)
  - sentAppreciations[sender].push(record)
  - totalSent[sender]++
  ↓
Emit events:
  - AppreciationSent(sender, recipient, tokenId, message, timestamp)
  - SoulboundNFTMinted(recipient, tokenId, sender)
```

### 3. Token Burning

```
System → burnExpiredToken(user)
  ↓
Check: block.timestamp >= lastMintTime[user] + 1 day
Check: dailyBalance[user] > 0
  ↓
Burn token:
  - dailyBalance[user] = 0
  - totalBurned[user]++
  ↓
Emit: TokenBurned(user, amount, timestamp)
```

### 4. Viewing History

```
User → getReceivedAppreciations(user)
  ↓
Return: receivedAppreciations[user]
  ↓
Frontend displays:
  - Sender address (shortened)
  - Message
  - Timestamp (relative time)
  - Avatar with initials
```

## Events (for Blockscout Indexing)

```solidity
event DailyTokenMinted(address indexed user, uint256 timestamp);
event AppreciationSent(
  address indexed sender,
  address indexed recipient,
  uint256 indexed tokenId,
  string message,
  uint256 timestamp
);
event TokenBurned(address indexed user, uint256 amount, uint256 timestamp);
event SoulboundNFTMinted(
  address indexed recipient,
  uint256 indexed tokenId,
  address indexed sender
);
```

## File Structure

```
evvm-dapp/
├── contracts/
│   ├── EVVMCore.sol
│   └── SoulboundAppreciation.sol
├── scripts/
│   └── deploy.js
├── test/
│   └── EVVM.test.js
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── providers.tsx
├── components/
│   ├── LandingPage.tsx
│   ├── Dashboard.tsx
│   ├── TokenStatus.tsx
│   ├── SendAppreciation.tsx
│   ├── AppreciationHistory.tsx
│   └── AppreciationGraph.tsx
├── abi/
│   ├── EVVMCore.json
│   └── SoulboundAppreciation.json
├── hardhat.config.js
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
├── package.json
├── .env.example
└── README.md
```

## Deployment Flow

```
1. Compile Contracts
   npm run hardhat:compile
   ↓
2. Deploy SoulboundAppreciation
   → Returns: soulbound.address
   ↓
3. Deploy EVVMCore
   → Args: soulbound.address
   → Returns: evvmCore.address
   ↓
4. Set EVVMCore as Minter
   → soulbound.setMinter(evvmCore.address, true)
   ↓
5. Save Deployment Addresses
   → deployment.json
   ↓
6. Update .env.local
   → NEXT_PUBLIC_EVVM_CORE_ADDRESS
   → NEXT_PUBLIC_SOULBOUND_ADDRESS
   ↓
7. Run Frontend
   npm run dev
```

## Security Considerations

- **Soulbound NFTs**: Non-transferable and non-burnable
- **Reentrancy Guard**: Protects against reentrancy attacks
- **Access Control**: Only authorized addresses can mint
- **Input Validation**: Message length, address validation
- **Time-based Logic**: UTC midnight for consistent burn timing
- **Owner-only Functions**: burnExpiredToken requires owner

## Performance Optimizations

- **Contract State Watching**: Real-time updates via useContractRead
- **Lazy Loading**: Components load on demand
- **CSS-in-JS**: TailwindCSS for optimized styling
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Next.js automatic code splitting

## Future Enhancements

- IPFS integration for message storage
- Leaderboard of top appreciated users
- Email/push notifications
- Badges for milestones
- Multi-chain deployment
- Mobile app (React Native)
- Appreciation campaigns
- Reputation system
- Social features (follow, feed)

---

**Built with ❤️ on Ethereum**
