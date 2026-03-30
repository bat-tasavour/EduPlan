import Link from 'next/link';
import { buttonVariants } from '@/components/ui/button-variants';
import { cn } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { GraduationCap, Zap, ShieldCheck, LineChart, CheckCircle2, ArrowRight } from 'lucide-react';

import { LandingHeader } from '@/components/shared/LandingHeader';

export default function LandingPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="flex flex-col min-h-screen bg-white selection:bg-primary/10 selection:text-primary font-sans">
      <LandingHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 lg:py-32 bg-[radial-gradient(45%_45%_at_50%_50%,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white">
          <div className="container px-6 md:px-12 mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.2em] mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Zap className="h-3 w-3 fill-primary" /> Specialized for Academic Cycles
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter text-slate-900 mb-8 leading-[0.85] animate-in fade-in slide-in-from-bottom-8 duration-1000">
              Stop guessing. <br />
              <span className="text-primary italic">Own your education</span> <br />
              investments.
            </h1>
            <p className="mx-auto max-w-[700px] text-slate-500 md:text-xl lg:text-2xl font-medium mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
              Generic spreadsheets and banking apps aren't built for the academic lifecycle. EduPlan provides absolute clarity on tuition, hidden costs, and multi-child forecasting.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
              <Link href="/register" className={buttonVariants({ size: "lg", className: "h-16 px-10 rounded-2xl text-lg font-black shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all" })}>
                Start Planning Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="/about" className={buttonVariants({ variant: "outline", size: "lg", className: "h-16 px-10 rounded-2xl text-lg font-bold border-slate-200" })}>
                See the Methodology
              </Link>
            </div>
          </div>
        </section>

        {/* Positioning Section: The "Why" */}
        <section className="w-full py-24 bg-slate-950 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/10 blur-[120px] rounded-full" />
          <div className="container px-6 md:px-12 mx-auto relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-8 leading-tight">
                  Why generic financial tools <span className="text-primary italic">fail parents.</span>
                </h2>
                <p className="text-slate-400 text-lg mb-12 font-medium leading-relaxed">
                  Most parents track education costs in their heads or on messy sticky notes. EduPlan solves the specific problems of the academic investment:
                </p>
                <ul className="space-y-6">
                  {[
                    { t: "Hidden Recurring Costs", d: "Books, transport, and uniforms aren't outliers—they're the plan." },
                    { t: "Multi-Child Complexity", d: "Managing different school cycles and payment tiers simultaneously." },
                    { t: "The 'Surprise' Tuition Bill", d: "Forecast exactly what you owe 6 months before it hits your bank." }
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="flex-shrink-0 h-6 w-6 rounded-full bg-primary/20 text-primary flex items-center justify-center mt-1">
                        <CheckCircle2 className="h-4 w-4" />
                      </div>
                      <div>
                        <h4 className="font-bold text-white mb-1">{item.t}</h4>
                        <p className="text-slate-500 text-sm font-medium">{item.d}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="bg-slate-900 border border-slate-800 p-8 rounded-[3rem] shadow-2xl">
                  <div className="space-y-6">
                    <div className="h-4 w-1/2 bg-slate-800 rounded-full animate-pulse" />
                    <div className="h-20 w-full bg-primary/5 border border-primary/10 rounded-2xl" />
                    <div className="grid grid-cols-2 gap-4">
                      <div className="h-24 bg-slate-800/50 rounded-2xl border border-slate-800" />
                      <div className="h-24 bg-slate-800/50 rounded-2xl border border-slate-800" />
                    </div>
                    <div className="h-32 w-full bg-slate-800/50 rounded-2xl border border-slate-800" />
                  </div>
                </div>
                <div className="absolute -bottom-6 -left-6 bg-primary p-6 rounded-3xl shadow-xl rotate-3">
                  <LineChart className="h-12 w-12 text-white" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features as Capabilities */}
        <section className="w-full py-32 bg-white">
          <div className="container px-6 md:px-12 mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-slate-900 mb-6 leading-tight">Designed for clarity.</h2>
              <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">
                Built specifically for the academic financial lifecycle. No fluff, just absolute visibility.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                { 
                  icon: LineChart, 
                  title: "Smart Forecasting", 
                  desc: "Our engine projects your total 12-month commitment based on historical academic cycles." 
                },
                { 
                  icon: ShieldCheck, 
                  title: "Privacy First", 
                  desc: "Your child's financial data is isolated, encrypted, and never sold. Open source integrity." 
                },
                { 
                  icon: GraduationCap, 
                  title: "Entity Management", 
                  desc: "Track expenses child-by-child. See individual impact and total household investment." 
                }
              ].map((f, i) => (
                <Card key={i} className="border-none bg-slate-50 rounded-[3rem] p-10 hover:bg-indigo-50/50 transition-all duration-500 group">
                  <div className="p-5 rounded-3xl bg-white shadow-sm w-fit mb-8 group-hover:scale-110 transition-transform duration-500">
                    <f.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900 mb-4">{f.title}</h3>
                  <p className="text-slate-500 font-medium leading-relaxed">{f.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="w-full py-20 bg-slate-50">
          <div className="container px-6 md:px-12 mx-auto">
            <div className="bg-primary rounded-[4rem] p-12 lg:p-24 text-center text-white relative overflow-hidden shadow-[0_40px_100px_-15px_rgba(79,70,229,0.3)]">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/20 to-transparent" />
              <h2 className="text-4xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-8 relative z-10 leading-[0.85]">
                Start your 12-month <br />
                plan in 60 seconds.
              </h2>
              <p className="text-indigo-100 text-xl md:text-2xl font-bold mb-12 max-w-2xl mx-auto relative z-10 leading-relaxed">
                Join thousands of parents who have eliminated academic financial anxiety. 100% Free & Open Source.
              </p>
              <div className="relative z-10">
                <Link
                  href="/register"
                  className={cn(
                    buttonVariants({
                      variant: "cta",
                      size: "lg",
                      className: "h-20 px-16 rounded-[2rem] text-2xl font-black shadow-2xl border-none transition-all hover:scale-105 active:scale-95",
                    })
                  )}
                  style={{ color: "black" }}
                >
                  Initialize Workspace
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-16 border-t border-slate-100 bg-white">
        <div className="container px-6 md:px-12 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-2">
                <div className="bg-primary p-1 rounded-md">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <span className="font-black text-xl tracking-tighter uppercase italic">EduPlan</span>
              </div>
              <p className="text-sm font-bold text-slate-400 text-center md:text-left">
                © {currentYear} EduPlan. Built for the community. <br className="md:hidden" />
                <span className="hidden md:inline"> · </span>
                Designed & Developed by <a href="https://syedtasavour.me" className="text-slate-900 hover:text-primary transition-colors underline underline-offset-4 decoration-slate-200">Syed Tasavour</a>
              </p>
            </div>
            <nav className="flex flex-wrap justify-center gap-8 md:gap-12">
              <Link className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors" href="/about">About</Link>
              <Link className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors" href="/terms">Terms</Link>
              <Link className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors" href="/privacy">Privacy</Link>
              <a className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-primary transition-colors" href="https://github.com/bat-tasavour/EduPlan">GitHub</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
