import Link from 'next/link';
import { GraduationCap } from 'lucide-react';

import { LandingHeader } from '@/components/shared/LandingHeader';

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <LandingHeader />
      <main className="flex-1 container mx-auto py-20 px-6 max-w-3xl">
        <h1 className="text-5xl font-black tracking-tight text-slate-900 mb-4">Terms of Trust</h1>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-12 text-primary">Last major update: March 2026</p>
        
        <div className="prose prose-slate max-w-none space-y-12">
          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">1. The "As-Is" Agreement</h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              EduPlan is an open-source forecasting tool. While we strive for absolute accuracy in our engines, all financial decisions remain your responsibility. We provide the clarity; you provide the execution.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">2. Ownership of Data</h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              Your financial data is yours. You grant EduPlan the technical right to host and process this data solely for the purpose of providing your workspace. We have no interest in your data beyond helping you plan.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">3. Account Integrity</h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              You are responsible for securing your access credentials. Since EduPlan handles sensitive educational investment data, we recommend using strong, unique passwords.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 mb-4">4. Community Standards</h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              As a community-driven project, we expect users to utilize the platform for its intended purpose: planning for the next generation's future.
            </p>
          </section>
        </div>
      </main>
      <footer className="border-t border-slate-100 py-12 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">
        Built for parents, by the community.
      </footer>
    </div>
  );
}
