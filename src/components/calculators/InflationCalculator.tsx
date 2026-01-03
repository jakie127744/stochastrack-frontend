'use client';

import { useState, useEffect } from 'react';
import { Percent, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function InflationCalculator() {
  const [currentAmount, setCurrentAmount] = useState(100);
  const [years, setYears] = useState(20);
  const [inflationRate, setInflationRate] = useState(3.5);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [currentAmount, years, inflationRate]);

  const calculate = () => {
    // FV = PV * (1 + r)^n
    const r = inflationRate / 100;
    const futureCost = currentAmount * Math.pow(1 + r, years);
    const purchasingPowerLoss = (1 - (currentAmount / futureCost)) * 100;

    setResult({
      futureCost,
      purchasingPowerLoss
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <Percent className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Inflation Settings</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Current Amount ($)</label>
                   <input type="number" value={currentAmount} onChange={(e) => setCurrentAmount(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Years from now</label>
                  <input type="range" min="1" max="50" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700" />
                  <div className="text-right text-sm text-slate-500">{years} Years</div>
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Avg. Inflation Rate (%)</label>
                   <input type="number" step="0.1" value={inflationRate} onChange={(e) => setInflationRate(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          {result && (
             <div className="bg-orange-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                   <div className="text-orange-100 text-sm font-medium uppercase tracking-wide mb-1">
                      Future Cost Equivalent
                   </div>
                   <div className="text-5xl font-extrabold mb-4">
                      ${result.futureCost.toLocaleString(undefined, {maximumFractionDigits: 2})}
                   </div>
                   
                   <div className="text-lg opacity-90">
                      To buy what <strong>${currentAmount}</strong> buys today, you will need <strong>${result.futureCost.toFixed(2)}</strong> in {years} years.
                   </div>
                </div>
                <Percent className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-[-10deg]" />
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">The Silent Tax</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Inflation erodes your purchasing power over time. A standard target for central banks (like the Fed) is <strong>2-3%</strong> annually.
             </p>
             <div className="flex gap-4 items-start p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-orange-700 dark:text-orange-300">
                   <strong>Tip:</strong> This is why keeping cash under your mattress is risky. You need to invest to beat inflation and maintain your wealth.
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
