'use client';

import { useState } from 'react';
import { Target, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function BreakEvenCalculator() {
  const [fixedCosts, setFixedCosts] = useState(1000);
  const [pricePerUnit, setPricePerUnit] = useState(50);
  const [variableCostPerUnit, setVariableCostPerUnit] = useState(20);
  
  const marginPerUnit = pricePerUnit - variableCostPerUnit;
  const breakEvenUnits = marginPerUnit > 0 ? Math.ceil(fixedCosts / marginPerUnit) : 0;
  const breakEvenRevenue = breakEvenUnits * pricePerUnit;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <Target className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Business Costs</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Fixed Costs ($)</label>
                   <input type="number" value={fixedCosts} onChange={(e) => setFixedCosts(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                   <p className="text-xs text-slate-500 mt-1">Rent, Insurance, Salaries</p>
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Price Per Unit ($)</label>
                   <input type="number" value={pricePerUnit} onChange={(e) => setPricePerUnit(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Variable Cost Per Unit ($)</label>
                   <input type="number" value={variableCostPerUnit} onChange={(e) => setVariableCostPerUnit(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                   <p className="text-xs text-slate-500 mt-1">Materials, Shipping, Commission</p>
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
             <div className="relative z-10">
                <div className="text-indigo-100 text-sm font-medium uppercase tracking-wide mb-1">
                   Break-Even Point
                </div>
                <div className="text-5xl font-extrabold mb-4">
                   {breakEvenUnits.toLocaleString()} Units
                </div>
                
                <div className="text-xl opacity-90">
                   You need to sell <strong>{breakEvenUnits}</strong> units to cover your costs. This represents <strong>${breakEvenRevenue.toLocaleString()}</strong> in revenue.
                </div>
             </div>
             <Target className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-indigo-500 opacity-20 rotate-[-10deg]" />
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">What is Break-Even?</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                The break-even point is where <strong>Revenue = Total Costs</strong>. You make $0 profit, but you lose $0. Every unit sold <em>after</em> this point generates profit equal to your margin (${marginPerUnit.toFixed(2)}).
             </p>
          </div>
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
