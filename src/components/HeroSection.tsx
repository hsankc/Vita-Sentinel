"use client";

import { motion } from "framer-motion";
import { Shield, Sparkles, ChevronDown } from "lucide-react";

interface HeroSectionProps {
    onTryDemo: () => void;
}

export default function HeroSection({ onTryDemo }: HeroSectionProps) {
    return (
        <section className="relative py-16 sm:py-24 px-4 text-center overflow-hidden">
            {/* Background glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
                style={{
                    background: "radial-gradient(circle, rgba(0,240,255,0.06) 0%, transparent 70%)",
                }}
            />

            {/* Floating particles */}
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="particle"
                    style={{
                        left: `${15 + i * 14}%`,
                        top: `${20 + (i % 3) * 25}%`,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.15, 0.5, 0.15],
                    }}
                    transition={{
                        duration: 4 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.7,
                    }}
                />
            ))}

            {/* Shield Icon */}
            <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                className="relative mx-auto w-20 h-20 mb-8"
            >
                <div
                    className="absolute inset-0 rounded-full animate-spin-slow"
                    style={{
                        background: "conic-gradient(from 0deg, var(--color-cyber-cyan), transparent, var(--color-cyber-magenta), transparent, var(--color-cyber-cyan))",
                        opacity: 0.3,
                    }}
                />
                <div className="absolute inset-[3px] rounded-full flex items-center justify-center" style={{ background: "var(--color-dark-bg)" }}>
                    <Shield className="w-10 h-10 text-[var(--color-cyber-cyan)]" />
                </div>
            </motion.div>

            {/* Title */}
            <motion.h1
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-4xl sm:text-6xl font-black mb-4 tracking-tight"
            >
                <span style={{ color: "var(--color-light-text)" }}>VITA </span>
                <span className="neon-cyan">SENTINEL</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="text-base sm:text-lg mb-2 font-medium"
                style={{ color: "var(--color-dark-text)" }}
            >
                Yapay Zeka Destekli İşlem Güvenlik Duvarı
            </motion.p>

            {/* Tagline */}
            <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="text-sm sm:text-base mb-10 font-mono"
                style={{ color: "var(--color-cyber-cyan)" }}
            >
                Sadece onaylama. <span className="neon-magenta">Anla.</span> Simüle Et.{" "}
                <span className="neon-green">Koru.</span>
            </motion.p>

            {/* CTA */}
            <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                onClick={onTryDemo}
                className="btn-glow inline-flex items-center gap-2"
            >
                <Sparkles className="w-5 h-5" />
                Canlı Test Et
            </motion.button>

            {/* Scroll indicator */}
            <motion.div
                className="mt-16"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                <ChevronDown className="w-5 h-5 mx-auto" style={{ color: "var(--color-dark-text)" }} />
            </motion.div>
        </section>
    );
}
