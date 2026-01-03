'use client';

import { useState, useEffect } from 'react';
import { CreditCard, AlertTriangle, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function CreditCardPayoffCalculator() {
  const [balance, setBalance] = useState(5000);
  const [rate, setRate] = useState(19.99);
  const [monthlyPayment, setMonthlyPayment] = useState(150); // User plan
  const [minPaymentPercent, setMinPaymentPercent] = useState(2); // Typical 2%
  
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [balance, rate, monthlyPayment, minPaymentPercent]);

  const calculate = () => {
     const r = rate / 100 / 12;
     
     // 1. Calculate time with DESIRED payment
     let currentBal = balance;
     let months = 0;
     let totalInterest = 0;
     
     // Safety break
     while (currentBal > 0 && months < 1200) {
        months++;
        const interest = currentBal * r;
        totalInterest += interest;
        const principal = monthlyPayment - interest;
        
        if (principal <= 0) {
           // Payment too low to ever pay off
           setResult({ error: 'Payment too low to cover interest!' });
           return;
        }
        
        currentBal -= principal;
     }

     // 2. Calculate time with MINIMUM ONLY
     let minBal = balance;
     let minMonths = 0;
     let minTotalInterest = 0;
     
     while (minBal > 0 && minMonths < 1200) {
        minMonths++;
        const interest = minBal * r;
        let minPay = Math.max(25, minBal * (minPaymentPercent / 100)); // Usually floor of $25
        
        // If min pay doesn't cover interest, debt grows (trap)
        if (minPay < interest) minPay = interest + 1; // Force minimal progress for sim

        const principal = minPay - interest;
        minTotalInterest += interest;
        minBal -= principal;
     }

     setResult({
        months,
        totalInterest,
        date: new Date(new Date().setMonth(new Date().getMonth() + months)).toLocaleDateString(undefined, { month: 'long', year: 'numeric' }),
        savingsVersusMinimum: minTotalInterest - totalInterest,
        timeSavedMonths: minMonths - months
     });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <CreditCard className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Card Details</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Card Balance ($)</label>
                   <input type="number" value={balance} onChange={(e) => setBalance(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Interest Rate (APR %)</label>
                   <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Planned Monthly Payment ($)</label>
                   <input type="number" value={monthlyPayment} onChange={(e) => setMonthlyPayment(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          {result && !result.error && (
             <div className="bg-slate-800 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                   <div className="text-slate-300 text-sm font-medium uppercase tracking-wide mb-1">
                      Debt Free By
                   </div>
                   <div className="text-4xl font-extrabold mb-4 text-white">
                      {result.date}
                   </div>
                   
                   <div className="grid grid-cols-2 gap-8 text-sm opacity-90 border-t border-white/20 pt-6">
                      <div>
                         <div className="text-slate-300 mb-1">Total Interest</div>
                         <div className="font-bold text-xl text-red-300">${result.totalInterest.toFixed(0)}</div>
                      </div>
                      <div>
                         <div className="text-slate-300 mb-1">Savings vs Minimum</div>
                         <div className="font-bold text-xl text-green-400">${result.savingsVersusMinimum.toFixed(0)}</div>
                         <div className="text-xs text-slate-400">If you only paid {minPaymentPercent}%/mo</div>
                      </div>
                   </div>
                </div>
                <CreditCard className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-5 rotate-[-10deg]" />
             </div>
          )}

          {result?.error && (
             <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-2xl border border-red-200 dark:border-red-800 flex items-center gap-4">
                <AlertTriangle className="h-8 w-8 text-red-500" />
                <div>
                   <h3 className="text-lg font-bold text-red-700 dark:text-red-400">Payment Too Low</h3>
                   <p className="text-red-600 dark:text-red-300">Your monthly payment doesn't even cover the interest. The debt will grow forever. Increase your payment!</p>
                </div>
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">The Minimum Payment Trap</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Credit card companies set minimum payments low intentionally. It maximizes the time you stay in debt and the interest they collect. 
             </p>
             <div className="flex gap-4 items-start p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-700 dark:text-yellow-300">
                   <strong>Fact:</strong> Paying just $50 extra per month can often cut your payoff time in half.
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
