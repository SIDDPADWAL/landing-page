import { motion } from "framer-motion";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";

export default function LandingPage() {
  return (
    <div className="bg-gray-950 text-white">
      {/* Home Section */}
      <section className="h-screen flex flex-col justify-center items-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent"
        >
          YieldX: AI-Powered Ecosystem
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-4 text-lg text-gray-300 max-w-2xl"
        >
          Gasless, AI-powered DeFi ecosystem built on Avalanche using 0xGasless.
        </motion.p>
        <Button className="mt-8 px-8 py-4 text-lg rounded-2xl shadow-lg hover:scale-105 transition">
          Launch App
        </Button>
      </section>

      {/* Features */}
      <section className="py-20 px-10 text-center">
        <h2 className="text-4xl font-bold mb-10">Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Gasless AA Wallets", desc: "Frictionless onboarding with sponsored transactions." },
            { title: "AI Agents", desc: "Autonomous decision making for DeFi & portfolio actions." },
            { title: "Yield Automation", desc: "Auto-stake into strategies with optimized returns." },
            { title: "Multi-Chain Ready", desc: "Built on Avalanche with future expansion to other chains." },
            { title: "Corporate Integrations", desc: "Enable B2B workflows with dashboards & APIs." },
            { title: "Secure by Design", desc: "Audited contracts, monitored Paymaster, and risk guardrails." },
          ].map((f, i) => (
            <Card key={i} className="bg-gray-900 border-gray-800 hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 px-10 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-10">Use Cases</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "DeFi", desc: "Automated yield farming and asset management." },
            { title: "Banking", desc: "Tokenized RWAs & real-world yield opportunities." },
            { title: "Enterprise", desc: "APIs for corporates to integrate gasless wallets and payouts." },
          ].map((f, i) => (
            <Card key={i} className="bg-gray-800 border-gray-700 hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it Works */}
      <section className="py-20 px-10 text-center">
        <h2 className="text-4xl font-bold mb-10">How it Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            "Onboard with gasless AA wallet",
            "Deposit funds into vaults",
            "AI agent monitors markets",
            "Gasless transactions auto-execute",
          ].map((step, i) => (
            <Card key={i} className="bg-gray-900 border-gray-800 hover:scale-105 transition-transform duration-300">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-2">Step {i + 1}</h3>
                <p className="text-gray-400 text-sm">{step}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-10 bg-gray-900 text-center">
        <h2 className="text-4xl font-bold mb-6">About YieldX</h2>
        <p className="text-gray-400 max-w-3xl mx-auto">
          YieldX leverages Avalanche and 0xGasless to create a seamless AI-powered DeFi ecosystem. 
          It enables gasless onboarding, automated yield optimization, and enterprise-grade integrations — 
          providing the next-generation Web3 experience.
        </p>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center bg-gray-950 border-t border-gray-800">
        <p className="text-gray-500">© 2025 YieldX. All rights reserved.</p>
      </footer>
    </div>
  );
}