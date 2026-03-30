'use client';

import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useForecastStore } from '@/store/forecastStore';
import { useExpenseStore } from '@/store/expenseStore';
import { useAuthStore } from '@/store/authStore';
import { getCurrencySymbol } from '@/lib/utils';
import { IndianRupee, Calendar, TrendingUp, AlertCircle, DollarSign, Euro, PoundSterling, JapaneseYen } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: any;
  variant: 'indigo' | 'blue' | 'amber' | 'emerald';
}

function StatCard({ title, value, subtitle, icon: Icon, variant }: StatCardProps) {
  const variants = {
    indigo: "bg-indigo-500/10 text-indigo-600 border-indigo-100",
    blue: "bg-blue-500/10 text-blue-600 border-blue-100",
    amber: "bg-amber-500/10 text-amber-600 border-amber-100",
    emerald: "bg-emerald-500/10 text-emerald-600 border-emerald-100",
  };

  return (
    <Card className="border-slate-200/60 shadow-sm rounded-[2rem] overflow-hidden group hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 bg-white">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{title}</CardTitle>
        <div className={cn("p-2.5 rounded-2xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3", variants[variant])}>
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-black text-slate-900 mb-1 tracking-tighter">{value}</div>
        <p className="text-[11px] text-slate-500 font-bold flex items-center gap-1.5">
          <span className={cn("h-1.5 w-1.5 rounded-full animate-pulse", 
            variant === 'indigo' ? "bg-indigo-400" : 
            variant === 'blue' ? "bg-blue-400" : 
            variant === 'amber' ? "bg-amber-400" : "bg-emerald-400"
          )} />
          {subtitle}
        </p>
      </CardContent>
    </Card>
  );
}

export function ForecastOverview() {
  const { user } = useAuthStore();
  const { expenses } = useExpenseStore();
  const { forecast, calculateForecast } = useForecastStore();
  const symbol = getCurrencySymbol(user?.currency);

  useEffect(() => {
    calculateForecast();
  }, [expenses, calculateForecast]);

  if (!forecast) return null;

  const getCurrencyIcon = () => {
    switch (user?.currency) {
      case 'USD': return DollarSign;
      case 'EUR': return Euro;
      case 'GBP': return PoundSterling;
      case 'JPY': return JapaneseYen;
      default: return IndianRupee;
    }
  };

  const CurrencyIcon = getCurrencyIcon();

  return (
    <div className="grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard 
        title="Annual Projection" 
        value={`${symbol}${forecast.totalYearly.toLocaleString()}`}
        subtitle="12-month commitment"
        icon={CurrencyIcon}
        variant="indigo"
      />
      <StatCard 
        title="Monthly Average" 
        value={`${symbol}${forecast.monthlyAverage.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
        subtitle="Current burn rate"
        icon={TrendingUp}
        variant="blue"
      />
      <StatCard 
        title="Pending Dues" 
        value={`${symbol}${forecast.upcomingDues.toLocaleString()}`}
        subtitle="Awaiting clearance"
        icon={Calendar}
        variant="amber"
      />
      <StatCard 
        title="Top Expense" 
        value={Object.entries(forecast.categoryBreakdown).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
        subtitle="Highest focus area"
        icon={AlertCircle}
        variant="emerald"
      />
    </div>
  );
}
