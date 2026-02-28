"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Skull, ArrowRight } from "lucide-react";
import { SimulationPhase, SimulationScenario } from "../lib/simulation";

interface VerdictBannerProps {
    isVisible: boolean;
    phase: SimulationPhase;
    scenario: SimulationScenario | null;
}

export default function VerdictBanner({ isVisible, phase, scenario }: VerdictBannerProps) {
    if (!isVisible || !scenario || (phase !== "VERDICT" && phase !== "COMPLETE")) return null;

    const isSecure = scenario.verdict === "SECURE";

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            className="mt-8 overflow-hidden rounded-2xl border relative flex flex-col md:flex-row shadow-2xl"
            style={{
                borderColor: isSecure ? "rgba(0, 255, 136, 0.4)" : "rgba(255, 34, 85, 0.4)",
                background: isSecure
                    ? "linear-gradient(135deg, rgba(0,255,136,0.1) 0%, rgba(13,13,24,0.9) 100%)"
                    : "linear-gradient(135deg, rgba(255,34,85,0.15) 0%, rgba(13,13,24,0.9) 100%)",
            }}
        >
            {/* Background glow effects */}
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    background: isSecure
                        ? "radial-gradient(circle at 0% 0%, var(--color-sentinel-green) 0%, transparent 50%)"
                        : "radial-gradient(circle at 0% 0%, var(--color-danger-red) 0%, transparent 50%)"
                }}
            />

            {/* Left side: BIG VERDICT */}
            <div className="flex-1 p-6 md:p-8 border-b md:border-b-0 md:border-r z-10 flex flex-col justify-center" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                <div className="flex items-center gap-4 mb-3">
                    {isSecure ? (
                        <div className="w-14 h-14 rounded-full bg-[rgba(0,255,136,0.1)] border border-[rgba(0,255,136,0.3)] flex items-center justify-center">
                            <ShieldCheck className="w-8 h-8 text-[var(--color-sentinel-green)]" />
                        </div>
                    ) : (
                        <div className="relative w-14 h-14 rounded-full bg-[rgba(255,34,85,0.1)] border border-[rgba(255,34,85,0.3)] flex items-center justify-center">
                            <motion.div
                                className="absolute inset-0 rounded-full border border-[var(--color-danger-red)]"
                                animate={{ scale: [1, 1.3], opacity: [0.8, 0] }}
                                transition={{ duration: 1.2, repeat: Infinity }}
                            />
                            <Skull className="w-8 h-8 text-[var(--color-danger-red)]" />
                        </div>
                    )}
                    <div>
                        <h2
                            className={`text-3xl md:text-5xl font-black tracking-tight ${isSecure ? 'neon-green' : 'neon-red'}`}
                        >
                            {scenario.verdict}
                        </h2>
                        <p className="font-mono text-sm mt-1 opacity-80" style={{ color: "var(--color-light-text)" }}>
                            {isSecure ? 'Bu işlemi imzalamak güvenlidir.' : 'DİKKAT! BU İŞLEMİ KESİNLİKLE ONAYLAMAYIN!'}
                        </p>
                    </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed" style={{ color: "var(--color-light-text)" }}>
                    {scenario.summary}
                </p>

                {isSecure ? (
                    <button className="mt-6 py-3 px-8 rounded-xl font-bold bg-[var(--color-sentinel-green)] text-black hover:bg-green-400 transition-colors self-start shadow-[0_0_20px_rgba(0,255,136,0.4)]">
                        Onayla ve Gönder
                    </button>
                ) : (
                    <button className="mt-6 py-3 px-8 rounded-xl font-bold border-2 border-[var(--color-danger-red)] text-[var(--color-danger-red)] hover:bg-[rgba(255,34,85,0.1)] transition-colors self-start">
                        İşlemi Reddet
                    </button>
                )}
            </div>

            {/* Right side: Balance Changes Preview */}
            <div className="flex-1 p-6 md:p-8 z-10 bg-[rgba(0,0,0,0.2)]">
                <h3 className="text-sm font-bold uppercase tracking-wider mb-4 flex items-center gap-2" style={{ color: "var(--color-cyber-cyan)" }}>
                    <ArrowRight className="w-4 h-4" />
                    Bakiye Değişimi Önizlemesi
                </h3>

                <div className="space-y-3">
                    {scenario.balanceChanges.map((change, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                            className="flex items-center justify-between p-3 rounded-lg border bg-[rgba(13,13,24,0.6)]"
                            style={{ borderColor: "var(--color-dark-border)" }}
                        >
                            <div className="flex gap-3 items-center">
                                <div
                                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-[10px]"
                                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                                >
                                    {change.symbol}
                                </div>
                                <div>
                                    <div className="text-sm font-bold" style={{ color: "var(--color-light-text)" }}>{change.token}</div>
                                    <div className="text-xs font-mono" style={{ color: "var(--color-dark-text)" }}>
                                        {change.before} → {change.after}
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`font-mono font-bold text-sm ${change.isLoss ? 'text-[var(--color-danger-red)]' : 'text-[var(--color-sentinel-green)]'}`}
                            >
                                {change.delta}
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.1)] flex justify-between text-xs font-mono text-[var(--color-dark-text)]">
                    <span>Simülasyon Bloğu (Simulation Block):</span>
                    <span className="text-[var(--color-light-text)]">#4,821,902</span>
                </div>
            </div>
        </motion.div>
    );
}
