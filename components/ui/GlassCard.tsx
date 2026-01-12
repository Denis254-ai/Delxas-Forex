"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

/**
 * Props for the GlassCard component
 * @property children - Content to render inside the card
 * @property className - Additional CSS classes to apply
 * @property hover - Enable/disable lift effect on hover (default: true)
 */
interface GlassCardProps {
    children: ReactNode;
    className?: string;
    hover?: boolean;
}

/**
 * GlassCard Component
 * 
 * Creates a glassmorphism container with animated entrance.
 * 
 * **Glass Effect (via .glass class in globals.css):**
 * - Background: 5% white opacity (`rgba(255, 255, 255, 0.05)`)
 * - Border: 1px with 10% white opacity
 * - Backdrop blur: 12px (reduced to 8px on mobile for performance)
 * 
 * **Animation:**
 * - Fades in and slides up on viewport entry (Framer Motion whileInView)
 * - Optional hover lift effect (-4px translateY)
 * 
 * @param props - GlassCardProps
 * @returns Animated glassmorphism container
 */
export function GlassCard({ children, className = "", hover = true }: GlassCardProps) {
    return (
        <motion.div
            className={`glass ${className}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
        >
            {children}
        </motion.div>
    );
}
