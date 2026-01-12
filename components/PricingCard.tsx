"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { NeonButton } from "./ui/NeonButton";

/**
 * Props for the PricingCard component
 * @property title - The name of the pricing tier
 * @property price - Cost in USD
 * @property description - Brief description of the tier
 * @property features - Array of included features
 * @property popular - If true, displays "Most Popular" badge and scales up on desktop
 * @property index - Position in grid for staggered animation delay
 */
interface PricingCardProps {
    title: string;
    price: number;
    description: string;
    features: string[];
    popular?: boolean;
    index?: number;
}

/**
 * PricingCard Component
 * 
 * Creates a holographic glass card with animated gradient border.
 * 
 * **Visual Effects:**
 * 1. `.holographic-card` class applies the animated gradient border via CSS mask
 * 2. The gradient uses `background-size: 200%` with `gradient-shift` animation
 * 3. On hover, translateY(-8px) lifts the card with multi-layer box-shadow
 * 
 * **Layout Technique:**
 * - Uses `flex-col` with `flex-grow` on the features list
 * - This pushes the CTA button to the bottom regardless of content height
 * - Ensures consistent button alignment across all cards in the grid
 * 
 * **Touch Device Fallback:**
 * - Hover effects disabled via `@media (hover: none)` in globals.css
 * - Active state provides subtle scale feedback instead
 * 
 * @param props - PricingCardProps
 * @returns Holographic pricing card element
 */
export function PricingCard({
    title,
    price,
    description,
    features,
    popular = false,
    index = 0,
}: PricingCardProps) {
    return (
        <motion.div
            className={`
        relative flex flex-col h-full
        holographic-card p-6 md:p-8
        ${popular ? "md:scale-105 z-10" : ""}
      `}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            {/* Popular badge */}
            {popular && (
                <div className="
          absolute -top-3 left-1/2 -translate-x-1/2
          px-4 py-1 rounded-full
          bg-gradient-to-r from-electric-blue to-cyan
          text-xs font-semibold text-white uppercase tracking-wider
          shadow-lg
        ">
                    Most Popular
                </div>
            )}

            {/* Header */}
            <div className="mb-6">
                <h3 className="
          font-[family-name:var(--font-space-grotesk)] 
          text-xl font-semibold text-text-primary mb-2
        ">
                    {title}
                </h3>
                <p className="text-text-secondary text-sm">{description}</p>
            </div>

            {/* Price */}
            <div className="mb-6">
                <div className="flex items-baseline gap-1">
                    <span className="text-4xl md:text-5xl font-bold text-text-primary">
                        ${price}
                    </span>
                    <span className="text-text-muted text-sm">/program</span>
                </div>
            </div>

            {/* Features - this grows to push button down */}
            <ul className="flex-grow space-y-3 mb-8">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                        <div className="
              mt-0.5 p-1 rounded-full
              bg-cyan/20 text-cyan
            ">
                            <Check className="w-3 h-3" />
                        </div>
                        <span className="text-text-secondary text-sm">{feature}</span>
                    </li>
                ))}
            </ul>

            {/* CTA Button - pinned to bottom via flex-grow above */}
            <NeonButton
                variant={popular ? "primary" : "secondary"}
                size="lg"
                className="w-full justify-center"
            >
                Enroll Now
            </NeonButton>
        </motion.div>
    );
}
