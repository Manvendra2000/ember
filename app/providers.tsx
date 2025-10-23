"use client";

import { ReactNode } from "react";
import { WagmiConfig, createConfig, sepolia, Chain } from "wagmi";
import { createPublicClient, http } from "viem";
import {
  RainbowKitProvider,
  getDefaultWallets,
  lightTheme,
} from "@rainbow-me/rainbowkit";
import "@rainbow-me/rainbowkit/styles.css";

// Define localhost chain
const localhostChain: Chain = {
  id: 31337,
  name: "Localhost",
  network: "localhost",
  nativeCurrency: {
    decimals: 18,
    name: "Ether",
    symbol: "ETH",
  },
  rpcUrls: {
    default: {
      http: ["http://127.0.0.1:8545"],
    },
    public: {
      http: ["http://127.0.0.1:8545"],
    },
  },
  testnet: true,
};

const isLocalhost = typeof window !== "undefined" && window.location.hostname === "localhost";

// Get RPC URL from environment variables or use default
const sepoliaRpcUrl = process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL || 
                     `https://sepolia.infura.io/v3/${process.env.NEXT_PUBLIC_INFURA_KEY || 'YOUR_INFURA_KEY'}`;

// Configure Sepolia chain with custom RPC URL
const sepoliaChain: Chain = {
  ...sepolia,
  rpcUrls: {
    ...sepolia.rpcUrls,
    default: {
      http: [sepoliaRpcUrl],
    },
    public: {
      http: [sepoliaRpcUrl],
    },
  },
};

const chains = isLocalhost ? [localhostChain] : [sepoliaChain];

const { connectors } = getDefaultWallets({
  appName: "EVVM - Ephemeral Value, Visible Meaning",
  projectId: "evvm-dapp",
  chains,
});

const config = createConfig({
  autoConnect: true,
  connectors,
  publicClient: createPublicClient({
    chain: isLocalhost ? localhostChain : sepoliaChain,
    transport: http(isLocalhost ? "http://127.0.0.1:8545" : sepoliaRpcUrl),
  }),
});

export function Providers({ children }: { children: ReactNode }) {
  return (
    <WagmiConfig config={config}>
      <RainbowKitProvider
        theme={lightTheme({
          accentColor: "#ec4899",
          accentColorForeground: "white",
          borderRadius: "medium",
          fontStack: "system",
          overlayBlur: "small",
        })}
        chains={chains}
      >
        {children}
      </RainbowKitProvider>
    </WagmiConfig>
  );
}