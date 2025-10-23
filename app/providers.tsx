// "use client";

// import { ReactNode } from "react";
// import { WagmiConfig, createConfig, sepolia, localhost } from "wagmi";
// import { createPublicClient, http } from "viem";
// import {
//   RainbowKitProvider,
//   getDefaultWallets,
//   lightTheme,
// } from "@rainbow-me/rainbowkit";
// import "@rainbow-me/rainbowkit/styles.css";

// const isLocalhost = typeof window !== "undefined" && window.location.hostname === "localhost";

// const chains = isLocalhost ? [localhost, sepolia] : [sepolia];

// const { connectors } = getDefaultWallets({
//   appName: "EVVM - Ephemeral Value, Visible Meaning",
//   projectId: "evvm-dapp",
//   chains,
// });

// const config = createConfig({
//   autoConnect: true,
//   connectors,
//   publicClient: createPublicClient({
//     chain: isLocalhost ? localhost : sepolia,
//     transport: http(
//       isLocalhost
//         ? "http://127.0.0.1:8545"
//         : "https://sepolia.infura.io/v3/YOUR_INFURA_KEY"
//     ),
//   }),
// });

// export function Providers({ children }: { children: ReactNode }) {
//   return (
//     <WagmiConfig config={config}>
//       <RainbowKitProvider
//         theme={lightTheme({
//           accentColor: "#ec4899",
//           accentColorForeground: "white",
//           borderRadius: "medium",
//           fontStack: "system",
//           overlayBlur: "small",
//         })}
//         chains={chains}
//       >
//         {children}
//       </RainbowKitProvider>
//     </WagmiConfig>
//   );
// }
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
const chains = isLocalhost ? [localhostChain, sepolia] : [sepolia];

const sepoliaRpcUrl = process.env.NEXT_PUBLIC_SEPOLIA_RPC_URL || 
                     `https://sepolia.infura.io/v3/${process.env.YOUR_INFURA_KEY || 'YOUR_INFURA_KEY'}`;



const { connectors } = getDefaultWallets({
  appName: "EVVM - Ephemeral Value, Visible Meaning",
  projectId: "evvm-dapp",
  chains,
});

const config = createConfig({
  autoConnect: true,
  connectors,
  publicClient: createPublicClient({
    chain: isLocalhost ? localhostChain : sepolia,
    transport: http(
      isLocalhost
        ? "http://127.0.0.1:8545"
        : sepoliaRpcUrl
    ),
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