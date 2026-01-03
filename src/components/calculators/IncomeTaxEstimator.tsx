'use client';

import { useState, useEffect } from 'react';
import { Landmark, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function IncomeTaxEstimator() {
  const [income, setIncome] = useState(75000);
  const [filingStatus, setFilingStatus] = useState<'single' | 'married'>('single');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [income, filingStatus]);

  const calculate = () => {
     let tax = 0;
     let taxable = income;
     const deduction = filingStatus === 'single' ? 14600 : 29200;
     taxable = Math.max(0, taxable - deduction);

     const brackets = filingStatus === 'single' 
        ? [ { limit: 11600, rate: 0.10 }, { limit: 47150, rate: 0.12 }, { limit: 100525, rate: 0.22 }, { limit: 191950, rate: 0.24 }, { limit: Infinity, rate: 0.32 } ]
        : [ { limit: 23200, rate: 0.10 }, { limit: 94300, rate: 0.12 }, { limit: 201050, rate: 0.22 }, { limit: 383900, rate: 0.24 }, { limit: Infinity, rate: 0.32 } ];

     let previousLimit = 0;
     for (const bracket of brackets) {
        if (taxable > previousLimit) {
           const incomeInBracket = Math.min(taxable, bracket.limit) - previousLimit;
           tax += incomeInBracket * bracket.rate;
           previousLimit = bracket.limit;
        }
     }
     
     setResult({
        tax,
        effectiveRate: (tax / income) * 100,
        netIncome: income - tax
     });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <Landmark className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Income Details</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Annual Gross Income ($)</label>
                   <input type="number" value={income} onChange={(e) => setIncome(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Filing Status</label>
                   <div className="flex gap-2">
                      <button onClick={() => setFilingStatus('single')} className={`flex-1 py-2 rounded-lg border ${filingStatus === 'single' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-slate-200 dark:border-slate-600'}`}>Single</button>
                      <button onClick={() => setFilingStatus('married')} className={`flex-1 py-2 rounded-lg border ${filingStatus === 'married' ? 'bg-blue-50 border-blue-500 text-blue-700' : 'border-slate-200 dark:border-slate-600'}`}>Married</button>
                   </div>
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          {result && (
             <div className="bg-emerald-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                   <div className="text-emerald-100 text-sm font-medium uppercase tracking-wide mb-1">Est. Annual Tax</div>
                   <div className="text-5xl font-extrabold mb-4">
                      ${result.tax.toLocaleString(undefined, {maximumFractionDigits: 0})}
                   </div>
                   <div className="grid grid-cols-2 gap-8 text-sm opacity-90">
                      <div>
                         <div className="text-emerald-200 mb-1">Effective Rate</div>
                         <div className="font-bold text-xl">{result.effectiveRate.toFixed(1)}%</div>
                      </div>
                      <div>
                         <div className="text-emerald-200 mb-1">Net Income</div>
                         <div className="font-bold text-xl text-emerald-100">${result.netIncome.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                      </div>
                   </div>
                </div>
                <Landmark className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-emerald-500 opacity-20 rotate-[-10deg]" />
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Tax Bracket Breakdown</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                This is an estimate based on 2024 brackets. The US has a <strong>progressive</strong> tax system, meaning you only pay higher rates on the income that falls into higher brackets, not your entire income.
             </p>
             <div className="flex gap-4 items-start p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                   <strong>Tip:</strong> Contributions to 401(k)s and IRAs can lower your taxable income.
                </p>
             </div>
          </div>
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
