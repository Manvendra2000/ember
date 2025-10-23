import { ethers } from 'ethers';
import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import dotenv from 'dotenv';

// Load environment variables from project root .env.local
const envPath = resolve(process.cwd(), '.env.local');
console.log('Loading environment variables from:', envPath);
dotenv.config({ path: envPath });

// Debug: Log environment variables
console.log('Environment variables:', {
  PRIVATE_KEY: process.env.PRIVATE_KEY ? '*** (set)' : 'Not set',
  NEXT_PUBLIC_EVVM_CORE_ADDRESS: process.env.NEXT_PUBLIC_EVVM_CORE_ADDRESS || 'Not set',
  SEPOLIA_RPC_URL: process.env.SEPOLIA_RPC_URL ? '*** (set)' : 'Not set'
});

// Configuration
const CONFIG = {
  RPC_URL: process.env.SEPOLIA_RPC_URL || 'https://sepolia.public.blastapi.io',
  PRIVATE_KEY: process.env.PRIVATE_KEY,
  EVVM_CORE_ADDRESS: process.env.NEXT_PUBLIC_EVVM_CORE_ADDRESS,
  ABI_PATH: resolve(dirname(fileURLToPath(import.meta.url)), '../../abi/EVVMCore.json')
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
  console.log('\n=== EVVM Token Status Check ===');
  validateConfig();
  
  try {
    const EVVMCoreABI = await loadABI();
    const { RPC_URL, PRIVATE_KEY, EVVM_CORE_ADDRESS } = CONFIG;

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
      // Get token balance and mint status
      const dailyBalance = await evvmCore.dailyBalance(walletAddress);
      const hasToken = Number(dailyBalance) > 0;
      const lastMintTime = await evvmCore.lastMintTime(walletAddress);
      const burnPeriod = 24 * 60 * 60; // 24 hours in seconds
      const currentTime = Math.floor(Date.now() / 1000);
      
      // Check if it's the first claim
      const isFirstClaim = Number(lastMintTime) === 0;
      const nextClaimTime = Number(lastMintTime) + burnPeriod;
      const canClaim = isFirstClaim || currentTime >= nextClaimTime;
      
      if (hasToken) {
        console.log('\n✅ Daily token is available');
        console.log(`   Remaining tokens: ${ethers.formatEther(dailyBalance)}`);
      } else if (isFirstClaim) {
        console.log('\n🌟 Welcome! You can claim your first daily token!');
      } else if (canClaim) {
        console.log('\n✅ New token is available to claim!');
      } else {
        // When token is used and waiting for next claim
        const timeRemaining = nextClaimTime - currentTime;
        const hours = Math.floor(timeRemaining / 3600);
        const minutes = Math.floor((timeRemaining % 3600) / 60);
        const seconds = timeRemaining % 60;
        
        console.log('\n❌ Daily token has been used');
        console.log(`⏳ Next claim available in: ${hours}h ${minutes}m ${seconds}s`);
        const nextClaimDate = new Date(nextClaimTime * 1000);
        console.log(`   Next claim time: ${nextClaimDate.toLocaleString()}`);
      }

      // Check total sent tokens
      const totalSent = await evvmCore.totalSent(walletAddress);
      console.log(`\n📤 Total tokens sent: ${totalSent}`);
      
    } catch (error) {
      console.error('\n⚠️ An error occurred while checking token status:');
      console.error(error.message);
      
      // More specific error handling if needed
      if (error.code === 'CALL_EXCEPTION') {
        console.error('Please check if the contract is deployed and the ABI is correct.');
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