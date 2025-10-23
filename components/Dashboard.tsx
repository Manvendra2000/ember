"use client";

import { useState } from "react";
import { Send, History, TrendingUp, Zap } from "lucide-react";
import SendAppreciation from "./SendAppreciation";
import AppreciationHistory from "./AppreciationHistory";
import AppreciationGraph from "./AppreciationGraph";
import TokenStatus from "./TokenStatus";

export default function Dashboard({ address }: { address: string }) {
  const [activeTab, setActiveTab] = useState<"send" | "received" | "sent" | "graph">("send");

  return (
    <div className="space-y-8">
      <TokenStatus address={address} />

      <div className="flex gap-2 border-b border-white/20 overflow-x-auto">
        {[
          { id: "send", label: "Send Appreciation", icon: Send },
          { id: "received", label: "Received", icon: History },
          { id: "sent", label: "Sent", icon: Zap },
          { id: "graph", label: "Appreciation Graph", icon: TrendingUp },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-3 font-medium transition-all whitespace-nowrap ${
              activeTab === id
                ? "text-pink-600 border-b-2 border-pink-600"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="animate-fade-in">
        {activeTab === "send" && <SendAppreciation address={address} />}
        {activeTab === "received" && <AppreciationHistory address={address} type="received" />}
        {activeTab === "sent" && <AppreciationHistory address={address} type="sent" />}
        {activeTab === "graph" && <AppreciationGraph address={address} />}
      </div>
    </div>
  );
}
