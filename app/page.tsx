"use client";

import { AnimatedChart } from "@/components/AnimatedChart";
import { LogoTicker } from "@/components/LogoTicker";
import { PricingCard } from "@/components/PricingCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { NeonButton } from "@/components/ui/NeonButton";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

const pricingData = [
  {
    title: "6-Week Accelerator",
    price: 160,
    description: "Fast-track your trading journey with intensive training.",
    features: [
      "Market Structure Analysis",
      "Smart Money Concepts",
      "Risk Management Fundamentals",
      "Daily Technical Analysis",
      "Community Access",
      "Video Course Library",
    ],
  },
  {
    title: "Private Mentorship",
    price: 220,
    description: "Personalized guidance from experienced traders.",
    features: [
      "Everything in Accelerator",
      "1-on-1 Strategy Sessions",
      "Custom Trading Plan",
      "Live Trade Analysis",
      "Prop Firm Preparation",
      "Priority Support",
      "Performance Tracking",
    ],
    popular: true,
  },
  {
    title: "Physical Training",
    price: 360,
    description: "In-person intensive trading bootcamp experience.",
    features: [
      "Everything in Mentorship",
      "In-Person Chart Sessions",
      "Whiteboard Strategy Building",
      "Trading Psychology Deep-Dive",
      "Real-Time Market Sessions",
      "Certificate of Completion",
      "Lifetime Alumni Network",
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian">
      {/* ===== HERO SECTION ===== */}
      <section className="relative h-dvh flex flex-col items-center justify-center overflow-hidden">
        {/* Background animation */}
        <AnimatedChart />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/50 via-transparent to-obsidian pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Badge */}
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles className="w-4 h-4 text-cyan" />
            <span className="text-sm text-text-secondary">
              AI-Powered Trading Education
            </span>
          </motion.div>

          {/* Main heading */}
          <motion.h1
            className="heading-hero text-text-primary mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="block">PRECISION TRADING.</span>
            <span className="block text-glow-cyan bg-gradient-to-r from-electric-blue via-cyan to-electric-blue bg-clip-text text-transparent">
              AUTOMATED INTELLIGENCE.
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            className="max-w-2xl mx-auto text-lg md:text-xl text-text-secondary mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Master the forex markets with our structured learning system.
            From smart money concepts to prop firm success—we&apos;ve built the roadmap.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <MagneticButton strength={0.25}>
              <NeonButton size="lg" href="#pricing">
                Start The Roadmap
                <ArrowDown className="w-5 h-5" />
              </NeonButton>
            </MagneticButton>

            <NeonButton variant="secondary" size="lg" href="/blog">
              Read Our Story
            </NeonButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-text-muted/30 flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-2 bg-cyan rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* ===== ECOSYSTEM TICKER ===== */}
      <LogoTicker />

      {/* ===== PRICING SECTION ===== */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="heading-section text-text-primary mb-4">
              Choose Your Trading Path
            </h2>
            <p className="max-w-xl mx-auto text-text-secondary">
              Three proven programs designed to elevate your trading from beginner
              to consistently profitable.
            </p>
          </motion.div>

          {/* Pricing grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 items-stretch">
            {pricingData.map((plan, index) => (
              <PricingCard
                key={plan.title}
                {...plan}
                index={index}
              />
            ))}
          </div>

          {/* Trust indicators */}
          <motion.div
            className="mt-16 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-text-muted text-sm">
              ✓ 30-day money-back guarantee &nbsp; ✓ Secure payment &nbsp; ✓ Lifetime access to course materials
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric-blue to-cyan flex items-center justify-center font-bold text-white text-sm">
              D
            </div>
            <span className="font-[family-name:var(--font-space-grotesk)] font-semibold text-text-primary">
              DELXAS
            </span>
          </div>

          <nav className="flex gap-8 text-text-muted text-sm">
            <a href="/blog" className="hover:text-text-primary transition-colors">Blog</a>
            <a href="#pricing" className="hover:text-text-primary transition-colors">Pricing</a>
            <a href="#" className="hover:text-text-primary transition-colors">Contact</a>
          </nav>

          <p className="text-text-muted text-sm">
            © 2026 DELXAS. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
