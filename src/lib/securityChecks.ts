export interface SecurityCheck {
    id: string;
    name: string;
    category: string;
    description: string;
    executionTimeMs: number;
}

export const SECURITY_CHECKS: SecurityCheck[] = [
    // Re-entrancy Checks
    { id: "RE-001", name: "Re-entrancy Guard Check", category: "Re-entrancy", description: "Checking for re-entrancy protection patterns", executionTimeMs: 12 },
    { id: "RE-002", name: "External Call Order", category: "Re-entrancy", description: "Verifying external calls follow CEI pattern", executionTimeMs: 8 },
    { id: "RE-003", name: "Cross-Function Re-entrancy", category: "Re-entrancy", description: "Checking cross-function reentrancy vectors", executionTimeMs: 15 },
    { id: "RE-004", name: "State Mutation After Call", category: "Re-entrancy", description: "Detecting state changes after external calls", executionTimeMs: 11 },
    { id: "RE-005", name: "Read-Only Re-entrancy", category: "Re-entrancy", description: "Scanning for view function re-entrancy", executionTimeMs: 9 },

    // Token Approval Checks
    { id: "AP-001", name: "Unlimited Approval Detection", category: "Approval", description: "Scanning for MAX_UINT256 approval amount", executionTimeMs: 6 },
    { id: "AP-002", name: "Approval Target Reputation", category: "Approval", description: "Cross-referencing approved spender address", executionTimeMs: 18 },
    { id: "AP-003", name: "Multi-Token Approval Scan", category: "Approval", description: "Checking batch approval requests", executionTimeMs: 14 },
    { id: "AP-004", name: "setApprovalForAll Detection", category: "Approval", description: "NFT collection-wide approval check", executionTimeMs: 7 },
    { id: "AP-005", name: "Permit Signature Analysis", category: "Approval", description: "EIP-2612 permit signature inspection", executionTimeMs: 10 },
    { id: "AP-006", name: "Approval Frontrunning Risk", category: "Approval", description: "Checking for approval race conditions", executionTimeMs: 13 },

    // Phishing Checks
    { id: "PH-001", name: "Known Phishing Database", category: "Phishing", description: "Checking address against phishing databases", executionTimeMs: 22 },
    { id: "PH-002", name: "Contract Similarity Analysis", category: "Phishing", description: "Comparing bytecode to known phishing contracts", executionTimeMs: 25 },
    { id: "PH-003", name: "Domain Spoofing Check", category: "Phishing", description: "Verifying contract origin domain reputation", executionTimeMs: 16 },
    { id: "PH-004", name: "Signature Spoofing Detection", category: "Phishing", description: "Detecting misleading function signatures", executionTimeMs: 19 },
    { id: "PH-005", name: "Fake Token Detection", category: "Phishing", description: "Verifying token contract authenticity", executionTimeMs: 14 },
    { id: "PH-006", name: "Social Engineering Pattern", category: "Phishing", description: "Analyzing transaction pattern for social attacks", executionTimeMs: 17 },

    // HoneyPot Checks
    { id: "HP-001", name: "Sell Restriction Analysis", category: "HoneyPot", description: "Testing if tokens can be sold after purchase", executionTimeMs: 30 },
    { id: "HP-002", name: "Transfer Lock Detection", category: "HoneyPot", description: "Checking for hidden transfer restrictions", executionTimeMs: 20 },
    { id: "HP-003", name: "Fee Manipulation Check", category: "HoneyPot", description: "Analyzing dynamic fee mechanisms", executionTimeMs: 18 },
    { id: "HP-004", name: "Ownership Renounce Verify", category: "HoneyPot", description: "Checking if ownership was genuinely renounced", executionTimeMs: 15 },
    { id: "HP-005", name: "Max Transaction Limit", category: "HoneyPot", description: "Detecting restrictive transaction limits", executionTimeMs: 12 },
    { id: "HP-006", name: "Cooldown Period Analysis", category: "HoneyPot", description: "Checking for hidden cooldown mechanisms", executionTimeMs: 11 },

    // Blacklist Checks
    { id: "BL-001", name: "Address Blacklist Check", category: "Blacklist", description: "Scanning sender against blacklists", executionTimeMs: 8 },
    { id: "BL-002", name: "OFAC Sanctions Screen", category: "Blacklist", description: "Running OFAC compliance check", executionTimeMs: 20 },
    { id: "BL-003", name: "Tornado Cash Interaction", category: "Blacklist", description: "Checking mixer protocol association", executionTimeMs: 15 },
    { id: "BL-004", name: "Contract Blacklist Function", category: "Blacklist", description: "Detecting blacklist capability in contract", executionTimeMs: 13 },

    // Flash Loan Checks
    { id: "FL-001", name: "Flash Loan Detection", category: "Flash Loan", description: "Detecting flash loan patterns in calldata", executionTimeMs: 16 },
    { id: "FL-002", name: "Price Manipulation Risk", category: "Flash Loan", description: "Checking oracle manipulation vectors", executionTimeMs: 22 },
    { id: "FL-003", name: "Atomic Arbitrage Scan", category: "Flash Loan", description: "Analyzing multi-hop arbitrage patterns", executionTimeMs: 19 },
    { id: "FL-004", name: "Liquidity Drain Pattern", category: "Flash Loan", description: "Checking for liquidity pool drain attacks", executionTimeMs: 25 },

    // Proxy & Upgradeability
    { id: "PX-001", name: "Proxy Contract Detection", category: "Proxy", description: "Detecting proxy/delegate call patterns", executionTimeMs: 10 },
    { id: "PX-002", name: "Implementation Verification", category: "Proxy", description: "Verifying proxy implementation contract", executionTimeMs: 14 },
    { id: "PX-003", name: "Upgrade Authority Check", category: "Proxy", description: "Checking who can upgrade the contract", executionTimeMs: 12 },
    { id: "PX-004", name: "Storage Collision Scan", category: "Proxy", description: "Detecting storage layout collisions", executionTimeMs: 18 },

    // Value Transfer
    { id: "VT-001", name: "ETH Drain Pattern", category: "Value Transfer", description: "Detecting native token drain patterns", executionTimeMs: 8 },
    { id: "VT-002", name: "Hidden Transfer Check", category: "Value Transfer", description: "Scanning for concealed token transfers", executionTimeMs: 14 },
    { id: "VT-003", name: "Slippage Analysis", category: "Value Transfer", description: "Calculating expected vs actual output", executionTimeMs: 20 },
    { id: "VT-004", name: "MEV Sandwich Risk", category: "Value Transfer", description: "Evaluating sandwich attack vulnerability", executionTimeMs: 16 },
    { id: "VT-005", name: "Dust Attack Check", category: "Value Transfer", description: "Detecting dust token attack patterns", executionTimeMs: 7 },

    // Access Control
    { id: "AC-001", name: "Owner Privilege Scan", category: "Access Control", description: "Checking owner-only function abuse risk", executionTimeMs: 11 },
    { id: "AC-002", name: "Role-Based Access Check", category: "Access Control", description: "Verifying role-based access control", executionTimeMs: 13 },
    { id: "AC-003", name: "Emergency Stop Analysis", category: "Access Control", description: "Checking pause/unpause mechanisms", executionTimeMs: 9 },
    { id: "AC-004", name: "Multi-Sig Requirement", category: "Access Control", description: "Verifying multi-signature requirements", executionTimeMs: 15 },

    // Gas & Execution
    { id: "GS-001", name: "Gas Bomb Detection", category: "Gas", description: "Checking for excessive gas consumption patterns", executionTimeMs: 10 },
    { id: "GS-002", name: "Out-of-Gas Exploit", category: "Gas", description: "Detecting out-of-gas exploitation vectors", executionTimeMs: 12 },
    { id: "GS-003", name: "Block Gas Limit DoS", category: "Gas", description: "Checking for gas limit denial of service", executionTimeMs: 8 },

    // Arithmetic
    { id: "AR-001", name: "Integer Overflow Check", category: "Arithmetic", description: "Scanning for overflow/underflow risks", executionTimeMs: 6 },
    { id: "AR-002", name: "Division by Zero Guard", category: "Arithmetic", description: "Checking division operations", executionTimeMs: 5 },
    { id: "AR-003", name: "Rounding Error Analysis", category: "Arithmetic", description: "Detecting precision loss in calculations", executionTimeMs: 9 },

    // Signature & EIP
    { id: "SG-001", name: "EIP-712 Structure Verify", category: "Signature", description: "Verifying typed data signature structure", executionTimeMs: 11 },
    { id: "SG-002", name: "Replay Protection Check", category: "Signature", description: "Checking nonce-based replay protection", executionTimeMs: 8 },
    { id: "SG-003", name: "Signature Malleability", category: "Signature", description: "Detecting signature malleability vectors", executionTimeMs: 14 },
    { id: "SG-004", name: "Chain ID Verification", category: "Signature", description: "Verifying correct chain ID in signature", executionTimeMs: 6 },

    // Contract Quality
    { id: "CQ-001", name: "Source Code Verification", category: "Contract Quality", description: "Checking if source code is verified", executionTimeMs: 20 },
    { id: "CQ-002", name: "Audit Report Check", category: "Contract Quality", description: "Searching for audit reports", executionTimeMs: 18 },
    { id: "CQ-003", name: "Contract Age Analysis", category: "Contract Quality", description: "Analyzing contract deployment age", executionTimeMs: 10 },
    { id: "CQ-004", name: "Transaction History Scan", category: "Contract Quality", description: "Reviewing contract interaction history", executionTimeMs: 22 },
    { id: "CQ-005", name: "TVL & Liquidity Check", category: "Contract Quality", description: "Verifying total value locked metrics", executionTimeMs: 16 },

    // Monad-Specific
    { id: "MN-001", name: "Monad Parallel Safety", category: "Monad", description: "Verifying parallel execution compatibility", executionTimeMs: 8 },
    { id: "MN-002", name: "State Access Pattern", category: "Monad", description: "Analyzing optimistic execution state access", executionTimeMs: 12 },
    { id: "MN-003", name: "MonadBFT Finality Check", category: "Monad", description: "Verifying transaction finality guarantees", executionTimeMs: 7 },
    { id: "MN-004", name: "Delayed Execution Check", category: "Monad", description: "Checking for delayed execution edge cases", executionTimeMs: 10 },

    // Token Standard
    { id: "TS-001", name: "ERC-20 Compliance", category: "Token Standard", description: "Verifying ERC-20 standard compliance", executionTimeMs: 9 },
    { id: "TS-002", name: "ERC-721 Compliance", category: "Token Standard", description: "Verifying ERC-721 standard compliance", executionTimeMs: 11 },
    { id: "TS-003", name: "ERC-1155 Compliance", category: "Token Standard", description: "Verifying ERC-1155 standard compliance", executionTimeMs: 10 },
    { id: "TS-004", name: "Return Value Check", category: "Token Standard", description: "Checking for missing return values", executionTimeMs: 7 },

    // External Dependencies
    { id: "ED-001", name: "Oracle Dependency Check", category: "External", description: "Analyzing price oracle dependencies", executionTimeMs: 15 },
    { id: "ED-002", name: "External Contract Risk", category: "External", description: "Evaluating external contract call risks", executionTimeMs: 18 },
    { id: "ED-003", name: "Centralization Risk", category: "External", description: "Checking for centralized control points", executionTimeMs: 12 },

    // Advanced Protocol
    { id: "PR-001", name: "Governance Attack Risk", category: "Protocol", description: "Evaluating governance manipulation risk", executionTimeMs: 20 },
    { id: "PR-002", name: "Time Lock Analysis", category: "Protocol", description: "Checking time lock delay adequacy", executionTimeMs: 14 },
    { id: "PR-003", name: "Upgrade Delay Verification", category: "Protocol", description: "Verifying upgrade delay parameters", executionTimeMs: 11 },

    // Final Meta Checks
    { id: "MT-001", name: "Risk Score Aggregation", category: "Meta", description: "Aggregating all risk scores", executionTimeMs: 5 },
    { id: "MT-002", name: "Behavioral Pattern Match", category: "Meta", description: "Matching against known attack patterns", executionTimeMs: 16 },
    { id: "MT-003", name: "Historical Exploit Compare", category: "Meta", description: "Comparing to historical exploit database", executionTimeMs: 20 },
    { id: "MT-004", name: "Final Verdict Computation", category: "Meta", description: "Computing final security verdict", executionTimeMs: 10 },
];
