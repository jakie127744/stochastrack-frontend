'use client';

import { useState, useEffect } from 'react';
import { Wallet, HelpCircle, ArrowRight } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function TakeHomePayCalculator() {
  const [salary, setSalary] = useState(75000);
  const [period, setPeriod] = useState('Yearly');
  const [filingStatus, setFilingStatus] = useState('Single');
  const [stateTaxRate, setStateTaxRate] = useState(5.0); // Simplified flat rate
  
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [salary, period, filingStatus, stateTaxRate]);

  const calculate = () => {
    let annualGross = salary;
    if (period === 'Monthly') annualGross = salary * 12;
    if (period === 'Hourly') annualGross = salary * 40 * 52;

    // Simplified 2024 Federal Brackets (Standard Deduction accounted approx)
    const standardDeduction = filingStatus === 'Single' ? 13850 : 27700;
    const taxableIncome = Math.max(0, annualGross - standardDeduction);
    
    // Very simplified bracket logic for estimation
    let fedTax = 0;
    // ... (Bracket logic same as IncomeTaxEstimator but simplified for speed here or reused)
    // Let's use effective rate approx for speed/robustness in this "Paycheck" view
    // Actually, let's copy the logic from IncomeTaxEstimator if we want accuracy.
    
    // Simplified Progressive Logic
    const brackets = filingStatus === 'Single' 
      ? [
         { limit: 11000, rate: 0.10 },
         { limit: 44725, rate: 0.12 },
         { limit: 95375, rate: 0.22 },
         { limit: 182100, rate: 0.24 },
         { limit: 231250, rate: 0.32 },
         { limit: 578125, rate: 0.35 },
         { limit: Infinity, rate: 0.37 },
      ]
      : [
         { limit: 22000, rate: 0.10 },
         { limit: 89450, rate: 0.12 },
         { limit: 190750, rate: 0.22 },
         { limit: 364200, rate: 0.24 },
         { limit: 462500, rate: 0.32 },
         { limit: 693750, rate: 0.35 },
         { limit: Infinity, rate: 0.37 },
      ];

    let tempIncome = taxableIncome;
    let prevLimit = 0;
    
    for (const bracket of brackets) {
       const chunk = Math.min(tempIncome, bracket.limit - prevLimit);
       if (chunk <= 0) break;
       fedTax += chunk * bracket.rate;
       tempIncome -= chunk;
       prevLimit = bracket.limit;
    }

    // FICA (Social Security + Medicare)
    // SS: 6.2% up to ~$168k
    // Medicare: 1.45% all
    const ssTax = Math.min(annualGross, 168600) * 0.062;
    const medTax = annualGross * 0.0145;
    const fica = ssTax + medTax;
    
    const stateTax = annualGross * (stateTaxRate / 100);
    
    const totalTax = fedTax + fica + stateTax;
    const netPay = annualGross - totalTax;

    setResult({
        gross: annualGross,
        net: netPay,
        fedTax,
        stateTax,
        fica,
        paycheck: {
            weekly: netPay / 52,
            biweekly: netPay / 26,
            monthly: netPay / 12,
            semimonthly: netPay / 24
        }
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <Wallet className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Income Details</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Gross Income</label>
                   <div className="flex gap-2">
                       <input type="number" value={salary} onChange={(e) => setSalary(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                       <select value={period} onChange={(e) => setPeriod(e.target.value)} className="px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                          <option>Yearly</option>
                          <option>Monthly</option>
                          <option>Hourly</option>
                       </select>
                   </div>
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Filing Status</label>
                   <select value={filingStatus} onChange={(e) => setFilingStatus(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white">
                      <option>Single</option>
                      <option>Married Filing Jointly</option>
                   </select>
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">State Tax Rate (%)</label>
                   <input type="number" step="0.1" value={stateTaxRate} onChange={(e) => setStateTaxRate(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          {result && (
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Paycheck Cards */}
                 <div className="bg-emerald-600 rounded-2xl p-6 text-white shadow-lg">
                    <div className="text-emerald-100 text-xs font-bold uppercase mb-1">Monthly Paycheck</div>
                    <div className="text-3xl font-extrabold">${result.paycheck.monthly.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                    <div className="text-emerald-100 text-xs mt-1">Net Take Home</div>
                 </div>
                 <div className="bg-emerald-500 rounded-2xl p-6 text-white shadow-lg">
                    <div className="text-emerald-100 text-xs font-bold uppercase mb-1">Bi-Weekly Paycheck</div>
                    <div className="text-3xl font-extrabold">${result.paycheck.biweekly.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                    <div className="text-emerald-100 text-xs mt-1">Every 2 Weeks</div>
                 </div>

                 {/* Breakdown Table */}
                 <div className="md:col-span-2 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-700 font-bold text-slate-900 dark:text-white">
                        Annual Tax Breakdown
                    </div>
                    <div className="p-6 space-y-3">
                        <div className="flex justify-between text-slate-600 dark:text-slate-400 text-sm">
                            <span>Federal Tax</span>
                            <span className="font-medium text-slate-900 dark:text-white">-${result.fedTax.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                        </div>
                        <div className="flex justify-between text-slate-600 dark:text-slate-400 text-sm">
                            <span>FICA (SS + Medicare)</span>
                            <span className="font-medium text-slate-900 dark:text-white">-${result.fica.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                        </div>
                        <div className="flex justify-between text-slate-600 dark:text-slate-400 text-sm">
                            <span>State Tax</span>
                            <span className="font-medium text-slate-900 dark:text-white">-${result.stateTax.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                        </div>
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-between font-bold text-slate-900 dark:text-white">
                            <span>Net Pay</span>
                            <span>${result.net.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                        </div>
                    </div>
                 </div>
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Where does my paycheck go?</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Your <strong>Gross Pay</strong> is your salary before deductions. Your <strong>Net Pay</strong> (Take Home) is what actually hits your bank account after Federal, State, and FICA taxes.
             </p>
             <div className="flex gap-4 items-start p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-emerald-700 dark:text-emerald-300">
                   <strong>Did you know?</strong> Contributions to a 401(k) or HSA are deducted <em>before</em> taxes, which lowers your taxable income and saves you money today!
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
