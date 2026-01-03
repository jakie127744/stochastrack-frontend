'use client';

import { useState, useEffect } from 'react';
import { CreditCard, HelpCircle, CheckCircle, TrendingUp } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

type Debt = {
  id: number;
  name: string;
  balance: number;
  rate: number;
  minPayment: number;
};

export function DebtPayoffCalculator() {
  const [debts, setDebts] = useState<Debt[]>([
    { id: 1, name: 'Credit Card', balance: 5000, rate: 19.99, minPayment: 150 },
    { id: 2, name: 'Student Loan', balance: 12000, rate: 6.5, minPayment: 200 }
  ]);
  const [monthlyBudget, setMonthlyBudget] = useState(500); // Total available for debt
  const [strategy, setStrategy] = useState<'snowball' | 'avalanche'>('snowball');
  
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [debts, monthlyBudget, strategy]);

  const addDebt = () => {
     setDebts([...debts, { id: Date.now(), name: 'New Debt', balance: 1000, rate: 10, minPayment: 50 }]);
  };

  const updateDebt = (id: number, field: keyof Debt, value: any) => {
     setDebts(debts.map(d => d.id === id ? { ...d, [field]: value } : d));
  };

  const removeDebt = (id: number) => {
     setDebts(debts.filter(d => d.id !== id));
  };

  const calculate = () => {
     // Validate minimums
     const totalMin = debts.reduce((sum, d) => sum + d.minPayment, 0);
     const actualBudget = Math.max(monthlyBudget, totalMin);
     
     // Clone debts to simulate
     let simDebts = debts.map(d => ({ ...d }));
     let totalInterestPaid = 0;
     let months = 0;
     let paidOffOrder: string[] = [];
     
     // Sort payment order
     // Snowball: Lowest Balance First
     // Avalanche: Highest Rate First
     const sortFunc = strategy === 'snowball' 
        ? (a: Debt, b: Debt) => a.balance - b.balance
        : (a: Debt, b: Debt) => b.rate - a.rate;

     while (simDebts.some(d => d.balance > 0) && months < 600) { // Cap at 50 years to prevent infinite loops
        months++;
        let available = actualBudget;
        
        // 1. Pay minimums on all
        simDebts.forEach(d => {
           if (d.balance > 0) {
              const interest = (d.balance * (d.rate / 100)) / 12;
              totalInterestPaid += interest;
              
              // Pay min or balance if simpler
              let payment = Math.min(d.minPayment, d.balance + interest);
              available -= payment;
              d.balance = d.balance + interest - payment;
           }
        });

        // 2. Apply extra to target debt
        if (available > 0) {
           const targets = simDebts.filter(d => d.balance > 0).sort(sortFunc);
           if (targets.length > 0) {
              const target = targets[0];
              // Target balance might have slightly increased from interest if min payment wasn't enough to cover interest
              // But we already subtracted payment. So just reduce remaining balance.
              let extra = Math.min(available, target.balance);
              target.balance -= extra;
           }
        }

        // Check for payoffs
        simDebts.forEach((d, idx) => {
           if (d.balance <= 0.1 && !paidOffOrder.includes(debts[idx].name)) {
             paidOffOrder.push(debts[idx].name);
           }
        });
     }

     setResult({
        totalInterestPaid,
        months,
        paidOffOrder,
        debtFreeDate: new Date(new Date().setMonth(new Date().getMonth() + months)).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
     });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <CreditCard className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Your Debts</h2>
             </div>
             
             <div className="space-y-4 mb-6">
                {debts.map((debt) => (
                   <div key={debt.id} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600">
                      <div className="flex justify-between mb-2">
                         <input type="text" value={debt.name} onChange={(e) => updateDebt(debt.id, 'name', e.target.value)} className="bg-transparent font-medium text-sm w-full focus:outline-none" />
                         <button onClick={() => removeDebt(debt.id)} className="text-red-400 hover:text-red-500 text-xs">Remove</button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                         <div>
                            <label className="text-[10px] uppercase text-slate-500">Balance</label>
                            <input type="number" value={debt.balance} onChange={(e) => updateDebt(debt.id, 'balance', Number(e.target.value))} className="w-full text-sm bg-white dark:bg-slate-800 rounded px-2 py-1 border border-slate-200 dark:border-slate-600" />
                         </div>
                         <div>
                            <label className="text-[10px] uppercase text-slate-500">Rate %</label>
                            <input type="number" value={debt.rate} onChange={(e) => updateDebt(debt.id, 'rate', Number(e.target.value))} className="w-full text-sm bg-white dark:bg-slate-800 rounded px-2 py-1 border border-slate-200 dark:border-slate-600" />
                         </div>
                         <div>
                            <label className="text-[10px] uppercase text-slate-500">Min Pay</label>
                            <input type="number" value={debt.minPayment} onChange={(e) => updateDebt(debt.id, 'minPayment', Number(e.target.value))} className="w-full text-sm bg-white dark:bg-slate-800 rounded px-2 py-1 border border-slate-200 dark:border-slate-600" />
                         </div>
                      </div>
                   </div>
                ))}
                <button onClick={addDebt} className="w-full py-2 text-sm text-blue-600 font-medium border border-dashed border-blue-300 rounded-lg hover:bg-blue-50 transition-colors">+ Add Another Debt</button>
             </div>

             <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Total Monthly Payment Budget</label>
                <input type="number" value={monthlyBudget} onChange={(e) => setMonthlyBudget(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                <p className="text-xs text-slate-500 mt-1">Must be at least the sum of minimums.</p>
             </div>

             <div className="mt-4">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Strategy</label>
                <div className="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl">
                   <button onClick={() => setStrategy('snowball')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${strategy === 'snowball' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}>Snowball (Fast Wins)</button>
                   <button onClick={() => setStrategy('avalanche')} className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${strategy === 'avalanche' ? 'bg-white shadow text-blue-600' : 'text-slate-500'}`}>Avalanche (Save Interest)</button>
                </div>
             </div>

             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          {result && (
             <div className="bg-rose-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                   <div className="text-rose-100 text-sm font-medium uppercase tracking-wide mb-1">
                      Debt Free Date
                   </div>
                   <div className="text-4xl font-extrabold mb-4">
                      {result.debtFreeDate}
                   </div>
                   
                   <div className="grid grid-cols-2 gap-8 text-sm opacity-90 border-t border-white/20 pt-6">
                      <div>
                         <div className="text-rose-200 mb-1">Total Interest Paid</div>
                         <div className="font-bold text-xl">${result.totalInterestPaid.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                      </div>
                      <div>
                         <div className="text-rose-200 mb-1">Time to Payoff</div>
                         <div className="font-bold text-xl">{Math.floor(result.months / 12)}y {result.months % 12}m</div>
                      </div>
                   </div>
                </div>
                <CreditCard className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-[-10deg]" />
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Strategy Breakdown</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                   <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" /> Snowball Method
                   </h4>
                   <p className="text-sm text-slate-600 dark:text-slate-400">
                      Focus on paying off the <strong>simplest</strong> debt (lowest balance) first. This builds psychological momentum as you see debts disappearing quickly.
                   </p>
                </div>
                <div>
                   <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-blue-500" /> Avalanche Method
                   </h4>
                   <p className="text-sm text-slate-600 dark:text-slate-400">
                      Focus on the <strong>most expensive</strong> debt (highest interest rate) first. This is mathematically optimal and saves you the most money in the long run.
                   </p>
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
