'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Receipt, 
  TrendingUp, 
  Baby, 
  LogOut, 
  GraduationCap,
  Settings,
  Menu,
  X,
  User as UserIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/store/authStore';
import { useState } from 'react';

const sidebarItems = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Expenses', href: '/dashboard/expenses', icon: Receipt },
  { name: 'Forecasting', href: '/dashboard/forecasting', icon: TrendingUp },
  { name: 'Children', href: '/dashboard/children', icon: Baby },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50/50">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white border-r border-slate-200/60 sticky top-0 h-screen transition-all duration-300">
        <div className="p-8">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="bg-primary rounded-2xl p-2.5 shadow-lg shadow-primary/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
              <GraduationCap className="h-7 w-7 text-white" />
            </div>
            <span className="font-black text-2xl tracking-tighter text-slate-900 italic">EduPlan</span>
          </Link>
        </div>

        <nav className="flex-1 px-6 space-y-2 mt-4">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 px-4">Main Menu</p>
          {sidebarItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300 group relative overflow-hidden",
                  isActive 
                    ? "bg-primary text-white shadow-xl shadow-primary/25 translate-x-1" 
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <item.icon className={cn("h-5 w-5 transition-transform duration-300 group-hover:scale-110", isActive ? "text-white" : "text-slate-400 group-hover:text-slate-900")} />
                {item.name}
                {isActive && (
                  <span className="absolute right-0 top-0 h-full w-1.5 bg-white/20 rounded-l-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="p-6 mt-auto">
          <Link 
            href="/dashboard/settings"
            className="block bg-slate-900 rounded-[2rem] p-6 mb-6 shadow-2xl relative overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="absolute -right-4 -top-4 h-24 w-24 bg-primary/20 rounded-full blur-2xl group-hover:bg-primary/30 transition-all duration-500" />
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Settings</p>
            <div className="flex items-center gap-3 relative z-10">
              <div className="h-11 w-11 rounded-2xl bg-gradient-to-tr from-primary to-indigo-400 flex items-center justify-center text-white font-black shadow-lg border-2 border-white/10">
                {user?.name?.[0] || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-black text-white truncate leading-tight">{user?.name}</p>
                <p className="text-[10px] text-slate-400 truncate font-bold">{user?.email}</p>
              </div>
            </div>
          </Link>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-slate-500 hover:text-rose-500 hover:bg-rose-50 rounded-2xl h-12 px-4 transition-all duration-300 font-bold group"
            onClick={() => logout()}
          >
            <LogOut className="mr-3 h-5 w-5 group-hover:-translate-x-1 transition-transform" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 w-72 bg-white z-50 lg:hidden transition-transform duration-500 ease-in-out flex flex-col",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-8 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-3" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="bg-primary rounded-xl p-2">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <span className="font-black text-xl tracking-tighter italic">EduPlan</span>
          </Link>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="h-6 w-6" />
          </Button>
        </div>
        <nav className="flex-1 px-6 space-y-2">
          {sidebarItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-4 rounded-2xl text-sm font-bold transition-all",
                pathname === item.href 
                  ? "bg-primary text-white shadow-lg shadow-primary/25" 
                  : "text-slate-500 hover:bg-slate-100"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          ))}
          <Link
            href="/dashboard/settings"
            onClick={() => setIsMobileMenuOpen(false)}
            className={cn(
              "flex items-center gap-3 px-4 py-4 rounded-2xl text-sm font-bold transition-all",
              pathname === '/dashboard/settings' 
                ? "bg-primary text-white shadow-lg shadow-primary/25" 
                : "text-slate-500 hover:bg-slate-100"
            )}
          >
            <Settings className="h-5 w-5" />
            Settings
          </Link>
        </nav>
        <div className="p-6">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-rose-500 hover:bg-rose-50 rounded-2xl h-12 font-bold"
            onClick={() => logout()}
          >
            <LogOut className="mr-3 h-5 w-5" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 lg:h-24 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 sticky top-0 z-30 px-6 lg:px-12 flex items-center justify-between transition-all">
          <div className="lg:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(true)} className="rounded-xl bg-slate-100">
              <Menu className="h-6 w-6" />
            </Button>
          </div>
          
          <div className="hidden lg:block">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em]">Dashboard</h2>
            <p className="text-lg font-black text-slate-900">Workspace</p>
          </div>

          <div className="flex items-center gap-3 lg:gap-6">
            <div className="h-10 w-px bg-slate-200 mx-1 hidden sm:block" />
            <Link 
              href="/dashboard/settings"
              className="flex items-center gap-3 cursor-pointer group transition-all"
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black text-slate-900 group-hover:text-primary transition-colors">{user?.name}</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{user?.currency}</p>
              </div>
              <div className="h-11 w-11 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-600 font-bold group-hover:border-primary/30 group-hover:bg-primary/5 transition-all shadow-sm group-hover:shadow-md">
                <UserIcon className="h-5 w-5" />
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 lg:p-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
