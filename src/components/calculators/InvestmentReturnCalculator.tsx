'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function InvestmentReturnCalculator() {
  const [initialAmount, setInitialAmount] = useState(10000);
  const [monthlyContribution, setMonthlyContribution] = useState(500);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(20);
  const [compoundingFreq, setCompoundingFreq] = useState(12); // Monthly default
  
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [initialAmount, monthlyContribution, rate, years, compoundingFreq]);

  const calculate = () => {
    const r = rate / 100;
    const n = compoundingFreq;
    const t = years;
    
    // Future Value of Principal: P * (1 + r/n)^(nt)
    const fvPrincipal = initialAmount * Math.pow(1 + r/n, n*t);
    
    // Future Value of Series: PMT * ((1 + r/n)^(nt) - 1) / (r/n)
    // Note: This assumes contribution matches compounding frequency for simplicity in this general calc
    // or we adjust if monthly payment with annual compounding etc. 
    // Standard calc: Monthly contributions, Monthly compounding.
    const fvContrib = monthlyContribution * (Math.pow(1 + r/12, 12*t) - 1) / (r/12);
    
    const total = fvPrincipal + fvContrib;
    const totalContributed = initialAmount + (monthlyContribution * 12 * t);
    const totalInterest = total - totalContributed;

    setResult({
      total,
      totalContributed,
      totalInterest,
      roi: (totalInterest / totalContributed) * 100
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <TrendingUp className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Investment Details</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Starting Amount ($)</label>
                   <input type="number" value={initialAmount} onChange={(e) => setInitialAmount(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Monthly Contribution ($)</label>
                   <input type="number" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Annual Return (%)</label>
                   <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Time Horizon (Years)</label>
                   <input type="number" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          {result && (
             <div className="bg-blue-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                   <div className="text-blue-100 text-sm font-medium uppercase tracking-wide mb-1">
                      Projected Total Value
                   </div>
                   <div className="text-5xl font-extrabold mb-4">
                      ${result.total.toLocaleString(undefined, {maximumFractionDigits: 0})}
                   </div>
                   
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm opacity-90 border-t border-white/20 pt-6">
                      <div>
                         <div className="text-blue-200 mb-1">Principal Invested</div>
                         <div className="font-bold text-xl">${result.totalContributed.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                      </div>
                      <div>
                         <div className="text-blue-200 mb-1">Interest Earned</div>
                         <div className="font-bold text-xl text-green-300">+${result.totalInterest.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                      </div>
                      <div>
                         <div className="text-blue-200 mb-1">Total ROI</div>
                         <div className="font-bold text-xl text-yellow-300">{result.roi.toFixed(1)}%</div>
                      </div>
                   </div>
                </div>
                <TrendingUp className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-blue-500 opacity-20 rotate-[-10deg]" />
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Why Calculate ROI?</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Understanding your <strong>Return on Investment (ROI)</strong> helps you compare different asset classes. For example, the S&P 500 historically returns about 10% on average, while high-yield savings accounts might offer 4-5%.
             </p>
             
             <h4 className="text-md font-semibold text-slate-800 dark:text-white mb-2">Key Drivers of Wealth:</h4>
             <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 mb-4 space-y-1">
                <li><strong>Contributions:</strong> How much you save (User controlled).</li>
                <li><strong>Rate:</strong> The market return (Market controlled).</li>
                <li><strong>Time:</strong> Duration of investment (User controlled).</li>
             </ul>

             <div className="flex gap-4 items-start p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-700 dark:text-blue-300">
                   <strong>Pro Tip:</strong> Maximizing tax-advantaged accounts like IRAs and 401(k)s can significantly boost your effective return by lowering your tax drag.
                </div>
             </div>
          </div>
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
