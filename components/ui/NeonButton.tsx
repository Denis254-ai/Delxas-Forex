"use client";

import { ReactNode, ButtonHTMLAttributes } from "react";
import { motion } from "framer-motion";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary";
    size?: "sm" | "md" | "lg";
    href?: string;
}

export function NeonButton({
    children,
    variant = "primary",
    size = "md",
    className = "",
    href,
    ...props
}: NeonButtonProps) {
    const sizeClasses = {
        sm: "px-4 py-2 text-sm",
        md: "px-6 py-3 text-base",
        lg: "px-8 py-4 text-lg",
    };

    const variantClasses = {
        primary: "bg-gradient-to-r from-electric-blue to-[#1a3ab8] text-white",
        secondary: "bg-transparent border border-cyan/50 text-cyan",
    };

    const buttonContent = (
        <motion.span
            className={`
        relative inline-flex items-center justify-center gap-2
        font-[family-name:var(--font-space-grotesk)] font-semibold
        rounded-xl cursor-pointer overflow-hidden
        transition-all duration-300
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
            whileHover={{
                scale: 1.02,
                boxShadow: "0 0 30px rgba(46, 92, 255, 0.5), 0 0 60px rgba(0, 240, 255, 0.3)",
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
        >
            {children}
        </motion.span>
    );

    if (href) {
        return (
            <motion.a
                href={href}
                className="inline-block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                {buttonContent}
            </motion.a>
        );
    }

    return (
        <button {...props} className="inline-block bg-transparent border-none p-0">
            {buttonContent}
        </button>
    );
}
