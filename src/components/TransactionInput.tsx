"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Play, RotateCcw, AlertTriangle, FileCode2, ChevronDown } from "lucide-react";
import { DEMO_SCENARIOS } from "../lib/simulation";

interface TransactionInputProps {
    hexInput: string;
    targetContract: string;
    value: string;
    onHexChange: (value: string) => void;
    onTargetContractChange: (value: string) => void;
    onValueChange: (value: string) => void;
    onSimulate: () => void;
    isSimulating: boolean;
    isAwaitingPayment?: boolean;
}

export default function TransactionInput({
    hexInput,
    targetContract,
    value,
    onHexChange,
    onTargetContractChange,
    onValueChange,
    onSimulate,
    isSimulating,
    isAwaitingPayment = false,
}: TransactionInputProps) {
    const [showDemos, setShowDemos] = useState(false);

    return (
        <motion.section
            id="input-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto px-4 mb-12"
        >
            <div className="glass-card-glow p-6 sm:p-8">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                    <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ background: "rgba(0, 240, 255, 0.1)" }}
                    >
                        <Terminal className="w-5 h-5 text-[var(--color-cyber-cyan)]" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold" style={{ color: "var(--color-light-text)" }}>
                            İşlem Analizi
                        </h2>
                        <p className="text-xs" style={{ color: "var(--color-dark-text)" }}>
                            Standart işlem parametrelerini aşağıya yapıştırın
                        </p>
                    </div>
                </div>

                {/* Demo Scenarios Toggle */}
                <div className="mb-6">
                    <button
                        onClick={() => setShowDemos(!showDemos)}
                        className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider hover:text-[var(--color-cyber-cyan)] transition-colors"
                        style={{ color: showDemos ? "var(--color-cyber-cyan)" : "var(--color-dark-text)" }}
                    >
                        <AlertTriangle className="w-3 h-3" />
                        Demo Senaryolar
                        <motion.div
                            animate={{ rotate: showDemos ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <ChevronDown className="w-4 h-4" />
                        </motion.div>
                    </button>

                    <AnimatePresence>
                        {showDemos && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="overflow-hidden mt-3"
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {DEMO_SCENARIOS.map((scenario) => (
                                        <button
                                            key={scenario.id}
                                            onClick={() => {
                                                onHexChange(scenario.hexData);
                                                onTargetContractChange(scenario.targetContract);
                                                onValueChange(scenario.functionCalled.includes("mint") ? "0.05" : "0.0");
                                                setShowDemos(false); // Auto-close after selection
                                            }}
                                            disabled={isSimulating}
                                            className="text-left p-3 rounded-xl border transition-all duration-200 hover:border-[var(--color-cyber-cyan)] group"
                                            style={{
                                                borderColor: "var(--color-dark-border)",
                                                background: "rgba(13, 13, 24, 0.5)",
                                                opacity: isSimulating ? 0.5 : 1,
                                                cursor: isSimulating ? "not-allowed" : "pointer",
                                            }}
                                        >
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-sm font-medium" style={{ color: "var(--color-light-text)" }}>
                                                    {scenario.label}
                                                </span>
                                            </div>
                                            <p className="text-xs" style={{ color: "var(--color-dark-text)" }}>
                                                {scenario.description}
                                            </p>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Target & Value Inputs */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                        <label className="block text-xs font-medium mb-2 uppercase tracking-wider text-[var(--color-dark-text)]">
                            Hedef Kontrat Adresi (Target Contract)
                        </label>
                        <input
                            type="text"
                            value={targetContract}
                            onChange={(e) => onTargetContractChange(e.target.value)}
                            disabled={isSimulating}
                            placeholder="0x..."
                            className="w-full p-4 rounded-xl border font-mono text-xs focus:outline-none transition-all"
                            style={{
                                background: "rgba(6, 6, 12, 0.8)",
                                borderColor: targetContract ? "rgba(0, 240, 255, 0.3)" : "var(--color-dark-border)",
                                color: "var(--color-cyber-cyan)",
                                caretColor: "var(--color-cyber-cyan)",
                            }}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium mb-2 uppercase tracking-wider text-[var(--color-dark-text)]">
                            Miktar (Value - MON)
                        </label>
                        <input
                            type="text"
                            value={value}
                            onChange={(e) => onValueChange(e.target.value)}
                            disabled={isSimulating}
                            placeholder="0.0"
                            className="w-full p-4 rounded-xl border font-mono text-xs focus:outline-none transition-all"
                            style={{
                                background: "rgba(6, 6, 12, 0.8)",
                                borderColor: value ? "rgba(0, 240, 255, 0.3)" : "var(--color-dark-border)",
                                color: "var(--color-cyber-cyan)",
                                caretColor: "var(--color-cyber-cyan)",
                            }}
                        />
                    </div>
                </div>

                {/* Hex Input */}
                <div className="mb-4">
                    <label className="block text-xs font-medium mb-2 uppercase tracking-wider text-[var(--color-dark-text)]">
                        <FileCode2 className="w-3 h-3 inline mr-1" />
                        İşlem Verisi (Transaction Calldata HEX)
                    </label>
                    <textarea
                        value={hexInput}
                        onChange={(e) => onHexChange(e.target.value)}
                        disabled={isSimulating}
                        placeholder="0x..."
                        rows={4}
                        className="w-full p-4 rounded-xl border font-mono text-xs resize-none focus:outline-none transition-all"
                        style={{
                            background: "rgba(6, 6, 12, 0.8)",
                            borderColor: hexInput ? "rgba(0, 240, 255, 0.3)" : "var(--color-dark-border)",
                            color: "var(--color-cyber-cyan)",
                            caretColor: "var(--color-cyber-cyan)",
                        }}
                    />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                    <button
                        onClick={onSimulate}
                        disabled={!hexInput || isSimulating || isAwaitingPayment}
                        className="btn-glow flex items-center gap-2 flex-1 justify-center relative overflow-hidden"
                    >
                        {isAwaitingPayment ? (
                            <>
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                >
                                    <Activity className="w-5 h-5 text-[var(--color-cyber-magenta)]" />
                                </motion.div>
                                <span className="neon-magenta font-bold">Cüzdandan Ödeme Bekleniyor...</span>
                            </>
                        ) : isSimulating ? (
                            <>
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                >
                                    <Activity className="w-5 h-5" />
                                </motion.div>
                                Taranıyor...
                            </>
                        ) : (
                            <>
                                <Play className="w-5 h-5" />
                                Taramayı Başlat (0.1 MON)
                            </>
                        )}
                    </button>
                </div>
            </div>
        </motion.section>
    );
}

// Small helper — re-export Activity for the spinner
function Activity(props: React.SVGProps<SVGSVGElement> & { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <circle cx="12" cy="12" r="10" />
        </svg>
    );
}
