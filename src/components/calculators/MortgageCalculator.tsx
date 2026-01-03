'use client';

import { useState, useEffect } from 'react';
import { Building, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [loanTerm, setLoanTerm] = useState(30);
  const [mortgageRate, setMortgageRate] = useState(6.5);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [homePrice, downPayment, loanTerm, mortgageRate]);

  const calculate = () => {
    const loanAmount = homePrice - downPayment;
    const r = mortgageRate / 100 / 12;
    const n = loanTerm * 12;
    
    let monthlyPayment = 0;
    if (r === 0) monthlyPayment = loanAmount / n;
    else monthlyPayment = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    
    // Generate Amortization Schedule
    const schedule = [];
    let balance = loanAmount;
    let totalInterest = 0;
    
    for (let year = 1; year <= loanTerm; year++) {
       let interestYear = 0;
       let principalYear = 0;
       
       for (let month = 1; month <= 12; month++) {
          if (balance <= 0) break;
          const interest = balance * r;
          const principal = monthlyPayment - interest;
          
          interestYear += interest;
          principalYear += principal;
          balance -= principal;
       }
       
       schedule.push({
          year,
          interest: interestYear,
          principal: principalYear,
          balance: Math.max(0, balance)
       });
       totalInterest += interestYear;
    }

    const totalPayment = monthlyPayment * n;

    setResult({
      monthlyPayment,
      totalPayment,
      totalInterest,
      loanAmount,
      schedule
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <Building className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Loan Details</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Home Price ($)</label>
                   <input type="number" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Down Payment ($)</label>
                   <input type="number" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Interest Rate (%)</label>
                   <input type="number" value={mortgageRate} onChange={(e) => setMortgageRate(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Loan Term</label>
                   <select value={loanTerm} onChange={(e) => setLoanTerm(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                      <option value={15}>15 Years</option>
                      <option value={30}>30 Years</option>
                   </select>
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
               <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                  <div className="relative z-10">
                     <div className="text-indigo-100 text-sm font-medium uppercase tracking-wide mb-1">Est. Monthly Payment</div>
                     <div className="text-5xl font-extrabold mb-4">
                        ${result.monthlyPayment.toLocaleString(undefined, {maximumFractionDigits: 0})}
                     </div>
                     <div className="grid grid-cols-2 gap-8 text-sm opacity-90">
                        <div>
                           <div className="text-indigo-200 mb-1">Loan Amount</div>
                           <div className="font-bold text-xl">${result.loanAmount.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                        </div>
                        <div>
                           <div className="text-indigo-200 mb-1">Total Interest</div>
                           <div className="font-bold text-xl text-yellow-300">${result.totalInterest.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                        </div>
                     </div>
                  </div>
                  <Building className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-indigo-500 opacity-20 rotate-[-10deg]" />
               </div>

               {/* Amortization Table */}
               <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                  <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700">
                     <h3 className="font-bold text-slate-900 dark:text-white">Amortization Schedule (Yearly)</h3>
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
                           {result.schedule.map((row: any) => (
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

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Understanding Your Mortgage</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                This estimates your Principal & Interest (P&I). Don't forget to budget for <strong>Property Taxes</strong>, <strong>Home Insurance</strong>, and potentially <strong>HOA fees</strong>.
             </p>
             <div className="flex gap-4 items-start p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-700 dark:text-blue-300">
                   <strong>Tip:</strong> Making one extra payment per year can shave years off your loan term.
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
