import { ethers } from 'ethers';
import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import dotenv from 'dotenv';

// Load environment variables from project root .env.local
const envPath = resolve(process.cwd(), '.env.local');
console.log('Loading environment variables from:', envPath);
dotenv.config({ path: envPath });

// Configuration
const CONFIG = {
  RPC_URL: process.env.SEPOLIA_RPC_URL || 'https://sepolia.public.blastapi.io',
  PRIVATE_KEY: process.env.PRIVATE_KEY,
  EVVM_CORE_ADDRESS: process.env.NEXT_PUBLIC_EVVM_CORE_ADDRESS,
  ABI_PATH: resolve(dirname(fileURLToPath(import.meta.url)), '../../abi/EVVMCore.json'),
  GAS_LIMIT: 300000, // 適切なガスリミットを設定
  GAS_PRICE: ethers.parseUnits('1', 'gwei').toString() // 1 Gwei
};

// Validate configuration
function validateConfig() {
  const requiredVars = ['PRIVATE_KEY', 'NEXT_PUBLIC_EVVM_CORE_ADDRESS'];
  const missingVars = requiredVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('❌ Error: Missing required environment variables:');
    missingVars.forEach(varName => console.log(`- ${varName}`));
    console.log('\nPlease check your .env.local file');
    process.exit(1);
  }
}

async function loadABI() {
  try {
    const abiContent = await readFile(CONFIG.ABI_PATH, 'utf-8');
    return JSON.parse(abiContent);
  } catch (error) {
    console.error('❌ Failed to load ABI file:', error.message);
    process.exit(1);
  }
}

async function main() {
  console.log('\n=== EVVM Daily Token Mint ===');
  validateConfig();
  
  try {
    const EVVMCoreABI = await loadABI();
    const { RPC_URL, PRIVATE_KEY, EVVM_CORE_ADDRESS, GAS_LIMIT, GAS_PRICE } = CONFIG;

    // Initialize provider and wallet
    const provider = new ethers.JsonRpcProvider(RPC_URL);
    const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
    const walletAddress = await wallet.getAddress();
    
    console.log(`\n🔗 Network: ${(await provider.getNetwork()).name} (${(await provider.getNetwork()).chainId})`);
    console.log(`👛 Wallet: ${walletAddress}`);
    console.log(`📜 Contract: ${EVVM_CORE_ADDRESS}`);

    // Create contract instance
    const evvmCore = new ethers.Contract(
      EVVM_CORE_ADDRESS,
      EVVMCoreABI,
      wallet
    );

    try {
      // Check current token status
      const dailyBalance = await evvmCore.dailyBalance(walletAddress);
      const lastMintTime = await evvmCore.lastMintTime(walletAddress);
      const burnPeriod = 24 * 60 * 60; // 24 hours in seconds
      const currentTime = Math.floor(Date.now() / 1000);
      const nextClaimTime = Number(lastMintTime) + burnPeriod;
      const canClaim = Number(lastMintTime) === 0 || currentTime >= nextClaimTime;

      if (Number(dailyBalance) > 0) {
        console.log('\nℹ️ You already have a daily token. No need to mint.');
        console.log(`   Current balance: ${ethers.formatEther(dailyBalance)}`);
        return;
      }

      if (!canClaim) {
        const timeRemaining = nextClaimTime - currentTime;
        const hours = Math.floor(timeRemaining / 3600);
        const minutes = Math.floor((timeRemaining % 3600) / 60);
        const seconds = timeRemaining % 60;
        
        console.log('\n⏳ You need to wait before claiming the next token:');
        console.log(`   Time remaining: ${hours}h ${minutes}m ${seconds}s`);
        const nextClaimDate = new Date(nextClaimTime * 1000);
        console.log(`   Next claim time: ${nextClaimDate.toLocaleString()}`);
        return;
      }

      console.log('\n🔄 Sending transaction to mint daily token...');
      
      // Estimate gas
      let gasEstimate;
      try {
        gasEstimate = await evvmCore.claimDailyToken.estimateGas();
        console.log(`   Estimated gas: ${gasEstimate.toString()}`);
      } catch (estimateError) {
        console.error('❌ Failed to estimate gas:', estimateError.message);
        console.log('   Proceeding with default gas limit...');
        gasEstimate = GAS_LIMIT;
      }

      // Send transaction
      const tx = await evvmCore.claimDailyToken({
        gasLimit: gasEstimate,
        gasPrice: GAS_PRICE
      });

      console.log(`\n✅ Transaction sent! Hash: ${tx.hash}`);
      console.log('⏳ Waiting for confirmation...');

      // Wait for the transaction to be mined
      const receipt = await tx.wait();
      console.log('\n🎉 Transaction confirmed!');
      console.log(`   Block number: ${receipt.blockNumber}`);
      console.log(`   Gas used: ${receipt.gasUsed.toString()}`);
      
      // Check the new balance
      const newBalance = await evvmCore.dailyBalance(walletAddress);
      console.log(`\n💰 New daily token balance: ${ethers.formatEther(newBalance)}`);
      
    } catch (error) {
      console.error('\n❌ An error occurred while minting token:');
      console.error(error.message);
      
      if (error.code === 'CALL_EXCEPTION') {
        console.error('Please check if the contract is deployed and the ABI is correct.');
      } else if (error.code === 'INSUFFICIENT_FUNDS') {
        console.error('Insufficient funds for gas. Please add ETH to your wallet.');
      } else if (error.code === 'UNPREDICTABLE_GAS_LIMIT') {
        console.error('Transaction would fail. You may have already claimed your daily token or there might be another issue.');
        console.error('Error details:', error.reason || error);
      }
    }

  } catch (error) {
    console.error('\n❌ An error occurred:');
    console.error(error.message || error);
    process.exit(1);
  }
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });