'use client';

import { useState } from 'react';
import { ArrowRightLeft, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function OpportunityCostCalculator() {
  const [optionA, setOptionA] = useState({ name: 'Buy Coffee Daily', cost: 150, return: 0 });
  const [optionB, setOptionB] = useState({ name: 'Invest S&P 500', cost: 150, return: 8 });
  const [years, setYears] = useState(10);

  // Calc Future Value
  const calcFV = (principal: number, r: number, t: number) => {
     // Assume cost is monthly recurrent
     const monthlyRate = r / 100 / 12;
     const n = t * 12;
     if (r === 0) return principal * n;
     return principal * (Math.pow(1 + monthlyRate, n) - 1) / monthlyRate;
  };

  const fvA = calcFV(optionA.cost, optionA.return, years);
  const fvB = calcFV(optionB.cost, optionB.return, years);
  const diff = fvB - fvA;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <ArrowRightLeft className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Compare Choices</h2>
             </div>
             
             {/* Option A */}
             <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl mb-4 border border-slate-200 dark:border-slate-600">
                <div className="text-xs font-bold text-slate-400 uppercase mb-2">Option A (Spending)</div>
                <input type="text" value={optionA.name} onChange={(e) => setOptionA({...optionA, name: e.target.value})} className="w-full mb-2 bg-transparent font-medium border-b border-slate-300 dark:border-slate-500 focus:outline-none" />
                <div className="grid grid-cols-2 gap-2">
                   <div>
                      <label className="text-[10px] text-slate-500">Monthly Cost ($)</label>
                      <input type="number" value={optionA.cost} onChange={(e) => setOptionA({...optionA, cost: Number(e.target.value)})} className="w-full px-2 py-1 rounded border border-slate-300 dark:bg-slate-800 dark:border-slate-600" />
                   </div>
                   <div>
                       <label className="text-[10px] text-slate-500">Return % (0 for spending)</label>
                       <input type="number" value={optionA.return} onChange={(e) => setOptionA({...optionA, return: Number(e.target.value)})} className="w-full px-2 py-1 rounded border border-slate-300 dark:bg-slate-800 dark:border-slate-600" />
                   </div>
                </div>
             </div>

             {/* Option B */}
             <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl mb-6 border border-blue-100 dark:border-blue-900">
                <div className="text-xs font-bold text-blue-400 uppercase mb-2">Option B (Investing)</div>
                <input type="text" value={optionB.name} onChange={(e) => setOptionB({...optionB, name: e.target.value})} className="w-full mb-2 bg-transparent font-medium border-b border-blue-300 dark:border-blue-700 focus:outline-none" />
                <div className="grid grid-cols-2 gap-2">
                   <div>
                      <label className="text-[10px] text-slate-500">Monthly Amt ($)</label>
                      <input type="number" value={optionB.cost} onChange={(e) => setOptionB({...optionB, cost: Number(e.target.value)})} className="w-full px-2 py-1 rounded border border-blue-200 dark:bg-slate-800 dark:border-slate-600" />
                   </div>
                   <div>
                       <label className="text-[10px] text-slate-500">Return %</label>
                       <input type="number" value={optionB.return} onChange={(e) => setOptionB({...optionB, return: Number(e.target.value)})} className="w-full px-2 py-1 rounded border border-blue-200 dark:bg-slate-800 dark:border-slate-600" />
                   </div>
                </div>
             </div>

             <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Time Horizon (Years)</label>
                <input type="range" min="1" max="50" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700" />
                <div className="text-right text-sm text-slate-500">{years} Years</div>
             </div>

             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          <div className="bg-purple-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
             <div className="relative z-10">
                <div className="text-purple-100 text-sm font-medium uppercase tracking-wide mb-1">
                   Opportunity Cost
                </div>
                <div className="text-5xl font-extrabold mb-4">
                   ${Math.abs(diff).toLocaleString(undefined, {maximumFractionDigits: 0})}
                </div>
                
                <div className="text-xl opacity-90">
                   By choosing <strong>{diff > 0 ? optionA.name : optionB.name}</strong> instead of {diff > 0 ? optionB.name : optionA.name}, you could lose out on <strong>${Math.abs(diff).toLocaleString()}</strong> in wealth over {years} years.
                </div>
             </div>
             <ArrowRightLeft className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-purple-500 opacity-20 rotate-[-10deg]" />
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">The Real Cost of Decisions</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Opportunity cost is the potential benefit you miss out on when choosing one alternative over another. It's often "hidden" because you don't receive a bill for it, but it compounds massively over time.
             </p>
          </div>
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
