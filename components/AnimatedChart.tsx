"use client";

import { motion } from "framer-motion";

/**
 * AnimatedChart Component
 * 
 * Creates an animated SVG trading chart background for the hero section.
 * 
 * **Animation Architecture:**
 * 1. `generatePath()` creates sine/cosine wave paths that simulate price movement
 * 2. Three layered paths (path1, path2, path3) with different offsets create depth
 * 3. Framer Motion's `pathLength` animates the line drawing from 0 to 1
 * 4. SVG filters (feGaussianBlur + feMerge) create the neon glow effect
 * 5. Pulsing dots use keyframe animations with staggered delays
 * 
 * **Performance Considerations:**
 * - Uses CSS opacity (0.4) to reduce visual intensity and GPU load
 * - SVG viewBox is 100x100 for mathematical simplicity
 * - Blur filter is contained within SVG defs for efficiency
 * 
 * @returns Animated SVG chart overlay for hero background
 */
export function AnimatedChart() {
    // Generate random but consistent data points
    const generatePath = (offset: number) => {
        const points = [];
        for (let i = 0; i <= 100; i += 5) {
            const y = 50 + Math.sin((i + offset) * 0.08) * 25 + Math.cos((i + offset) * 0.05) * 15;
            points.push(`${i},${y}`);
        }
        return `M0,50 L${points.join(" L")}`;
    };

    const path1 = generatePath(0);
    const path2 = generatePath(30);
    const path3 = generatePath(60);

    return (
        <div className="absolute inset-0 overflow-hidden opacity-40">
            <svg
                className="w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
            >
                <defs>
                    {/* Glow filter */}
                    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    {/* Gradient for main line */}
                    <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#2E5CFF" stopOpacity="0" />
                        <stop offset="20%" stopColor="#2E5CFF" />
                        <stop offset="50%" stopColor="#00F0FF" />
                        <stop offset="80%" stopColor="#2E5CFF" />
                        <stop offset="100%" stopColor="#2E5CFF" stopOpacity="0" />
                    </linearGradient>

                    {/* Gradient for area fill */}
                    <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#2E5CFF" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#2E5CFF" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Grid lines */}
                <g className="opacity-20">
                    {[20, 40, 60, 80].map((y) => (
                        <line
                            key={`h-${y}`}
                            x1="0"
                            y1={y}
                            x2="100"
                            y2={y}
                            stroke="#2E5CFF"
                            strokeWidth="0.1"
                        />
                    ))}
                    {[20, 40, 60, 80].map((x) => (
                        <line
                            key={`v-${x}`}
                            x1={x}
                            y1="0"
                            x2={x}
                            y2="100"
                            stroke="#2E5CFF"
                            strokeWidth="0.1"
                        />
                    ))}
                </g>

                {/* Animated chart lines */}
                <motion.path
                    d={path3}
                    fill="none"
                    stroke="#2E5CFF"
                    strokeWidth="0.3"
                    strokeOpacity="0.3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 3, ease: "easeOut" }}
                />

                <motion.path
                    d={path2}
                    fill="none"
                    stroke="#00F0FF"
                    strokeWidth="0.3"
                    strokeOpacity="0.4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
                />

                {/* Main glowing line */}
                <motion.path
                    d={path1}
                    fill="none"
                    stroke="url(#lineGradient)"
                    strokeWidth="0.5"
                    filter="url(#glow)"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 2, ease: "easeOut", delay: 0.5 }}
                />

                {/* Pulsing dots at key points */}
                {[15, 35, 55, 75, 95].map((x, i) => {
                    const y = 50 + Math.sin(x * 0.08) * 25 + Math.cos(x * 0.05) * 15;
                    return (
                        <motion.circle
                            key={x}
                            cx={x}
                            cy={y}
                            r="0.8"
                            fill="#00F0FF"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{
                                opacity: [0, 1, 0.5],
                                scale: [0, 1.2, 1],
                            }}
                            transition={{
                                duration: 1,
                                delay: 2 + i * 0.2,
                                repeat: Infinity,
                                repeatType: "reverse",
                                repeatDelay: 3
                            }}
                        />
                    );
                })}
            </svg>

            {/* Moving gradient overlay */}
            <motion.div
                className="absolute inset-0"
                style={{
                    background: "radial-gradient(circle at 50% 50%, rgba(0, 240, 255, 0.1) 0%, transparent 50%)",
                }}
                animate={{
                    opacity: [0.3, 0.6, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </div>
    );
}
