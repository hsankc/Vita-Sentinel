"use client";

import { useSimulation } from "../hooks/useSimulation";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import TransactionInput from "../components/TransactionInput";
import ScanTerminal from "../components/ScanTerminal";
import AIAgent from "../components/AIAgent";
import VerdictBanner from "../components/VerdictBanner";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function AuraApp() {
    const { state, setHexInput, setTargetContract, setValue, startSimulation, reset } = useSimulation();

    const isSimulating = state.phase !== "IDLE" && state.phase !== "COMPLETE";
    const showResults = state.phase !== "IDLE";
    const showReset = state.phase === "VERDICT" || state.phase === "COMPLETE";

    return (
        <>
            <Header />

            {state.phase === "IDLE" && (
                <HeroSection onTryDemo={() => document.getElementById("input-section")?.scrollIntoView({ behavior: "smooth" })} />
            )}

            <AnimatePresence>
                {!showResults && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                        transition={{ duration: 0.5 }}
                    >
                        {!showResults && <div className="h-10" /> /* Spacer if no hero */}

                        <TransactionInput
                            hexInput={state.hexInput}
                            targetContract={state.targetContract}
                            value={state.value}
                            onHexChange={setHexInput}
                            onTargetContractChange={setTargetContract}
                            onValueChange={setValue}
                            onSimulate={startSimulation}
                            isSimulating={isSimulating}
                            isAwaitingPayment={state.isAwaitingPayment}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {state.error && (
                <div className="max-w-4xl mx-auto px-4 mb-8">
                    <div className="p-4 rounded-xl border border-[var(--color-danger-red)] bg-[rgba(255,34,85,0.1)] text-[var(--color-danger-red)] flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                        <p className="text-sm font-medium">{state.error}</p>
                    </div>
                </div>
            )}

            {/* Main Simulation Layout */}
            {showResults && (
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-7xl mx-auto px-4"
                >
                    {/* Target Contract Info */}
                    <div className="mb-4 flex items-center justify-between p-4 rounded-xl border border-[var(--color-dark-border)] bg-[rgba(13,13,24,0.5)]">
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                            <div className="flex gap-2 items-center">
                                <span className="text-xs uppercase tracking-wider text-[var(--color-dark-text)]">Hedef Kontrat:</span>
                                <span className="text-sm font-mono text-[var(--color-cyber-cyan)]">{state.targetContract || "Bilinmiyor"}</span>
                            </div>
                            {state.scenario && state.scenario.functionCalled && (
                                <div className="flex gap-2 items-center hidden sm:flex">
                                    <span className="text-xs uppercase tracking-wider text-[var(--color-dark-text)]">Fonksiyon:</span>
                                    <span className="text-sm font-mono text-[var(--color-cyber-magenta)]">{state.scenario.functionCalled}</span>
                                </div>
                            )}
                        </div>

                        {/* Yeni Tarama Button */}
                        {showReset && (
                            <button
                                onClick={reset}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg border font-bold uppercase tracking-wider text-xs transition-all hover:border-[var(--color-cyber-cyan)]"
                                style={{
                                    borderColor: "var(--color-dark-border)",
                                    color: "var(--color-light-text)",
                                    background: "rgba(13, 13, 24, 0.5)",
                                }}
                            >
                                <RotateCcw className="w-4 h-4" />
                                <span className="hidden sm:inline">Yeni Tarama</span>
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[500px]">
                        {/* Left Column: AI Agent */}
                        <AIAgent
                            isVisible={true}
                            phase={state.phase}
                            lines={state.visibleAnalysisLines}
                            isTyping={state.isTyping}
                            scenario={state.scenario}
                        />

                        {/* Right Column: Scan Terminal */}
                        <ScanTerminal
                            isVisible={true}
                            checks={state.visibleChecks}
                            progress={state.scanProgress}
                        />
                    </div>

                    {/* Bottom Row: Verdict Banner */}
                    <VerdictBanner
                        isVisible={true}
                        phase={state.phase}
                        scenario={state.scenario}
                    />
                </motion.div>
            )}
        </>
    );
}
