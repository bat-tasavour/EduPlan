import Link from 'next/link';
import { GraduationCap, Target, Users, Code2, CheckCircle2 } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button-variants';

import { LandingHeader } from '@/components/shared/LandingHeader';

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <LandingHeader />

      <main className="flex-1 container mx-auto py-20 px-6 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-primary text-xs font-black uppercase tracking-[0.2em] mb-8">
          The Methodology
        </div>
        <h1 className="text-5xl md:text-6xl font-black tracking-tight text-slate-900 mb-8 leading-[1.1]">
          Generic tools don't understand <span className="text-primary">academic lifecycles.</span>
        </h1>
        
        <div className="prose prose-slate max-w-none space-y-12">
          <p className="text-xl md:text-2xl text-slate-500 font-medium leading-relaxed">
            Most parents manage educational costs using general-purpose tools: spreadsheets, banking apps, or mental math. These tools are built for monthly utility bills, not the complex, multi-year investment of a child's education.
          </p>

          <div className="grid md:grid-cols-2 gap-8 my-16">
            <div className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100">
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" /> The Problem
              </h3>
              <p className="text-slate-600 font-medium">
                Academic costs aren't linear. They come in spikes—tuition at the start of terms, books in autumn, transport fees quarterly. Missing one due date causes a domino effect of financial stress.
              </p>
            </div>
            <div className="p-8 rounded-[2rem] bg-primary text-white shadow-xl shadow-primary/20">
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-indigo-200" /> Our Solution
              </h3>
              <p className="text-indigo-100 font-medium">
                EduPlan creates a "digital twin" of your academic financial commitments. We normalize spikes into a predictable 12-month forecast, giving you clarity months before a bill arrives.
              </p>
            </div>
          </div>

          <section className="space-y-8">
            <h2 className="text-3xl font-black text-slate-900">Why we built this</h2>
            <div className="space-y-6">
              <div className="flex gap-6">
                <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center">
                  <Users className="h-6 w-6 text-slate-600" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 mb-2">Built for Families</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    EduPlan is designed for multi-child households. Track individual growth cycles while maintaining a unified view of your household's educational investment.
                  </p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center">
                  <Code2 className="h-6 w-6 text-slate-600" />
                </div>
                <div>
                  <h4 className="text-xl font-black text-slate-900 mb-2">Open Source Integrity</h4>
                  <p className="text-slate-500 font-medium leading-relaxed">
                    Financial data is sacred. We believe the tools you use to manage your children's future should be transparent, verifiable, and free for the community.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-20 p-12 rounded-[3rem] bg-slate-900 text-center">
          <h3 className="text-2xl md:text-3xl font-black text-white mb-6">Ready to see your 12-month path?</h3>
          <Link href="/register" className={buttonVariants({ size: "lg", className: "h-14 px-10 rounded-2xl font-black" })}>
            Initialize Your Plan
          </Link>
        </div>
      </main>

      <footer className="border-t border-slate-100 py-12 text-center">
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">
          © 2026 EduPlan • Obviously Awesome Positioning
        </p>
      </footer>
    </div>
  );
}
