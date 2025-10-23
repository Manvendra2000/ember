"use client";

import { useState, useEffect } from "react";
import { useContractRead } from "wagmi";
import { Heart, TrendingUp } from "lucide-react";
import EVVMCoreABI from "@/abi/EVVMCore.json";

const EVVM_CORE_ADDRESS = process.env.NEXT_PUBLIC_EVVM_CORE_ADDRESS as `0x${string}`;

export default function AppreciationGraph({ address }: { address: string }) {
  const [stats, setStats] = useState({
    received: 0,
    sent: 0,
    totalBurned: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  const { data: receivedCount } = useContractRead({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: "getReceivedAppreciationCount",
    args: [address],
    watch: true,
  });

  const { data: sentCount } = useContractRead({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: "getSentAppreciationCount",
    args: [address],
    watch: true,
  });

  const { data: totalBurned } = useContractRead({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: "totalBurned",
    args: [address],
    watch: true,
  });

  useEffect(() => {
    if (receivedCount !== undefined && sentCount !== undefined) {
      setStats({
        received: Number(receivedCount),
        sent: Number(sentCount),
        totalBurned: Number(totalBurned || 0),
      });
      setIsLoading(false);
    }
  }, [receivedCount, sentCount, totalBurned]);

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="inline-block animate-spin">
          <Heart className="w-8 h-8 text-pink-500" />
        </div>
        <p className="mt-4 text-gray-600">Loading your appreciation graph...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        <StatCard
          icon={<Heart className="w-6 h-6 text-pink-500" />}
          label="Appreciations Received"
          value={stats.received}
          description="People who appreciate you"
        />
        <StatCard
          icon={<TrendingUp className="w-6 h-6 text-orange-500" />}
          label="Appreciations Sent"
          value={stats.sent}
          description="People you appreciate"
        />
        <StatCard
          icon={<Heart className="w-6 h-6 text-red-500" />}
          label="Tokens Burned"
          value={stats.totalBurned}
          description="Unsent tokens that expired"
        />
      </div>

      <div className="glass rounded-2xl p-8 space-y-6">
        <h3 className="text-2xl font-bold">Your Appreciation Network</h3>

        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
              <Heart className="w-5 h-5 text-pink-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Received Appreciations</p>
              <p className="text-sm text-gray-600">
                {stats.received === 0
                  ? "You haven't received any appreciations yet. Keep being awesome!"
                  : `${stats.received} person${stats.received !== 1 ? "s" : ""} have appreciated you on-chain.`}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-5 h-5 text-orange-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Sent Appreciations</p>
              <p className="text-sm text-gray-600">
                {stats.sent === 0
                  ? "You haven't sent any appreciations yet. Start spreading gratitude!"
                  : `You've appreciated ${stats.sent} person${stats.sent !== 1 ? "s" : ""} on-chain.`}
              </p>
            </div>
          </div>

          {stats.totalBurned > 0 && (
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <Heart className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900">Tokens Burned</p>
                <p className="text-sm text-gray-600">
                  {stats.totalBurned} token{stats.totalBurned !== 1 ? "s" : ""} expired and burned.
                  Remember: appreciation is ephemeral. Use it or lose it!
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  description: string;
}) {
  return (
    <div className="glass rounded-xl p-6 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600">{label}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
        </div>
        <div className="opacity-50">{icon}</div>
      </div>
      <p className="text-xs text-gray-500">{description}</p>
    </div>
  );
}
