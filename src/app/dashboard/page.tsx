'use client';

import { ForecastOverview } from './components/ForecastOverview';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseModal } from './components/ExpenseModal';
import { AddChildModal } from './components/AddChildModal';
import { useAuthStore } from '@/store/authStore';

export default function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <div className="space-y-8 md:space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-sm font-black text-primary uppercase tracking-[0.2em] mb-2">Strategy Workspace</h2>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            Clear path, {user?.name?.split(' ')[0]}.
          </h1>
          <p className="text-slate-500 font-medium mt-2 max-w-md">
            Your 12-month educational investment roadmap is updated and active.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <AddChildModal />
          <ExpenseModal mode="add" />
        </div>
      </div>

      <section className="space-y-6">
        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Core Metrics</h3>
        <ForecastOverview />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Transaction Ledger</h3>
          </div>
          <ExpenseList />
        </div>
        
        <div className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Strategic Insights</h3>
            <div className="bg-white rounded-[2.5rem] border border-slate-200/60 p-8 shadow-sm group hover:shadow-xl transition-all duration-500">
              <h4 className="font-black text-slate-900 text-lg mb-6">Optimization Checklist</h4>
              <ul className="space-y-6">
                {[
                  { t: "Pre-payment advantage", d: "Early tuition often carries a 5-10% discount." },
                  { t: "Tax-exempt review", d: "Ensure all book and stationery receipts are logged." },
                  { t: "Cycle alignment", d: "Your Q3 transport costs are projected to rise." },
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="flex-shrink-0 h-6 w-6 rounded-full bg-indigo-50 text-primary flex items-center justify-center text-[10px] font-black group-hover:scale-110 transition-transform">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-bold text-slate-800 text-sm leading-tight mb-1">{item.t}</p>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-primary/40 transition-all duration-700" />
            <h4 className="font-black text-xl mb-3 relative z-10">Pure Open Source</h4>
            <p className="text-slate-400 text-sm font-medium mb-6 relative z-10 leading-relaxed">
              No hidden tiers. No "Pro" versions. EduPlan is a community asset built for financial transparency.
            </p>
            <div className="flex items-center gap-3 py-3 px-4 bg-white/5 rounded-2xl border border-white/10 w-fit relative z-10">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-300">Public Edition 1.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
