import { SECURITY_CHECKS } from "./securityChecks";

export type SimulationPhase = "IDLE" | "SCANNING" | "ANALYZING" | "VERDICT" | "COMPLETE";

export interface BalanceChange {
    token: string;
    symbol: string;
    before: string;
    after: string;
    delta: string;
    isLoss: boolean;
}

export interface CheckResult {
    checkId: string;
    name: string;
    category: string;
    passed: boolean;
    detail: string;
    executionTimeMs: number;
}

export interface SimulationScenario {
    id: string;
    label: string;
    description: string;
    hexData: string;
    targetContract: string;
    contractName: string;
    functionCalled: string;
    checkResults: CheckResult[];
    aiAnalysis: string[];
    riskScore: number;
    verdict: "SECURE" | "DANGEROUS";
    balanceChanges: BalanceChange[];
    summary: string;
}

function generateCheckResults(failedIds: string[]): CheckResult[] {
    return SECURITY_CHECKS.map((check) => {
        const passed = !failedIds.includes(check.id);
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

export const DEMO_SCENARIOS: SimulationScenario[] = [
    {
        id: "safe-swap",
        label: "✅ Safe Transaction (DEX Swap)",
        description: "Legitimate MON → USDC swap on MonadSwap DEX",
        hexData:
            "0x38ed1739000000000000000000000000000000000000000000000000016345785d8a000000000000000000000000000000000000000000000000000000000000009896800000000000000000000000000000000000000000000000000000000000000080000000000000000000000000d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8091a2b3c4d0000000000000000000000000000000000000000000000000000000067f1a2b00000000000000000000000000000000000000000000000000000000000000002000000000000000000000000c02aaa39b223fe8d0a0e5c4f27ead9083c756cc200000000000000000000000042069abcdef1234567890abcdef1234567890abc",
        targetContract: "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D",
        contractName: "MonadSwap Router v2",
        functionCalled: "swapExactTokensForTokens(uint256,uint256,address[],address,uint256)",
        checkResults: generateCheckResults([]),
        aiAnalysis: [
            "🔍 Transaction Analysis Complete",
            "",
            "This transaction is a standard token swap on MonadSwap DEX, a well-known and audited decentralized exchange on Monad.",
            "",
            "📋 Transaction Breakdown:",
            "• Function: swapExactTokensForTokens",
            "• Swapping: 0.1 MON → USDC",
            "• Minimum Expected: ~10.00 USDC",
            "• Slippage Tolerance: 0.5%",
            "• Deadline: Valid (within 20 minutes)",
            "",
            "✅ Security Assessment:",
            "• Contract is verified and audited (CertiK + Trail of Bits)",
            "• No unlimited approvals requested",
            "• Slippage protection is reasonable",
            "• Target contract has $45M TVL on Monad",
            "• No phishing patterns detected",
            "• All 88 security checks passed",
            "",
            "💡 Recommendation: This transaction is safe to proceed. The swap parameters are reasonable and the contract is trustworthy.",
        ],
        riskScore: 5,
        verdict: "SECURE",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "2.4000", delta: "-0.1000", isLoss: true },
            { token: "USD Coin", symbol: "USDC", before: "150.00", after: "160.00", delta: "+10.00", isLoss: false },
        ],
        summary: "Safe DEX swap on a verified and audited contract. All security checks passed.",
    },
    {
        id: "dangerous-drainer",
        label: "🚨 Dangerous Transaction (Drainer)",
        description: "Phishing contract disguised as NFT mint",
        hexData:
            "0x095ea7b3000000000000000000000000dead1337c0de4bad5eed000000000000000000000000000000000000000000000000000000000000ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
        targetContract: "0xDeAD1337c0DE4BAd5EED00000000000000000000",
        contractName: "Unknown Contract (Unverified)",
        functionCalled: "approve(address,uint256)",
        checkResults: generateCheckResults([
            "AP-001", "AP-002", "AP-004",
            "PH-001", "PH-002", "PH-004", "PH-005", "PH-006",
            "HP-001", "HP-002",
            "BL-001",
            "VT-001", "VT-002",
            "CQ-001", "CQ-003", "CQ-004", "CQ-005",
            "ED-003",
            "MT-002", "MT-003",
        ]),
        aiAnalysis: [
            "🚨 CRITICAL THREAT DETECTED",
            "",
            "Kanka, bu işlem SON DERECE TEHLİKELİ! Bu kontrat senin tüm tokenlerine erişim izni istiyor!",
            "",
            "🔴 Kritik Bulgular:",
            "• UNLIMITED APPROVAL — Kontrat, cüzdanındaki TÜM tokenleri harcama izni istiyor (MAX_UINT256)",
            "• UNVERIFIED CONTRACT — Kontrat kaynak kodu doğrulanmamış. Meşru projeler her zaman doğrulanır.",
            "• PHISHING DATABASE MATCH — Bu adres bilinen phishing veritabanlarında eşleşme veriyor!",
            "• DRAINER PATTERN — Bytecode analizi bilinen wallet drainer kalıplarıyla uyuşuyor",
            "• CONTRACT AGE: 2 saat — Yepyeni kontrat, güven oluşturmamış",
            "• ZERO TRANSACTIONS — Hiçbir gerçek kullanıcı bu kontratla etkileşime girmemiş",
            "",
            "📊 Simülasyon Sonucu:",
            "• Bu işlemi onaylarsan, saldırgan cüzdanındaki TÜM MON ve diğer tokenleri çalabilir",
            "• Tahmini kayıp: 2.5 MON (~$250) + tüm ERC-20 tokenler",
            "",
            "⛔ TAVSİYE: SAKIN ONAYLAMA! Bu klasik bir 'approve' phishing saldırısı.",
            "İmzaladığın anda saldırgan transferFrom() ile tüm varlıklarını çekebilir.",
        ],
        riskScore: 97,
        verdict: "DANGEROUS",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "0.0000", delta: "-2.5000", isLoss: true },
            { token: "USD Coin", symbol: "USDC", before: "150.00", after: "0.00", delta: "-150.00", isLoss: true },
            { token: "Monad NFT #420", symbol: "MNFT", before: "1", after: "0", delta: "-1", isLoss: true },
        ],
        summary: "CRITICAL: Phishing contract requesting unlimited token approval. Wallet drainer pattern detected.",
    },
    {
        id: "safe-nft-mint",
        label: "✅ Safe Transaction (NFT Mint)",
        description: "Minting 1 MonadPunk NFT from verified contract",
        hexData:
            "0xa0712d680000000000000000000000000000000000000000000000000000000000000001",
        targetContract: "0x8F54728BcEdF0EceCD10e6E4fb42C3e5ea160759",
        contractName: "MonadPunks NFT",
        functionCalled: "mint(uint256)",
        checkResults: generateCheckResults([]),
        aiAnalysis: [
            "🔍 Transaction Analysis Complete",
            "",
            "This transaction is a standard NFT minting function call on the verified MonadPunks collection.",
            "",
            "📋 Transaction Breakdown:",
            "• Function: mint(uint256)",
            "• Amount: 1 NFT",
            "• Cost: 0.05 MON",
            "",
            "✅ Security Assessment:",
            "• Contract is verified and has been active for 45 days",
            "• No suspicious permissions requested",
            "• Code does not contain any hidden fees or freeze functions",
            "• All 88 parallel security checks passed",
            "",
            "💡 Recommendation: This transaction is safe to proceed. It's a standard and safe NFT mint.",
        ],
        riskScore: 2,
        verdict: "SECURE",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "2.4450", delta: "-0.0550", isLoss: true }, // includes gas
            { token: "MonadPunks", symbol: "PUNK", before: "0", after: "1", delta: "+1", isLoss: false },
        ],
        summary: "Safe NFT minting transaction on a verified contract. Expected loss of 0.05 MON.",
    },
    {
        id: "dangerous-honeypot",
        label: "🚨 Dangerous Transaction (HoneyPot)",
        description: "Buying a token that cannot be sold",
        hexData:
            "0x421c43aa0000000000000000000000000000000000000000000000000000000000000100",
        targetContract: "0xD19F8a5528BAab8a61B48a0abC5528BbA19F5Ea2",
        contractName: "SuperElonShiba (Unverified)",
        functionCalled: "buyTokens()",
        checkResults: generateCheckResults([
            "HP-001", "HP-003", "HP-004", "CQ-001", "CQ-002", "CQ-003", "ED-003"
        ]),
        aiAnalysis: [
            "🚨 HIGH RISK DETECTED: HONEYPOT",
            "",
            "Bu tokeni alırsan, bir daha asla SATAMAYACAKSIN!",
            "",
            "🔴 Kritik Bulgular:",
            "• SELL RESTRICTION (100% Tax) — Kontratın satış fonksiyonunda %100 komisyon var.",
            "• HONEYPOT PATTERN — Aynı bytecode daha önce 14 farklı honeypot scam'inde kullanılmış.",
            "• FAKE RENOUNCE — Kontrat sahibi (owner) yetkilerini devretmiş (renounce) gibi gösteriyor ama gizli bir admin cüzdanı hala transferleri durdurabiliyor.",
            "• UNVERIFIED — Kontrat kaynak kodu doğrulanmamış.",
            "",
            "📊 Simülasyon Sonucu:",
            "• Tokenleri alacaksın ama cüzdanında kilitli kalacak.",
            "• Yatırdığın paranın tamamını kaybedeceksin.",
            "",
            "⛔ TAVSİYE: KESİNLİKLE ONAYLAMA! Bu tipik bir HoneyPot (bal küpü) dolandırıcılığıdır.",
        ],
        riskScore: 92,
        verdict: "DANGEROUS",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "1.5000", delta: "-1.0000", isLoss: true },
            { token: "SuperElonShiba", symbol: "SES", before: "0.00", after: "1000000.00", delta: "+1,000,000.00", isLoss: true }, // marked as loss because it's worthless
        ],
        summary: "HIGH RISK: Buying a honeypot token. You will not be able to sell these tokens.",
    },
    {
        id: "safe-staking",
        label: "✅ Safe Transaction (Staking Deposit)",
        description: "Depositing MON into Liquid Staking Protocol",
        hexData:
            "0xd0e30db00000000000000000000000000000000000000000000000000de0b6b3a7640000",
        targetContract: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f90ab",
        contractName: "LiquidMonad Staking Pool",
        functionCalled: "deposit()",
        checkResults: generateCheckResults([]),
        aiAnalysis: [
            "🔍 Transaction Analysis Complete",
            "",
            "This transaction deposits MON into the official LiquidMonad staking pool to receive stMON.",
            "",
            "📋 Transaction Breakdown:",
            "• Function: deposit()",
            "• Depositing: 1.0 MON",
            "• Receiving: ~0.98 stMON (stMON appreciates in value against MON)",
            "",
            "✅ Security Assessment:",
            "• Protocol has been audited by multiple top-tier firms",
            "• Contract has been active for over 6 months with $120M TVL",
            "• No suspicious upgradeability patterns detected",
            "• MonadBFT finality checks passed",
            "",
            "💡 Recommendation: This transaction is safe. It's a standard interaction with a trusted DeFi protocol.",
        ],
        riskScore: 3,
        verdict: "SECURE",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "1.5000", delta: "-1.0000", isLoss: true },
            { token: "Staked Monad", symbol: "stMON", before: "0.0000", after: "0.9821", delta: "+0.9821", isLoss: false },
        ],
        summary: "Safe staking deposit into a verified and highly trusted protocol.",
    },
    {
        id: "dangerous-fake-airdrop",
        label: "🚨 Dangerous Transaction (Fake Airdrop)",
        description: "Claiming a fake airdrop that grants approvals",
        hexData:
            "0x4e71d92d0000000000000000000000009facd85ed067b8cb2d385fb913ba8ed89e02316e",
        targetContract: "0xBadc0ded00000000000000000000000000000000",
        contractName: "ClaimAirdrop (Spoofed)",
        functionCalled: "claim(address)",
        checkResults: generateCheckResults([
            "PH-001", "PH-003", "PH-004", "PH-006", "AC-001", "CQ-001", "CQ-004"
        ]),
        aiAnalysis: [
            "🚨 CRITICAL: FAKE AIRDROP SCAM",
            "",
            "Bedava PEYNİR sadece fare kapanında olur kanka!",
            "",
            "🔴 Kritik Bulgular:",
            "• SIGNATURE SPOOFING — Bu fonksiyon `claim()` gibi görünüyor ama arka planda aslında `setApprovalForAll()` çalıştırıyor.",
            "• PHISHING CAMPAIGN — Bu kontrat şu an aktif olarak X (Twitter) üzerinden botlarla tanıtılan bir oltalama kampanyasına ait.",
            "• DOMAIN MISMATCH — Geldiğin web sitesi (monad-airdrop-claim.com) resmi Monad sitesi DEĞİL.",
            "",
            "📊 Simülasyon Sonucu:",
            "• Onaylarsan sana hiçbir airdrop gelmeyecek.",
            "• Cüzdanındaki değerli NFT'leri ele geçirecekler.",
            "",
            "⛔ TAVSİYE: UZAK DUR! Seni kandırarak token harcama yetkisi almaya çalışıyorlar.",
        ],
        riskScore: 95,
        verdict: "DANGEROUS",
        balanceChanges: [
            { token: "Staked Monad", symbol: "stMON", before: "0.9821", after: "0.0000", delta: "-0.9821", isLoss: true },
            { token: "MonadPunks", symbol: "PUNK", before: "1", after: "0", delta: "-1", isLoss: true },
        ],
        summary: "CRITICAL RISK: Fake airdrop attempting to steal assets via hidden approval requests.",
    },
    {
        id: "safe-revoke",
        label: "✅ Safe Transaction (Revoke Approval)",
        description: "Revoking token spending approval from a DApp",
        hexData:
            "0x095ea7b3000000000000000000000000d19f8a5528baab8a61b48a0abc5528bba19f5ea20000000000000000000000000000000000000000000000000000000000000000",
        targetContract: "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
        contractName: "USDC Token",
        functionCalled: "approve(address,uint256)",
        checkResults: generateCheckResults([]),
        aiAnalysis: [
            "🔍 Transaction Analysis Complete",
            "",
            "This transaction revokes a previous token spending approval by setting the allowance to 0.",
            "",
            "📋 Transaction Breakdown:",
            "• Function: approve(address, 0)",
            "• Target: USDC Token Contract",
            "• Spender: 0xD19F...5Ea2",
            "• New Allowance: 0",
            "",
            "✅ Security Assessment:",
            "• This is a standard security hygiene action to protect your funds",
            "• No value is being transferred out of your wallet",
            "• Contract is the legitimate, verified USDC token",
            "",
            "💡 Recommendation: This transaction is 100% safe to proceed. It actually increases your wallet security.",
        ],
        riskScore: 0,
        verdict: "SECURE",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "2.4998", delta: "-0.0002", isLoss: true }, // Only gas fee
        ],
        summary: "Safe security transaction. Revoking token approval to increase wallet safety.",
    },
    {
        id: "dangerous-flash-loan",
        label: "🚨 Dangerous Transaction (Flash Loan Arb)",
        description: "Executing atomic arbitrage with a flash loan (MEV)",
        hexData:
            "0xab9c4b5d00000000000000000000000000000000000000000000000000000000000000200000000000000000000000000000000000000000000000000000000000000002000000000000000000000000a1b2c3d4e5f60000000000000000000000000000",
        targetContract: "0xF12A0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
        contractName: "FlashArbBot V2",
        functionCalled: "executeArbitrage(bytes)",
        checkResults: generateCheckResults([
            "FL-001", "FL-002", "FL-003", "VT-004", "GS-001", "MT-002"
        ]),
        aiAnalysis: [
            "🚨 HIGH RISK: COMPLEX MEV TRANSACTION",
            "",
            "Bu karmaşık bir flash-loan arbitraj işlemi ve sonucu garantili DEĞİL.",
            "",
            "🔴 Kritik Bulgular:",
            "• MEV SANDWICH RISK — Bu işlem flashbots üzerinden gitmiyor, public mempool'da kolayca sandviç saldırısına uğrayabilir.",
            "• GAS BOMB — İşlem çok fazla state değişimi yapıyor. Monad paralel mimarisinde bile out-of-gas (gaz yetersizliği) ihtimali çok yüksek.",
            "• SLIPPAGE RISK — Rota 3 farklı DEX üzerinden geçiyor. İlk işlemdeki %0.01'lik bir fiyat kayması tüm arbitrajın başarısız olmasına ve sadece gas ücreti ödemene neden olabilir.",
            "",
            "📊 Simülasyon Sonucu:",
            "• Arbitraj başarılı olursa: +15 USDC",
            "• Arbitraj başarısız olursa (revert): -0.4 MON (gas ücreti kaybı)",
            "",
            "⛔ TAVSİYE: Eğer MEV bot operatörü değilsen ve ne yaptığını İYİ BİLMİYORSAN bu işlemi onaylama.",
        ],
        riskScore: 78,
        verdict: "DANGEROUS",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "2.1000", delta: "-0.4000", isLoss: true }, // Huge gas loss if reverts
        ],
        summary: "HIGH RISK MEV TRANSACTION: High probability of failure due to slippage or sandwich attacks resulting in significant gas loss.",
    },
    {
        id: "safe-vote",
        label: "✅ Safe Transaction (DAO Voting)",
        description: "Casting a governance vote on Monad DAO",
        hexData:
            "0x15373e3d00000000000000000000000000000000000000000000000000000000000000420000000000000000000000000000000000000000000000000000000000000001",
        targetContract: "0xDA00000000000000000000000000000000000000",
        contractName: "Monad DAO Governor",
        functionCalled: "castVote(uint256,uint8)",
        checkResults: generateCheckResults([]),
        aiAnalysis: [
            "🔍 Transaction Analysis Complete",
            "",
            "This transaction casts a governance vote on the official Monad DAO platform.",
            "",
            "📋 Transaction Breakdown:",
            "• Function: castVote()",
            "• Proposal ID: #66",
            "• Support: Yes (1)",
            "",
            "✅ Security Assessment:",
            "• Uses official governance contracts",
            "• No value transfer involved (only minimal gas fee)",
            "• Does not approve any token spending",
            "",
            "💡 Recommendation: Safe to proceed. Go ahead and participate in governance!",
        ],
        riskScore: 1,
        verdict: "SECURE",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "2.4996", delta: "-0.0004", isLoss: true }, // Only gas fee
        ],
        summary: "Safe DAO governance voting transaction.",
    },
    {
        id: "safe-proxy-upgrade",
        label: "✅ Safe Transaction (Proxy Upgrade)",
        description: "Upgrading MonadLend Protocol Implementation",
        hexData:
            "0x3659cfe6000000000000000000000000a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8091a",
        targetContract: "0xFE5560C7EBC446A310c8De8FbeA202758f80B0ED",
        contractName: "MonadLend Proxy",
        functionCalled: "upgradeTo(address)",
        checkResults: generateCheckResults([]),
        aiAnalysis: [
            "🔍 Transaction Analysis Complete",
            "",
            "This transaction upgrades the implementation contract of the MonadLend protocol.",
            "",
            "📋 Transaction Breakdown:",
            "• Function: upgradeTo(address)",
            "• New Implementation: 0xA1B2...091A",
            "• Caller: Protocol Admin Multisig",
            "",
            "✅ Security Assessment:",
            "• You are calling this from the authorized Admin Multisig address",
            "• The TimeLock delay (48 hours) has successfully passed",
            "• The new implementation contract has been verified and audited",
            "• No storage collisions detected between old and new state variables",
            "",
            "💡 Recommendation: Safe to proceed. This is a standard protocol upgrade performed by the recognized admin.",
        ],
        riskScore: 4,
        verdict: "SECURE",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "2.4980", delta: "-0.0020", isLoss: true }, // Only gas fee
        ],
        summary: "Safe administrative transaction. Upgrading the proxy implementation.",
    },
    {
        id: "dangerous-fake-admin",
        label: "🚨 Dangerous Transaction (Fake Admin Rescue)",
        description: "Scammer pretending to be Support asking to 'rescue' tokens",
        hexData:
            "0xba004cf6000000000000000000000000deadc0de00000000000000000000000000000000",
        targetContract: "0x1234567890123456789012345678901234567890",
        contractName: "RescueHelper (Spoofed)",
        functionCalled: "rescueFunds(address)",
        checkResults: generateCheckResults([
            "AC-001", "AC-002", "PH-001", "PH-002", "PH-006", "VT-001", "VT-002", "CQ-001", "MT-002"
        ]),
        aiAnalysis: [
            "🚨 CRITICAL: SOCIAL ENGINEERING SCAM",
            "",
            "Seninle konuşan kişi Discord/Telegram destek ekibi DEĞİL!",
            "",
            "🔴 Kritik Bulgular:",
            "• FAKE ADMIN — Kontrat sana 'kurtarma' işlemi yapacağını söylüyor ama aslında arka planda `transferFrom` fonksiyonunu tetikleyecek şekilde tasarlanmış.",
            "• SOCIAL ENGINEERING — Bu işlem tam olarak sahte 'Müşteri Hizmetleri' (Support) dolandırıcılarının kullandığı 'RescueWallet' taktiklerine uyuyor.",
            "• HIDDEN TRANSFER — İşlem onaylandığında sadece seçtiğin tokenler değil, diğer değerli tokenlerin de gizlice aynı cisme yollanacak.",
            "• BLACKLISTED — Hedef adres çalınmış fonlarla bağlantısı sebebiyle kara listede.",
            "",
            "📊 Simülasyon Sonucu:",
            "• Bu 'kurtarma' işlemini yaparsan paranı kurtaramazsın, aksine kalan her şeyi kendi ellerinle dolandırıcıya yollarsın.",
            "",
            "⛔ TAVSİYE: KESİNLİKLE ONAYLAMA! Konuştuğun kişiyi hemen engelle ve şikayet et.",
        ],
        riskScore: 99,
        verdict: "DANGEROUS",
        balanceChanges: [
            { token: "Monad", symbol: "MON", before: "2.5000", after: "0.0000", delta: "-2.5000", isLoss: true },
            { token: "USD Coin", symbol: "USDC", before: "150.00", after: "0.00", delta: "-150.00", isLoss: true },
            { token: "Staked Monad", symbol: "stMON", before: "0.9821", after: "0.0000", delta: "-0.9821", isLoss: true },
        ],
        summary: "CRITICAL RISK: Social engineering attack. The 'rescue' contract is actually a drainer designed to steal all remaining assets.",
    }
];

export function getScenarioById(id: string): SimulationScenario | undefined {
    return DEMO_SCENARIOS.find((s) => s.id === id);
}
