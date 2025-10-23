"use client";

import { Heart, Zap, Lock, TrendingUp } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="space-y-16 py-12">
      <section className="text-center space-y-6 animate-fade-in">
        <div className="text-6xl md:text-7xl font-bold gradient-text mb-4">
          Send Appreciation
        </div>
        <p className="text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto">
          Every day, you receive one token. Send it before midnight to create an
          eternal on-chain proof of appreciation. Or watch it burn.
        </p>
        <div className="pt-4">
          <p className="text-sm text-gray-500">
            Connect your wallet to get started
          </p>
        </div>
      </section>

      <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeatureCard
          icon={<Zap className="w-8 h-8" />}
          title="Daily Token"
          description="Receive 1 appreciation token every UTC midnight"
        />
        <FeatureCard
          icon={<Heart className="w-8 h-8" />}
          title="Send & Soulbind"
          description="Send your token to create a permanent soulbound NFT"
        />
        <FeatureCard
          icon={<Lock className="w-8 h-8" />}
          title="Ephemeral"
          description="Unsent tokens burn at midnight. No second chances."
        />
        <FeatureCard
          icon={<TrendingUp className="w-8 h-8" />}
          title="Visible Meaning"
          description="See who appreciates whom on-chain. Transparent gratitude."
        />
      </section>

      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Step
            number="1"
            title="Claim Your Token"
            description="Every day at UTC midnight, claim your daily appreciation token. You have 24 hours to use it."
          />
          <Step
            number="2"
            title="Send Appreciation"
            description="Choose someone to appreciate. Write a message. Send your token. It becomes a soulbound NFT."
          />
          <Step
            number="3"
            title="Forever Gratitude"
            description="The NFT is permanent, non-transferable, and visible on-chain. A permanent record of your appreciation."
          />
        </div>
      </section>

      <section className="glass rounded-2xl p-8 md:p-12 space-y-6">
        <h2 className="text-3xl font-bold">Why This Matters</h2>
        <div className="space-y-4 text-lg text-gray-700">
          <p>
            In a world obsessed with monetary value, we've forgotten the power of
            genuine appreciation. EVVM brings gratitude on-chain.
          </p>
          <p>
            Your daily token is a reminder: appreciation is valuable precisely
            because it's ephemeral. It forces intention. It demands action.
          </p>
          <p>
            When you send it, it becomes eternal. A permanent, transparent proof
            that you valued someone. Not for profit. Not for clout. For meaning.
          </p>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="glass rounded-xl p-6 space-y-4 hover:shadow-lg transition-shadow">
      <div className="text-pink-500">{icon}</div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function Step({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="glass rounded-xl p-6 space-y-4">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center text-white font-bold">
        {number}
      </div>
      <h3 className="font-bold text-lg">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
