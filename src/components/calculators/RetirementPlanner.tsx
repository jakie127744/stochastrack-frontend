'use client';

import { useState, useEffect } from 'react';
import { TrendingUp, HelpCircle, Briefcase, AlertCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function RetirementPlanner() {
  const [currentAge, setCurrentAge] = useState(30);
  const [retireAge, setRetireAge] = useState(65);
  const [currentSavings, setCurrentSavings] = useState(50000);
  const [monthlyContribution, setMonthlyContribution] = useState(1000);
  const [expectedReturn, setExpectedReturn] = useState(7);
  const [withdrawalRate, setWithdrawalRate] = useState(4);
  const [annualSpend, setAnnualSpend] = useState(60000); // Target annual spend in retirement

  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [currentAge, retireAge, currentSavings, monthlyContribution, expectedReturn, withdrawalRate, annualSpend]);

  const calculate = () => {
    const yearsToGrow = retireAge - currentAge;
    const r = expectedReturn / 100 / 12;
    const n = yearsToGrow * 12;

    // Future Value of Current Savings
    const fvCurrent = currentSavings * Math.pow(1 + r, n);
    
    // Future Value of Contributions
    let fvContrib = 0;
    if (r > 0) {
      fvContrib = monthlyContribution * (Math.pow(1 + r, n) - 1) / r;
    } else {
      fvContrib = monthlyContribution * n;
    }

    const totalNestEgg = fvCurrent + fvContrib;
    
    // Safe Withdrawal Amount per Year
    const safeAnnualIncome = totalNestEgg * (withdrawalRate / 100);
    const monthlyIncome = safeAnnualIncome / 12;

    const gap = safeAnnualIncome - annualSpend;
    const percentOfGoal = (safeAnnualIncome / annualSpend) * 100;

    setResult({
      nestEgg: totalNestEgg,
      monthlyIncome,
      safeAnnualIncome,
      gap,
      percentOfGoal,
      yearsToGrow
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <Briefcase className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Retirement Plan</h2>
             </div>
             <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Current Age</label>
                      <input type="number" value={currentAge} onChange={(e) => setCurrentAge(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                   </div>
                   <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-2">Retire Age</label>
                      <input type="number" value={retireAge} onChange={(e) => setRetireAge(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                   </div>
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Current Savings ($)</label>
                   <input type="number" value={currentSavings} onChange={(e) => setCurrentSavings(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Monthly Contribution ($)</label>
                   <input type="number" value={monthlyContribution} onChange={(e) => setMonthlyContribution(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Target Annual Spend in Retirement ($)</label>
                  <input type="number" value={annualSpend} onChange={(e) => setAnnualSpend(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 mb-4">Assumptions (%)</h3>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="block text-xs text-slate-500 mb-1">Exp. Return</label>
                          <input type="number" value={expectedReturn} onChange={(e) => setExpectedReturn(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white text-sm" />
                       </div>
                       <div>
                          <label className="block text-xs text-slate-500 mb-1">Withdrawal Rate</label>
                          <input type="number" value={withdrawalRate} onChange={(e) => setWithdrawalRate(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white text-sm" />
                       </div>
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
             <div className={`rounded-2xl p-8 text-white shadow-lg relative overflow-hidden transition-colors ${result.gap >= 0 ? 'bg-blue-600' : 'bg-amber-600'}`}>
                <div className="relative z-10">
                   <div className="text-white/80 text-sm font-medium uppercase tracking-wide mb-1">
                      Projected Nest Egg at Age {retireAge}
                   </div>
                   <div className="text-5xl font-extrabold mb-4">
                      ${result.nestEgg.toLocaleString(undefined, {maximumFractionDigits: 0})}
                   </div>
                   
                   <div className="mb-6">
                      <div className="text-white/90 text-lg flex items-center gap-2">
                         Supports <span className="font-bold text-white">${result.safeAnnualIncome.toLocaleString(undefined, {maximumFractionDigits: 0})}</span> / year
                      </div>
                      <div className="text-sm opacity-75 mt-1">
                         Based on your {withdrawalRate}% withdrawal rule
                      </div>
                   </div>

                   <div className="p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/10">
                      <div className="flex items-center gap-3">
                         {result.gap >= 0 ? (
                           <div className="bg-green-400 text-green-900 font-bold p-2 px-3 rounded text-xs uppercase">On Track</div>
                         ) : (
                           <div className="bg-red-400 text-red-900 font-bold p-2 px-3 rounded text-xs uppercase">Shortfall</div>
                         )}
                         <div className="text-sm">
                            {result.gap >= 0 
                               ? `You have a surplus of $${result.gap.toLocaleString(undefined, {maximumFractionDigits: 0})} per year!`
                               : `You need $${Math.abs(result.gap).toLocaleString(undefined, {maximumFractionDigits: 0})} more per year to meet your goal.`
                            }
                         </div>
                      </div>
                   </div>
                </div>
                <Briefcase className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-[-10deg]" />
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Are you retirement ready?</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                The <span className="font-semibold text-blue-600">4% Rule</span> suggests you can withdraw 4% of your portfolio annually (adjusted for inflation) without running out of money for 30 years.
             </p>
             <div className="flex gap-4 items-start p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-700 dark:text-blue-300">
                   <strong>Tip:</strong> If you are falling short, try increasing your contributions by just 10% or working 1-2 years longer. The power of compounding at the end is massive!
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
