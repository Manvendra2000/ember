"use client";

import { useState } from "react";
import { useContractWrite, useContractRead } from "wagmi";
import { Heart, Send as SendIcon, AlertCircle } from "lucide-react";
import EVVMCoreABI from "@/abi/EVVMCore.json";

const EVVM_CORE_ADDRESS = process.env.NEXT_PUBLIC_EVVM_CORE_ADDRESS as `0x${string}`;

export default function SendAppreciation({ address }: { address: string }) {
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const { data: dailyBalance } = useContractRead({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: "dailyBalance",
    args: [address],
    watch: true,
  });

  const { write: sendAppreciation, isLoading } = useContractWrite({
    address: EVVM_CORE_ADDRESS,
    abi: EVVMCoreABI,
    functionName: "sendAppreciation",
    onSuccess: () => {
      setSuccessMessage("✨ Appreciation sent! Your token is now a soulbound NFT.");
      setRecipient("");
      setMessage("");
      setIsSubmitting(false);
      setTimeout(() => setSuccessMessage(""), 5000);
    },
    onError: (error: any) => {
      setErrorMessage(error?.message || "Failed to send appreciation");
      setIsSubmitting(false);
      setTimeout(() => setErrorMessage(""), 5000);
    },
  });

  const hasToken = Number(dailyBalance) > 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!recipient || !message) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    if (!recipient.startsWith("0x") || recipient.length !== 42) {
      setErrorMessage("Invalid Ethereum address");
      return;
    }

    if (message.length > 280) {
      setErrorMessage("Message too long (max 280 characters)");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    
    try {
      sendAppreciation?.({
        args: [recipient as `0x${string}`, message],
      });
    } catch (error: any) {
      setIsSubmitting(false);
      setErrorMessage(error?.message || "Failed to send appreciation");
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 space-y-6">
        {!hasToken && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-yellow-900">
              You don't have a token yet. Claim your daily token first!
            </p>
          </div>
        )}

        <div className="space-y-2">
          <label className="block font-medium text-gray-700">
            Send to (Ethereum Address)
          </label>
          <input
            type="text"
            placeholder="0x..."
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            disabled={!hasToken || isLoading || isSubmitting}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
          <p className="text-xs text-gray-500">
            Enter the Ethereum address of the person you want to appreciate
          </p>
        </div>

        <div className="space-y-2">
          <label className="block font-medium text-gray-700">
            Your Message ({message.length}/280)
          </label>
          <textarea
            placeholder="Tell them why you appreciate them..."
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, 280))}
            disabled={!hasToken || isLoading || isSubmitting}
            rows={4}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 disabled:bg-gray-100 disabled:cursor-not-allowed resize-none"
          />
          <p className="text-xs text-gray-500">
            Keep it genuine. This will be on-chain forever.
          </p>
        </div>

        {successMessage && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-900">{successMessage}</p>
          </div>
        )}

        {errorMessage && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-sm text-red-900">{errorMessage}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={!hasToken || isLoading || isSubmitting || !sendAppreciation}
          className="w-full bg-gradient-to-r from-pink-500 to-orange-500 hover:from-pink-600 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <Heart className="w-5 h-5" />
          {isLoading || isSubmitting ? "Sending..." : "Send Appreciation"}
          <SendIcon className="w-5 h-5" />
        </button>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
          <p className="text-sm font-medium text-blue-900">What happens next?</p>
          <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
            <li>Your ephemeral token is burned</li>
            <li>A soulbound NFT is minted to the recipient</li>
            <li>Your appreciation is recorded on-chain forever</li>
            <li>The recipient can view it in their appreciation history</li>
          </ul>
        </div>
      </form>
    </div>
  );
}
