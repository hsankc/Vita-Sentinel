import { Metadata } from 'next';
import AuraApp from './AuraApp';

export const metadata: Metadata = {
  title: 'Vita Sentinel | Monad Transaction Firewall',
  description: 'AI-powered transaction security layer. Don\'t just sign. Understand. Simulate. Protect.',
};

export default function Page() {
  return (
    <main className="min-h-screen pb-20">
      {/* We extract the interactive client part to a separate component to keep metadata working in a Server Component layout */}
      <AuraApp />
    </main>
  );
}
