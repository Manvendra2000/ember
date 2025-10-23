"use client";

import { useState, useEffect } from "react";
import { useContractRead } from "wagmi";
import { Heart, Calendar } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import EVVMCoreABI from "@/abi/EVVMCore.json";

const EVVM_CORE_ADDRESS = process.env.NEXT_PUBLIC_EVVM_CORE_ADDRESS as `0x${string}`;

interface Appreciation {
  sender: string;
  recipient: string;
  tokenId: string;
  message: string;
  timestamp: number;
}

export default function AppreciationHistory({
  address,
  type,
}: {
  address: string;
  type: "received" | "sent";
}) {
  const [appreciations, setAppreciations] = useState<Appreciation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const functionName =
    type === "received" ? "getReceivedAppreciations" : "getSentAppreciations";

  const { data, isLoading: isDataLoading } = useContractRead({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: functionName,
    args: [address],
    watch: true,
  });

  useEffect(() => {
    if (data && Array.isArray(data)) {
      setAppreciations(data as Appreciation[]);
      setIsLoading(false);
    }
  }, [data]);

  if (isLoading || isDataLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin">
          <Heart className="w-8 h-8 text-pink-500" />
        </div>
        <p className="mt-4 text-gray-600">Loading appreciations...</p>
      </div>
    );
  }

  if (appreciations.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center space-y-4">
        <Heart className="w-12 h-12 text-gray-300 mx-auto" />
        <p className="text-gray-600">
          {type === "received"
            ? "No appreciations received yet. Inspire someone!"
            : "No appreciations sent yet. Send one today!"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {appreciations.map((appreciation, index) => (
        <AppreciationCard
          key={index}
          appreciation={appreciation}
          type={type}
        />
      ))}
    </div>
  );
}

function AppreciationCard({
  appreciation,
  type,
}: {
  appreciation: Appreciation;
  type: "received" | "sent";
}) {
  const otherAddress =
    type === "received" ? appreciation.sender : appreciation.recipient;
  const shortAddress = `${otherAddress.slice(0, 6)}...${otherAddress.slice(-4)}`;
  const timestamp = new Date(Number(appreciation.timestamp) * 1000);

  return (
    <div className="glass rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center text-white font-bold">
            {otherAddress.slice(2, 4).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-gray-900">
              {type === "received" ? "From" : "To"}: {shortAddress}
            </p>
            <p className="text-xs text-gray-500 flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDistanceToNow(timestamp, { addSuffix: true })}
            </p>
          </div>
        </div>
        <div className="text-2xl">❤️</div>
      </div>

      <p className="text-gray-700 leading-relaxed">{appreciation.message}</p>

      <div className="flex items-center justify-between pt-2 border-t border-white/20">
        <div className="text-xs text-gray-500">
          Token ID: {appreciation.tokenId}
        </div>
      </div>
    </div>
  );
}
