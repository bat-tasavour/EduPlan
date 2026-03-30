'use client';

import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button-variants';
import { useAuthStore } from '@/store/authStore';
import { cn } from '@/lib/utils';

export function LandingHeader() {
  const { isAuthenticated } = useAuthStore();

  return (
    <header className="px-6 lg:px-12 h-20 flex items-center border-b border-slate-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
      <Link className="flex items-center justify-center gap-2 group" href="/">
        <div className="bg-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
          <GraduationCap className="h-6 w-6 text-white" />
        </div>
        <span className="font-black text-2xl tracking-tighter text-slate-900 uppercase italic">EduPlan</span>
      </Link>
      <nav className="ml-auto flex gap-8 items-center">
        <Link className="text-sm font-bold text-slate-500 hover:text-primary transition-colors hidden md:block" href="/about">
          Methodology
        </Link>
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <Link 
              href="/dashboard" 
              className={cn(buttonVariants({ className: "rounded-xl font-black px-6" }))}
            >
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="text-sm font-bold text-slate-900 px-4 py-2 hover:bg-slate-50 rounded-xl transition-colors">
                Sign In
              </Link>
              <Link href="/register" className={cn(buttonVariants({ className: "rounded-xl font-black px-6" }))}>
                Get Started
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
