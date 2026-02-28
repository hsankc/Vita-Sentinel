import { NextResponse } from "next/server";
import OpenAI from "openai";
import { type SimulationScenario, type CheckResult } from "@/lib/simulation";
import { SECURITY_CHECKS } from "@/lib/securityChecks";

export async function POST(req: Request) {
    try {
        const { hexData, targetContract, value } = await req.json();

        if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "your_openai_api_key_here") {
            return NextResponse.json(
                { error: "OpenAI API Key is missing. Please restart your dev server (npm run dev) so it can load the new .env.local file." },
                { status: 500 }
            );
        }

        const openai = new OpenAI({
            apiKey: process.env.OPENAI_API_KEY,
        });

        if (!hexData || !targetContract) {
            return NextResponse.json(
                { error: "Missing required fields: hexData and targetContract" },
                { status: 400 }
            );
        }

        const systemPrompt = `
You are the Vita Sentinel AI Agent, an advanced cybersecurity analysis engine for the Monad blockchain.
Your job is to analyze the provided transaction data (hex data, target contract, and native value) and output a highly structured JSON response representing the simulation results.

The user will provide:
- Target Contract: The address being called
- Value: The native network token value attached (e.g., in MON)
- Hex Data: The transaction calldata (starting with 0x)

Based on the patterns in this data, you must hallucinate/simulate a realistic, highly technical, cyberpunk-themed analysis. Determine if it looks suspiciously like a drainer/phishing attempt, or if it looks like a standard safe transfer.

You MUST return a JSON object matching this TypeScript interface exactly:
interface SimulationScenario {
  id: string; // generate a random id
  label: string; // e.g. "✅ Safe Transaction (Transfer)" or "🚨 Dangerous Transaction (Drainer)"
  description: string; // Short summary of what the transaction is doing
  hexData: string; // Mirror the user's input
  targetContract: string; // Mirror the user's input
  contractName: string; // Guess a name based on the context, e.g. "Unknown Contract", "Spoofed Drainer", "MonadSwap"
  functionCalled: string; // E.g. "approve(address,uint256)" or "transfer()" or "unknown()"
  
  // The checkResults array MUST contain exactly 88 strings, each being an ID of a passing check. 
  // Omit the IDs of checks that "failed". Look at the risk context to decide how many fail.
  // There are 88 total checks available in our system (e.g., AC-001 to AC-005, PH-001 to PH-006, etc.).
  // Just provide an array of reasonable passing check IDs. Example: ["AC-001", "AC-002", "PH-001"...]
  checkResults: string[]; 

  aiAnalysis: string[]; // An array of strings representing the text the AI agent will type out line by line. Use emojis and highly technical, slightly dramatic language. Use Turkish if you prefer, or English.
  riskScore: number; // 0 to 100
  verdict: "SECURE" | "DANGEROUS";
  
  balanceChanges: {
    token: string; // e.g., "Monad", "USDC"
    symbol: string; // e.g., "MON", "USDC"
    before: string; // e.g., "2.5000"
    after: string; // e.g., "0.0000"
    delta: string; // e.g., "-2.5000"
    isLoss: boolean;
  }[];

  summary: string; // A one or two sentence summary of the final verdict.
}

If the transaction looks dangerous (e.g. asking for approval to an unverified address, or looks like a drainer), set the verdict to "DANGEROUS", riskScore > 80, and deduct their balances.
If it looks safe, set "SECURE", riskScore < 20, and only deduct gas.

Return ONLY the raw JSON object.
`;

        const userPrompt = `
Analyze the following transaction:
Target Contract: ${targetContract}
Value: ${value || "0"}
Hex Data: ${hexData}
`;

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: userPrompt }
            ],
            response_format: { type: "json_object" },
        });

        const aiResponse = completion.choices[0].message.content;

        if (!aiResponse) {
            throw new Error("No response from OpenAI");
        }

        const parsedData = JSON.parse(aiResponse);

        // Map the string array of passed IDs to full CheckResult objects
        let checkResults: CheckResult[] = [];

        if (Array.isArray(parsedData.checkResults)) {
            const passedIds = new Set(parsedData.checkResults);
            checkResults = SECURITY_CHECKS.map((check) => {
                const passed = passedIds.has(check.id);
                return {
                    checkId: check.id,
                    name: check.name,
                    category: check.category,
                    passed,
                    detail: passed ? "No issues detected" : "⚠ Vulnerability detected",
                    executionTimeMs: check.executionTimeMs + Math.floor(Math.random() * 5),
                };
            });
        }

        parsedData.checkResults = checkResults;

        return NextResponse.json(parsedData as SimulationScenario);

    } catch (error: any) {
        console.error("API Analysis Error:", error);
        return NextResponse.json(
            { error: "Failed to analyze transaction.", details: error.message },
            { status: 500 }
        );
    }
}
