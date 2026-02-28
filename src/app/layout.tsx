import "./globals.css";
import { Web3Provider } from "@/providers/Web3Provider";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Vita Sentinel | Agentic Transaction Firewall",
  description:
    "AI-powered transaction security layer for the Monad ecosystem. Don't just sign. Understand. Simulate. Protect.",
  keywords: ["Monad", "blockchain", "security", "AI", "transaction", "firewall", "Web3"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="scanline-overlay grid-bg" style={{ fontFamily: "'Inter', sans-serif" }} suppressHydrationWarning>
        <Web3Provider>
          {children}
        </Web3Provider>
      </body>
    </html>
  );
}
