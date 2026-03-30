import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

import { LandingHeader } from '@/components/shared/LandingHeader';

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <LandingHeader />
      <main className="flex-1 container mx-auto py-20 px-6 max-w-3xl">

        <h1 className="text-5xl font-black tracking-tight text-slate-900 mb-4">Privacy Doctrine</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-12 text-primary">Zero-sale data commitment</p>
        
        <div className="prose prose-slate max-w-none space-y-12">
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">1. No Monetization</h2>
            <p className="text-slate-600 font-medium leading-relaxed text-lg italic">
              "We do not sell your personal or financial data. Period."
            </p>
            <p className="text-slate-600 font-medium mt-4">
              EduPlan's mission is financial clarity for parents, not data arbitrage. Your children's educational data is sacred.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">2. Targeted Collection</h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              We only collect what is strictly necessary to run the forecasting engine: your name, email, and the transaction details you provide. No background trackers, no social scraping.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">3. Verifiable Infrastructure</h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              As an open-source project, our data handling logic is public. Anyone can audit how we store and process information, ensuring we live up to our "privacy-first" doctrine.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">4. Full Control</h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              You have the right to export or delete your entire workspace at any time. When you delete your account, your data is scrubbed from our active databases.
            </p>
          </section>
        </div>
      </main>
      <footer className="border-t border-slate-100 py-12 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">
        Verifiable Integrity. Open Source Ethics.
      </footer>
    </div>
  );
}
