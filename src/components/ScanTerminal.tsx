"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ShieldAlert, Cpu } from "lucide-react";
import { CheckResult } from "../lib/simulation";

interface ScanTerminalProps {
    isVisible: boolean;
    checks: CheckResult[];
    progress: number;
}

export default function ScanTerminal({ isVisible, checks, progress }: ScanTerminalProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new logs appear
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [checks]);

    if (!isVisible) return null;

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="terminal h-full min-h-[400px] flex flex-col relative"
        >
            {/* Background Monad watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                <ShieldAlert className="w-64 h-64" />
            </div>

            {/* Terminal Header */}
            <div className="terminal-header flex-shrink-0">
                <div className="flex gap-2 mr-4">
                    <div className="terminal-dot bg-red-500" />
                    <div className="terminal-dot bg-yellow-500" />
                    <div className="terminal-dot bg-green-500" />
                </div>
                <div className="flex-1 flex justify-between items-center">
                    <span className="text-xs font-mono font-medium" style={{ color: "var(--color-dark-text)" }}>
                        vita-scanner-parallel-v2.1
                    </span>
                    <div className="flex items-center gap-2">
                        <Cpu className="w-3.5 h-3.5 text-[var(--color-cyber-magenta)]" />
                        <span className="text-[10px] uppercase font-bold tracking-wider neon-magenta">
                            Monad Parallelism Active
                        </span>
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="px-4 pt-4 flex-shrink-0">
                <div className="flex justify-between text-[10px] mb-1 font-mono uppercase tracking-wider" style={{ color: "var(--color-cyber-cyan)" }}>
                    <span>Güvenlik Taraması İlerleyişi</span>
                    <span>{progress}%</span>
                </div>
                <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
                </div>
            </div>

            {/* Logs Body */}
            <div
                ref={scrollRef}
                className="terminal-body flex-1 mt-2 relative z-10"
            >
                <AnimatePresence>
                    {checks.map((check, i) => (
                        <motion.div
                            key={`${check.checkId}-${i}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-start gap-3 mb-1.5"
                        >
                            <div className="w-16 flex-shrink-0 flex gap-1 items-center mt-0.5">
                                <span style={{ color: "var(--color-dark-text)" }}>[{check.checkId}]</span>
                            </div>

                            <div className="w-6 flex-shrink-0 mt-0.5">
                                {check.passed ? (
                                    <span className="text-[var(--color-sentinel-green)] font-bold">OK</span>
                                ) : (
                                    <span className="text-[var(--color-danger-red)] font-bold animate-pulse">FAIL</span>
                                )}
                            </div>

                            <div className="flex-1">
                                <span style={{ color: "var(--color-light-text)" }}>{check.name}</span>
                                <span className="mx-2 opacity-30">·</span>
                                <span
                                    style={{
                                        color: check.passed ? "var(--color-dark-text)" : "var(--color-danger-red)",
                                        opacity: check.passed ? 0.7 : 1,
                                    }}
                                >
                                    {check.detail}
                                </span>
                            </div>

                            <div className="w-12 text-right flex-shrink-0 text-xs mt-0.5" style={{ color: "var(--color-cyber-cyan)", opacity: 0.6 }}>
                                {check.executionTimeMs}ms
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {progress < 100 && checks.length > 0 && (
                    <div className="mt-2 flex items-center gap-2" style={{ color: "var(--color-cyber-cyan)" }}>
                        <span className="animate-pulse">_</span>
                        <span className="text-xs opacity-50">Yüksek paralellikteki testler yürütülüyor...</span>
                    </div>
                )}
            </div>

            {/* Summary Footer */}
            {progress === 100 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="border-t p-3 text-xs flex justify-between items-center z-10 bg-[rgba(13,13,24,0.95)]"
                    style={{ borderColor: "var(--color-dark-border)" }}
                >
                    <span style={{ color: "var(--color-light-text)" }}>
                        Toplam Test: <span className="font-bold">{checks.length}</span>
                    </span>
                    <span style={{ color: "var(--color-danger-red)" }}>
                        Başarısız: <span className="font-bold">{checks.filter(c => !c.passed).length}</span>
                    </span>
                    <span style={{ color: "var(--color-sentinel-green)" }}>
                        Geçen: <span className="font-bold">{checks.filter(c => c.passed).length}</span>
                    </span>
                </motion.div>
            )}
        </motion.div>
    );
}
