import { Link } from "react-router-dom";
import { ArrowRight, Shield, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Trustless Escrow",
    description:
      "USDC locked in a Soroban smart contract. Funds release only when milestones are verified.",
  },
  {
    icon: Zap,
    title: "Milestone-Based",
    description:
      "Break grants into verifiable milestones. Pay as progress is proven, not promised.",
  },
  {
    icon: Globe,
    title: "Stellar Network",
    description:
      "Built on Stellar — near-instant finality, 0.00001 XLM fees, global USDC settlement.",
  },
];

export function HomePage() {
  return (
    <div className="space-y-20">
      <section className="py-20 text-center">
        <div className="mx-auto max-w-3xl space-y-6">
          <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
            Built on Stellar · Powered by Soroban
          </span>
          <h1 className="text-5xl font-black tracking-tight text-gray-900">
            Grant disbursement you can{" "}
            <span className="text-indigo-600">trust on-chain</span>
          </h1>
          <p className="text-lg text-gray-500">
            GrantChain locks USDC in smart contracts and releases funds as
            milestones are completed. Transparent, automated, and trustless.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/grants"
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
            >
              Explore Grants
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/register?role=grant_maker"
              className="rounded-xl border border-gray-200 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
            >
              Post a Grant
            </Link>
          </div>
        </div>
      </section>

      <section className="grid gap-8 md:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50">
                <Icon size={24} className="text-indigo-600" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500">{feature.description}</p>
            </div>
          );
        })}
      </section>
    </div>
  );
}