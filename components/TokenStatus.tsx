"use client";

import { useState, useEffect } from "react";
import { useContractRead, useContractWrite, useNetwork } from "wagmi";
import { Heart, Clock, AlertCircle } from "lucide-react";
import EVVMCoreABI from "@/abi/EVVMCore.json";

const EVVM_CORE_ADDRESS = process.env.NEXT_PUBLIC_EVVM_CORE_ADDRESS as `0x${string}`;

export default function TokenStatus({ address }: { address: string }) {
  const [timeUntilBurn, setTimeUntilBurn] = useState<number>(0);
  const [hasClaimed, setHasClaimed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const { chain } = useNetwork();

  const { data: dailyBalance, refetch: refetchBalance } = useContractRead({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: "dailyBalance",
    args: [address],
    watch: true,
  });

  const { data: timeData } = useContractRead({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: "getTimeUntilBurn",
    args: [address],
    watch: true,
  });

  const { data: claimedToday } = useContractRead({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: "hasClaimedToday",
    args: [address],
    watch: true,
  });

  const { write: claimToken, isLoading: isClaimLoading } = useContractWrite({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: "claimDailyToken",
    onSuccess: () => {
      setIsSubmitting(false);
      setErrorMsg("");
      setTimeout(() => {
        refetchBalance?.();
      }, 1000);
    },
    onError: (error: any) => {
      setIsSubmitting(false);
      setErrorMsg(error?.message || "Failed to claim token");
      setTimeout(() => setErrorMsg(""), 5000);
    },
  });

  useEffect(() => {
    if (timeData) {
      setTimeUntilBurn(Number(timeData));
    }
    if (claimedToday !== undefined) {
      setHasClaimed(Boolean(claimedToday));
    }
  }, [timeData, claimedToday]);

  const handleClaim = async () => {
    if (!claimToken) {
      setErrorMsg("Contract not ready");
      return;
    }
    
    setIsSubmitting(true);
    setErrorMsg("");
    
    try {
      claimToken();
    } catch (error: any) {
      setIsSubmitting(false);
      setErrorMsg(error?.message || "Failed to claim token");
    }
  };

  const hasToken = Number(dailyBalance) > 0;
  const burnHours = Math.floor(timeUntilBurn / 3600);
  const burnMinutes = Math.floor((timeUntilBurn % 3600) / 60);

  if (!EVVM_CORE_ADDRESS) {
    return (
      <div className="glass rounded-2xl p-8 bg-red-50 border border-red-200">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
          <p className="text-red-900">
            ⚠️ Contract address not configured. Please set NEXT_PUBLIC_EVVM_CORE_ADDRESS in .env.local
          </p>
        </div>
      </div>
    );
  }

  if (!chain) {
    return (
      <div className="glass rounded-2xl p-8 bg-yellow-50 border border-yellow-200">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <p className="text-yellow-900">
            ⚠️ Please connect your wallet to a network
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-8 space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-gray-600">
            <Heart className="w-5 h-5 text-pink-500" />
            <span className="font-medium">Your Daily Token</span>
          </div>
          <div className="text-4xl font-bold">
            {hasToken ? (
              <span className="text-pink-600">1 ❤️</span>
            ) : (
              <span className="text-gray-400">0</span>
            )}
          </div>
          {hasToken && (
            <p className="text-sm text-gray-600">Ready to send</p>
          )}
          <p className="text-xs text-gray-500">Network: {chain?.name || "Unknown"}</p>
        </div>

        {hasToken && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-5 h-5 text-orange-500" />
              <span className="font-medium">Time Until Burn</span>
            </div>
            <div className="text-4xl font-bold text-orange-600">
              {burnHours}h {burnMinutes}m
            </div>
            <p className="text-sm text-gray-600">Use it or lose it</p>
          </div>
        )}

        {!hasClaimed && (
          <div className="flex items-end">
            <button
              onClick={handleClaim}
              disabled={isSubmitting || isClaimLoading || !claimToken}
              className="w-full bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all"
            >
              {isSubmitting || isClaimLoading ? "Claiming..." : "Claim Token"}
            </button>
          </div>
        )}
      </div>

      {errorMsg && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-sm text-red-900">{errorMsg}</p>
        </div>
      )}

      {hasToken && (
        <div className="bg-pink-50 border border-pink-200 rounded-lg p-4">
          <p className="text-sm text-pink-900">
            ✨ You have a token! Send it to someone to create a permanent soulbound NFT.
            If you don't send it by midnight UTC, it will burn automatically.
          </p>
        </div>
      )}

      {!hasToken && hasClaimed && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-900">
            💙 You've already sent your appreciation today. Come back tomorrow for a new token!
          </p>
        </div>
      )}
    </div>
  );
}
