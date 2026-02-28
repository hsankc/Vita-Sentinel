"use client";

import { motion } from "framer-motion";
import { Bot, ShieldAlert, CheckCircle2 } from "lucide-react";
import { SimulationPhase, SimulationScenario } from "../lib/simulation";

interface AIAgentProps {
    isVisible: boolean;
    phase: SimulationPhase;
    lines: string[];
    isTyping: boolean;
    scenario: SimulationScenario | null;
}

export default function AIAgent({ isVisible, phase, lines, isTyping, scenario }: AIAgentProps) {
    if (!isVisible || !scenario) return null;

    const showVerdict = phase === "VERDICT" || phase === "COMPLETE";

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-card h-full flex flex-col relative overflow-hidden"
        >
            {/* Risk Gauge Background (subtle) */}
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <div
                    className="w-48 h-48 rounded-full border-[20px]"
                    style={{
                        borderColor: scenario.verdict === "SECURE" ? "var(--color-sentinel-green)" : "var(--color-danger-red)",
                    }}
                />
            </div>

            {/* Header */}
            <div className="p-4 border-b flex items-center justify-between z-10" style={{ borderColor: "var(--color-dark-border)", background: "rgba(13, 13, 24, 0.6)" }}>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center bg-[var(--color-dark-bg)] border overflow-hidden" style={{ borderColor: "rgba(0, 240, 255, 0.3)" }}>
                            <Bot className="w-5 h-5 text-[var(--color-cyber-cyan)] relative z-10" />
                            {isTyping && (
                                <motion.div
                                    className="absolute inset-0 bg-[var(--color-cyber-cyan-dim)]"
                                    animate={{ opacity: [0, 0.5, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                />
                            )}
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-bold" style={{ color: "var(--color-light-text)" }}>Vita Sentinel Yapay Zeka</h3>
                        <p className="text-[10px] uppercase font-mono tracking-wider" style={{ color: "var(--color-dark-text)" }}>
                            {isTyping ? "İşlem Analiz Ediliyor..." : "Analiz Tamamlandı"}
                        </p>
                    </div>
                </div>

                {/* Mini Risk Score (shows after typing) */}
                {showVerdict && (
                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border font-mono text-xs font-bold"
                        style={{
                            borderColor: scenario.verdict === "SECURE" ? "rgba(0, 255, 136, 0.2)" : "rgba(255, 34, 85, 0.2)",
                            background: scenario.verdict === "SECURE" ? "rgba(0, 255, 136, 0.05)" : "rgba(255, 34, 85, 0.05)",
                            color: scenario.verdict === "SECURE" ? "var(--color-sentinel-green)" : "var(--color-danger-red)",
                        }}
                    >
                        <span>RİSK SKORU:</span>
                        <span className="text-base">{scenario.riskScore}</span>
                        <span className="opacity-50 text-[10px]">/ 100</span>
                    </motion.div>
                )}
            </div>

            {/* Analysis Content */}
            <div className="p-5 flex-1 overflow-y-auto relative z-10">
                <div className="space-y-4">
                    {lines.map((line, i) => {
                        // Stylize different types of lines
                        const isAlert = line.includes("🚨") || line.includes("CRITICAL") || line.includes("DANGEROUS");
                        const isGood = line.includes("✅") || line.includes("Safe") || line.includes("OK");
                        const isBullet = line.trim().startsWith("•");
                        const isHeader = line.endsWith(":") && !isBullet;

                        let textClass = "text-sm leading-relaxed";
                        let textColor = "var(--color-light-text)";

                        if (isAlert) {
                            textClass += " font-bold text-base";
                            textColor = "var(--color-danger-red)";
                        } else if (isHeader) {
                            textClass += " font-bold mt-6 mb-2 text-xs uppercase tracking-wider";
                            textColor = "var(--color-cyber-cyan)";
                        } else if (isGood) {
                            textColor = "var(--color-sentinel-green)";
                        } else if (line.trim() === "") {
                            return <div key={i} className="h-2" />; // Empty lines
                        } else if (!isBullet) {
                            textColor = "#bbbbcc"; // Slightly dimmed description text
                        }

                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={textClass}
                                style={{ color: textColor }}
                            >
                                {line}
                            </motion.div>
                        );
                    })}

                    {/* Typing indicator */}
                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="typing-cursor inline-block w-2 bg-[var(--color-cyber-cyan)]"
                        />
                    )}

                    {/* Big Verdict Icon inline */}
                    {showVerdict && (
                        <motion.div
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="mt-8 flex justify-center pb-4"
                        >
                            {scenario.verdict === "SECURE" ? (
                                <div className="text-center">
                                    <div className="mx-auto w-16 h-16 rounded-full bg-[rgba(0,255,136,0.1)] border border-[rgba(0,255,136,0.3)] flex items-center justify-center mb-3">
                                        <CheckCircle2 className="w-8 h-8 text-[var(--color-sentinel-green)]" />
                                    </div>
                                    <span className="font-bold text-lg neon-green tracking-widest uppercase">Onaylandı</span>
                                </div>
                            ) : (
                                <div className="text-center">
                                    <div className="mx-auto w-16 h-16 rounded-full bg-[rgba(255,34,85,0.1)] border border-[rgba(255,34,85,0.3)] flex items-center justify-center mb-3 relative">
                                        <motion.div
                                            className="absolute inset-0 rounded-full border border-[var(--color-danger-red)]"
                                            animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
                                            transition={{ duration: 1.5, repeat: Infinity }}
                                        />
                                        <ShieldAlert className="w-8 h-8 text-[var(--color-danger-red)]" />
                                    </div>
                                    <span className="font-bold text-lg neon-red tracking-widest uppercase">Engellendi</span>
                                </div>
                            )}
                        </motion.div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
