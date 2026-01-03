'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';
import { CalculatorGuide } from './CalculatorGuide';

export function CompoundInterest() {
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(10);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [principal, rate, years, monthlyContribution]);

  const calculate = () => {
    const r = rate / 100;
    const n = 12;
    const t = years;
    const fv_principal = principal * Math.pow(1 + r/n, n*t);
    const fv_contributions = monthlyContribution * (Math.pow(1 + r/n, n*t) - 1) / (r/n);
    const total = fv_principal + fv_contributions;
    const totalContributed = principal + (monthlyContribution * 12 * years);
    
    setResult({
      total: total,
      contributed: totalContributed,
      interest: total - totalContributed
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       {/* Inputs */}
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <TrendingUp className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Growth Settings</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Principal ($)</label>
                   <input type="number" value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Monthly Contribution ($)</label>
                   <input type="number" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Annual Rate (%)</label>
                   <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Time Horizon: {years} Years</label>
                   <input type="range" min="1" max="50" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700" />
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       {/* Results */}
       <div className="xl:col-span-2 space-y-6">
          {result && (
             <div className="bg-blue-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                   <div className="text-blue-100 text-sm font-medium uppercase tracking-wide mb-1">In {years} years, you could have</div>
                   <div className="text-5xl font-extrabold mb-4">
                      ${result.total.toLocaleString(undefined, {maximumFractionDigits: 0})}
                   </div>
                   <div className="grid grid-cols-2 gap-8 text-sm opacity-90">
                      <div>
                         <div className="text-blue-200 mb-1">Total Contributed</div>
                         <div className="font-bold text-xl">${result.contributed.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                      </div>
                      <div>
                         <div className="text-blue-200 mb-1">Interest Earned</div>
                         <div className="font-bold text-xl text-green-300">+${result.interest.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                      </div>
                   </div>
                </div>
                <TrendingUp className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-blue-500 opacity-20 rotate-[-10deg]" />
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Power of Compounding</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Compound interest is the interest on your interest. In the example above, precise and consistent monthly contributions of <strong>${monthlyContribution}</strong> grow exponentially.
             </p>
             <div className="flex gap-4 items-start p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                   <strong>Tip:</strong> Time is your best friend. Start early!
                </p>
             </div>
          </div>
          
          <CalculatorGuide tips={[
            {
              title: "The Rule of 72",
              description: "A quick way to estimate how long it takes to double your money. Divide 72 by your annual interest rate. For example, at 7% return, money doubles in roughly 10 years (72 / 7 ≈ 10.2)."
            },
            {
              title: "Start Early",
              description: "The most powerful variable in compound interest is time. Starting 10 years earlier can mean hundreds of thousands more at retirement, even with smaller contributions."
            },
            {
              title: "Consistency Beats Timing",
              description: "Regular monthly contributions (Dollar Cost Averaging) smooth out market volatility and remove the stress of trying to time the market perfectly."
            },
            {
              title: "Tax-Advantaged Growth",
              description: "Use 401(k)s and IRAs to let your money compound tax-free or tax-deferred. A 7% return in a taxable account is effectively ~5% after taxes for high earners."
            }
          ]} />
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
