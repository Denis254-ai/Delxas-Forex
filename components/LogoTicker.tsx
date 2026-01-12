"use client";

import { motion } from "framer-motion";
import {
    TrendingUp,
    BarChart3,
    LineChart,
    Wallet,
    Shield,
    Zap,
    Target,
    Brain
} from "lucide-react";

const icons = [
    { Icon: TrendingUp, label: "Market Analysis" },
    { Icon: BarChart3, label: "Technical Indicators" },
    { Icon: LineChart, label: "Price Action" },
    { Icon: Wallet, label: "Portfolio Management" },
    { Icon: Shield, label: "Risk Control" },
    { Icon: Zap, label: "Fast Execution" },
    { Icon: Target, label: "Precision Entry" },
    { Icon: Brain, label: "AI Intelligence" },
];

export function LogoTicker() {
    // Double the icons for seamless infinite scroll
    const doubledIcons = [...icons, ...icons];

    return (
        <section className="py-16 overflow-hidden border-y border-white/5">
            <div className="relative">
                {/* Fade edges */}
                <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-obsidian to-transparent z-10" />
                <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-obsidian to-transparent z-10" />

                {/* Scrolling container */}
                <motion.div
                    className="flex gap-12 ticker-scroll"
                    style={{ width: "fit-content" }}
                >
                    {doubledIcons.map(({ Icon, label }, index) => (
                        <div
                            key={index}
                            className="flex flex-col items-center gap-3 group cursor-pointer"
                        >
                            <div className="
                p-4 rounded-xl glass
                transition-all duration-300
                group-hover:bg-white/10
                group-hover:border-cyan/30
              ">
                                <Icon
                                    className="
                    w-8 h-8 
                    text-text-muted 
                    transition-all duration-300
                    group-hover:text-cyan
                    group-hover:drop-shadow-[0_0_10px_rgba(0,240,255,0.5)]
                  "
                                    strokeWidth={1.5}
                                />
                            </div>
                            <span className="
                text-xs text-text-muted whitespace-nowrap
                transition-colors duration-300
                group-hover:text-text-secondary
              ">
                                {label}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
