'use client';

import { useState, useEffect } from 'react';
import { DollarSign, FileText } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function LoanAmortizationCalculator() {
  const [loanAmount, setLoanAmount] = useState(25000);
  const [rate, setRate] = useState(6.0);
  const [termYears, setTermYears] = useState(5);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [loanAmount, rate, termYears]);

  const calculate = () => {
    const r = rate / 100 / 12;
    const n = termYears * 12;
    
    let monthlyPayment = 0;
    if (r > 0) monthlyPayment = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    else monthlyPayment = loanAmount / n;

    // Generate Schedule
    const schedule = [];
    let balance = loanAmount;
    let totalInterest = 0;

    for (let i = 1; i <= n; i++) {
       const interest = balance * r;
       const principal = monthlyPayment - interest;
       balance -= principal;
       totalInterest += interest;
       
       // Add to schedule (limit to displaying first 60 or yearly summary to avoid massive list? Let's do yearly for display simplicity or a scrollable list)
       // Let's do Yearly aggregation for the main table to keep it clean.
    }
    
    // Actually, users want to see the breakdown. Let's do yearly summary.
    let yearSchedule = [];
    balance = loanAmount;
    for (let year = 1; year <= termYears; year++) {
        let intYear = 0;
        let prinYear = 0;
        for (let m = 0; m < 12; m++) {
            const interest = balance * r;
            const principal = monthlyPayment - interest;
            balance -= principal;
            intYear += interest;
            prinYear += principal;
        }
        yearSchedule.push({
            year,
            interest: intYear,
            principal: prinYear,
            balance: Math.max(0, balance)
        });
    }

    setResult({
      monthlyPayment,
      totalInterest,
      totalCost: loanAmount + totalInterest,
      yearSchedule
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <DollarSign className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Loan Terms</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Loan Amount ($)</label>
                   <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Interest Rate (%)</label>
                   <input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Term (Years)</label>
                   <input type="number" value={termYears} onChange={(e) => setTermYears(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          {result && (
             <>
                <div className="bg-teal-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                   <div className="relative z-10">
                      <div className="text-teal-100 text-sm font-medium uppercase tracking-wide mb-1">
                         Monthly Payment
                      </div>
                      <div className="text-5xl font-extrabold mb-4">
                         ${result.monthlyPayment.toLocaleString(undefined, {maximumFractionDigits: 2})}
                      </div>
                      <div className="grid grid-cols-2 gap-8 text-sm opacity-90 border-t border-white/20 pt-6">
                         <div>
                            <div className="text-teal-100 mb-1">Total Interest</div>
                            <div className="font-bold text-xl text-yellow-300">${result.totalInterest.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                         </div>
                         <div>
                            <div className="text-teal-100 mb-1">Total Cost</div>
                            <div className="font-bold text-xl">${result.totalCost.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                         </div>
                      </div>
                   </div>
                   <FileText className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-[-10deg]" />
                </div>

                {/* Schedule Table */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                   <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                      <h3 className="font-bold text-slate-900 dark:text-white">Yearly Amortization</h3>
                   </div>
                   <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left">
                         <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400">
                            <tr>
                               <th className="px-6 py-3 font-medium">Year</th>
                               <th className="px-6 py-3 font-medium">Interest</th>
                               <th className="px-6 py-3 font-medium">Principal</th>
                               <th className="px-6 py-3 font-medium">Balance</th>
                            </tr>
                         </thead>
                         <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {result.yearSchedule.map((row: any) => (
                               <tr key={row.year} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                  <td className="px-6 py-3 font-medium text-slate-900 dark:text-white">{row.year}</td>
                                  <td className="px-6 py-3 text-slate-600 dark:text-slate-300 text-red-500">-${row.interest.toLocaleString(undefined, {maximumFractionDigits: 0})}</td>
                                  <td className="px-6 py-3 text-slate-600 dark:text-slate-300 text-green-600">-${row.principal.toLocaleString(undefined, {maximumFractionDigits: 0})}</td>
                                  <td className="px-6 py-3 text-slate-900 dark:text-white font-mono">${row.balance.toLocaleString(undefined, {maximumFractionDigits: 0})}</td>
                               </tr>
                            ))}
                         </tbody>
                      </table>
                   </div>
                </div>
             </>
          )}

          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
