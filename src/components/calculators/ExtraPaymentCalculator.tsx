'use client';

import { useState, useEffect } from 'react';
import { DollarSign, HelpCircle, TrendingDown } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function ExtraPaymentCalculator() {
  const [loanAmount, setLoanAmount] = useState(240000);
  const [mortgageRate, setMortgageRate] = useState(6.5);
  const [remainingYears, setRemainingYears] = useState(25);
  const [extraPayment, setExtraPayment] = useState(100);
  
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [loanAmount, mortgageRate, remainingYears, extraPayment]);

  const calculate = () => {
    const r = mortgageRate / 100 / 12;
    const n = remainingYears * 12;
    
    // Standard Payment
    let monthlyAndInterest = 0;
    if (r > 0) monthlyAndInterest = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    
    // Standard Scenario
    const totalStandardInterest = (monthlyAndInterest * n) - loanAmount;

    // Accelerated Scenario
    let balance = loanAmount;
    let acceleratedMonths = 0;
    let totalAcceleratedInterest = 0;
    
    while (balance > 0 && acceleratedMonths < 1000) { // Safety cap
       acceleratedMonths++;
       const interest = balance * r;
       const principal = monthlyAndInterest + extraPayment - interest;
       
       totalAcceleratedInterest += interest;
       balance -= principal;
       
       if (balance < 0) {
          // Adjust last month if overpaid
          totalAcceleratedInterest += (balance * r); // Rough adj
          balance = 0;
       }
    }
    
    const timeSavedMonths = n - acceleratedMonths;
    const limit = (timeSavedMonths / 12).toFixed(1);
    const interestSaved = totalStandardInterest - totalAcceleratedInterest;

    setResult({
       originalPayment: monthlyAndInterest,
       newPayment: monthlyAndInterest + extraPayment,
       timeSavedYears: limit,
       interestSaved,
       totalInterestStandard: totalStandardInterest,
       totalInterestAccelerated: totalAcceleratedInterest
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <DollarSign className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Loan Details</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Remaining Balance ($)</label>
                   <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Interest Rate (%)</label>
                   <input type="number" value={mortgageRate} onChange={(e) => setMortgageRate(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Remaining Term (Years)</label>
                   <input type="number" value={remainingYears} onChange={(e) => setRemainingYears(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                   <label className="block text-sm font-bold text-blue-600 dark:text-blue-400 mb-2">Monthly Extra Payment ($)</label>
                   <input type="number" value={extraPayment} onChange={(e) => setExtraPayment(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border-2 border-blue-100 dark:border-blue-900 bg-blue-50/50 dark:bg-blue-900/10 dark:text-white focus:border-blue-500 focus:outline-none transition-colors" />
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
                   <div className="text-emerald-100 text-sm font-medium uppercase tracking-wide mb-1">Total Interest Saved</div>
                   <div className="text-5xl font-extrabold mb-4">
                      ${result.interestSaved.toLocaleString(undefined, {maximumFractionDigits: 0})}
                   </div>
                   <div className="grid grid-cols-2 gap-8 text-sm opacity-90">
                      <div>
                         <div className="text-emerald-200 mb-1">Time Saved</div>
                         <div className="font-bold text-xl">{result.timeSavedYears} Years</div>
                      </div>
                      <div>
                         <div className="text-emerald-200 mb-1">New Payoff Date</div>
                         <div className="font-bold text-xl">{(new Date().getFullYear() + Number(remainingYears) - Number(result.timeSavedYears)).toFixed(0)}</div>
                      </div>
                   </div>
                </div>
                <TrendingDown className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-emerald-500 opacity-20 rotate-[-10deg]" />
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">The Magic of Extra Payments</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Because mortgage interest is calculated on your remaining balance, every extra dollar you pay reduces the principal immediately, lowering the interest charged for every single month thereafter.
             </p>
             <div className="flex gap-4 items-start p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-emerald-700 dark:text-emerald-300">
                   <strong>Insight:</strong> An extra $100/month on a typical mortgage can save over $30,000 in interest and shorten the loan by 4-5 years.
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
