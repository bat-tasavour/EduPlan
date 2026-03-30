'use client';

import { useForecastStore } from '@/store/forecastStore';
import { useAuthStore } from '@/store/authStore';
import { getCurrencySymbol } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Info } from 'lucide-react';

export default function ForecastingPage() {
  const { user } = useAuthStore();
  const { forecast } = useForecastStore();
  const symbol = getCurrencySymbol(user?.currency);

  if (!forecast) return <div className="text-center py-20 text-slate-500 font-medium italic">Loading forecast data...</div>;

  return (
    <div className="space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">Education Forecasting</h1>
        <p className="text-sm md:text-base text-slate-500 mt-1">Predictions based on your current education-related spending.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <Card className="rounded-2xl md:rounded-[32px] border-slate-200 shadow-sm overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center gap-4 bg-slate-50/50 pb-6">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold">Annual Breakdown</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            {Object.entries(forecast.categoryBreakdown).map(([category, amount]) => (
              <div key={category} className="space-y-2">
                <div className="flex justify-between items-end">
                  <span className="text-sm font-bold text-slate-700 capitalize">{category}</span>
                  <span className="text-lg font-black text-slate-900">{symbol}{amount.toLocaleString()}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary rounded-full transition-all duration-1000" 
                    style={{ width: `${(amount / (forecast.totalYearly || 1)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="rounded-2xl md:rounded-[32px] border-slate-200 shadow-sm overflow-hidden bg-white">
          <CardHeader className="flex flex-row items-center gap-4 bg-slate-50/50 pb-6">
            <div className="p-3 rounded-2xl bg-blue-50 text-blue-600">
              <Info className="h-6 w-6" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold">Insights & Predictions</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            <div className="p-5 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-lg">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Projected 12-Month Total</h4>
              <p className="text-4xl font-black text-white">{symbol}{forecast.totalYearly.toLocaleString()}</p>
              <p className="text-[10px] text-slate-500 mt-2 font-medium">Auto-calculated based on current frequency and amount</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-3xl bg-emerald-50 border border-emerald-100/50">
                <h4 className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">Monthly Burn</h4>
                <p className="text-xl font-black text-emerald-700">{symbol}{forecast.monthlyAverage.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
              </div>
              <div className="p-5 rounded-3xl bg-amber-50 border border-amber-100/50">
                <h4 className="text-[10px] font-bold text-amber-600 uppercase tracking-widest mb-1">Unpaid Dues</h4>
                <p className="text-xl font-black text-amber-700">{symbol}{forecast.upcomingDues.toLocaleString()}</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50">
              <p className="text-xs text-slate-500 italic leading-relaxed text-center">
                "Consistent tracking leads to better financial foresight. Review these numbers term-wise for maximum accuracy."
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
