"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { useSendTransaction, useAccount } from "wagmi";
import { parseEther } from "viem";
import { SimulationScenario, SimulationPhase, CheckResult } from "../lib/simulation";

export interface SimulationState {
    phase: SimulationPhase;
    scenario: SimulationScenario | null;
    visibleChecks: CheckResult[];
    visibleAnalysisLines: string[];
    scanProgress: number;
    isTyping: boolean;
    hexInput: string;
    targetContract: string;
    value: string;
    error: string | null;
    isAwaitingPayment: boolean;
}

export function useSimulation() {
    const [state, setState] = useState<SimulationState>({
        phase: "IDLE",
        scenario: null,
        visibleChecks: [],
        visibleAnalysisLines: [],
        scanProgress: 0,
        isTyping: false,
        hexInput: "",
        targetContract: "",
        value: "",
        error: null,
        isAwaitingPayment: false,
    });

    const { isConnected } = useAccount();
    const { sendTransactionAsync } = useSendTransaction();

    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const checkIndexRef = useRef(0);
    const analysisIndexRef = useRef(0);

    const cleanup = useCallback(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
    }, []);

    useEffect(() => {
        return cleanup;
    }, [cleanup]);

    const reset = useCallback(() => {
        cleanup();
        checkIndexRef.current = 0;
        analysisIndexRef.current = 0;
        setState({
            phase: "IDLE",
            scenario: null,
            visibleChecks: [],
            visibleAnalysisLines: [],
            scanProgress: 0,
            isTyping: false,
            hexInput: "",
            targetContract: "",
            value: "",
            error: null,
            isAwaitingPayment: false,
        });
    }, [cleanup]);

    const setHexInput = useCallback((val: string) => {
        setState((prev) => ({ ...prev, hexInput: val }));
    }, []);

    const setTargetContract = useCallback((val: string) => {
        setState((prev) => ({ ...prev, targetContract: val }));
    }, []);

    const setValue = useCallback((val: string) => {
        setState((prev) => ({ ...prev, value: val }));
    }, []);

    const startSimulation = useCallback(() => {
        if (!state.hexInput && !state.targetContract) {
            setState(prev => ({ ...prev, error: "Please provide a target contract or hex data" }));
            return;
        }

        cleanup();
        checkIndexRef.current = 0;
        analysisIndexRef.current = 0;

        setState((prev) => ({
            ...prev,
            error: null,
            isAwaitingPayment: true,
        }));

        const processAnalysis = () => {
            setState((prev) => ({
                ...prev,
                phase: "SCANNING",
                isAwaitingPayment: false,
                visibleChecks: [],
                visibleAnalysisLines: [],
                scanProgress: 0,
                isTyping: false,
            }));
        };

        const runSimulationEngine = (scenario: SimulationScenario) => {
            setState((prev) => ({ ...prev, scenario }));
            // Phase 1: Stream security checks
            const totalChecks = scenario.checkResults.length;
            const checksPerBatch = 3; // Simulate parallel execution by showing 3 at a time
            const scanInterval = 60; // ms between batches

            intervalRef.current = setInterval(() => {
                checkIndexRef.current += checksPerBatch;
                const currentIndex = checkIndexRef.current;

                if (currentIndex >= totalChecks) {
                    if (intervalRef.current) clearInterval(intervalRef.current);

                    setState((prev) => ({
                        ...prev,
                        visibleChecks: scenario.checkResults,
                        scanProgress: 100,
                    }));

                    // Transition to ANALYZING after a short pause
                    timeoutRef.current = setTimeout(() => {
                        setState((prev) => ({ ...prev, phase: "ANALYZING", isTyping: true }));

                        // Phase 2: Type out AI analysis
                        const totalLines = scenario.aiAnalysis.length;
                        let lineIndex = 0;

                        intervalRef.current = setInterval(() => {
                            lineIndex++;
                            if (lineIndex >= totalLines) {
                                if (intervalRef.current) clearInterval(intervalRef.current);

                                setState((prev) => ({
                                    ...prev,
                                    visibleAnalysisLines: scenario.aiAnalysis,
                                    isTyping: false,
                                }));

                                // Phase 3: Show verdict
                                timeoutRef.current = setTimeout(() => {
                                    setState((prev) => ({ ...prev, phase: "VERDICT" }));

                                    // Phase 4: Complete
                                    timeoutRef.current = setTimeout(() => {
                                        setState((prev) => ({ ...prev, phase: "COMPLETE" }));
                                    }, 1500);
                                }, 800);
                            } else {
                                setState((prev) => ({
                                    ...prev,
                                    visibleAnalysisLines: scenario.aiAnalysis.slice(0, lineIndex),
                                }));
                            }
                        }, 120);
                    }, 600);
                } else {
                    setState((prev) => ({
                        ...prev,
                        visibleChecks: scenario.checkResults.slice(0, currentIndex),
                        scanProgress: Math.round((currentIndex / totalChecks) * 100),
                    }));
                }
            }, scanInterval);
        };

        // Payment Logic
        const initiatePaymentAndScan = async () => {
            if (!isConnected) {
                setState(prev => ({ ...prev, error: "Lütfen önce cüzdanınızı bağlayın.", isAwaitingPayment: false }));
                return;
            }

            try {
                // Request 0.1 MON payment to the user's specified address
                const txHash = await sendTransactionAsync({
                    to: "0x864EdC950468f3d1e1F103fd13DaD7D79dcD8b0C",
                    value: parseEther("0.1"),
                });

                // Call API
                const res = await fetch("/api/analyze", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        hexData: state.hexInput,
                        targetContract: state.targetContract,
                        value: state.value
                    })
                });

                const data = await res.json();
                if (!res.ok) throw new Error(data.error || "Analysis failed");

                // Success - start the UI engine
                processAnalysis();
                runSimulationEngine(data);

            } catch (err: any) {
                console.error(err);
                if (err.message?.includes("User rejected") || err.name === "UserRejectedRequestError" || err.message?.includes("User denied transaction signature")) {
                    setState(prev => ({ ...prev, error: "Ödeme işlemi kullanıcı tarafından reddedildi.", isAwaitingPayment: false }));
                } else {
                    setState(prev => ({
                        ...prev,
                        error: "Ödeme sırasında bir hata oluştu veya yetersiz bakiye: " + err.message,
                        isAwaitingPayment: false
                    }));
                }
            }
        };

        initiatePaymentAndScan();
    }, [state.hexInput, state.targetContract, state.value, cleanup, isConnected, sendTransactionAsync]);

    return {
        state,
        startSimulation,
        reset,
        setHexInput,
        setTargetContract,
        setValue,
    };
}
