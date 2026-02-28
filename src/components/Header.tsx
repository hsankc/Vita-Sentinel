"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Activity } from "lucide-react";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Header() {
    return (
        <motion.header
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="sticky top-0 z-50 border-b border-[var(--color-dark-border)] backdrop-blur-xl"
            style={{ background: "rgba(6, 6, 12, 0.85)" }}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Shield className="w-8 h-8 text-[var(--color-cyber-cyan)]" />
                        <motion.div
                            className="absolute inset-0"
                            animate={{ opacity: [0.3, 0.8, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        >
                            <Shield className="w-8 h-8 text-[var(--color-cyber-cyan)] blur-sm" />
                        </motion.div>
                    </div>
                    <div className="flex flex-col">
                        <span
                            className="text-lg sm:text-xl font-bold tracking-tight"
                            style={{ color: "var(--color-light-text)" }}
                        >
                            VITA <span className="neon-cyan">SENTINEL</span>
                        </span>
                        <span className="text-[10px] tracking-[3px] uppercase" style={{ color: "var(--color-dark-text)" }}>
                            İşlem Güvenlik Duvarı
                        </span>
                    </div>
                </div>

                {/* Right Side */}
                <div className="flex items-center gap-4">
                    {/* Wallet Connect Button */}
                    <div className="hidden sm:block">
                        <ConnectButton
                            showBalance={false}
                            chainStatus="icon"
                            accountStatus="address"
                        />
                    </div>

                    {/* Status Indicator */}
                    <div className="flex items-center gap-2">
                        <motion.div
                            className="w-2 h-2 rounded-full bg-[var(--color-sentinel-green)]"
                            animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                        />
                        <span className="text-xs" style={{ color: "var(--color-dark-text)" }}>
                            <Activity className="w-3 h-3 inline mr-1" />
                            Live
                        </span>
                    </div>
                </div>
            </div>
        </motion.header>
    );
}
