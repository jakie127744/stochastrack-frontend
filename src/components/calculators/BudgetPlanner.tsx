'use client';

import { useState } from 'react';
import { Calculator, ListPlus, Trash2 } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

type LineItem = {
  id: number;
  name: string;
  amount: number;
};

export function BudgetPlanner() {
  const [monthlyIncome, setMonthlyIncome] = useState(5000);
  const [expenses, setExpenses] = useState<LineItem[]>([
    { id: 1, name: 'Rent / Mortgage', amount: 2000 },
    { id: 2, name: 'Groceries', amount: 600 },
    { id: 3, name: 'Utilities', amount: 200 },
    { id: 4, name: 'Transport', amount: 300 }
  ]);

  const updateExpense = (id: number, field: keyof LineItem, value: any) => {
     setExpenses(expenses.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const removeExpense = (id: number) => {
     setExpenses(expenses.filter(e => e.id !== id));
  };

  const addExpense = () => {
     setExpenses([...expenses, { id: Date.now(), name: 'New Expense', amount: 100 }]);
  };

  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = monthlyIncome - totalExpenses;
  const savingsRate = (remaining / monthlyIncome) * 100;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <Calculator className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Your Budget</h2>
             </div>
             
             <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Monthly Net Income</label>
                <input type="number" value={monthlyIncome} onChange={(e) => setMonthlyIncome(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
             </div>

             <div className="space-y-3 mb-6">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Expenses</label>
                {expenses.map((expense) => (
                   <div key={expense.id} className="flex gap-2 items-center">
                      <input type="text" value={expense.name} onChange={(e) => updateExpense(expense.id, 'name', e.target.value)} className="flex-1 bg-slate-50 dark:bg-slate-700/50 rounded-lg px-3 py-2 text-sm border border-slate-200 dark:border-slate-600" />
                      <input type="number" value={expense.amount} onChange={(e) => updateExpense(expense.id, 'amount', Number(e.target.value))} className="w-24 bg-slate-50 dark:bg-slate-700/50 rounded-lg px-3 py-2 text-sm border border-slate-200 dark:border-slate-600" />
                      <button onClick={() => removeExpense(expense.id)} className="text-slate-400 hover:text-red-500">
                         <Trash2 className="h-4 w-4" />
                      </button>
                   </div>
                ))}
                <button onClick={addExpense} className="w-full py-2 flex items-center justify-center gap-2 text-sm text-blue-600 font-medium border border-dashed border-blue-300 rounded-lg hover:bg-blue-50 transition-colors">
                    <ListPlus className="h-4 w-4" /> Add Expense
                </button>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          <div className={`rounded-2xl p-8 text-white shadow-lg relative overflow-hidden transition-colors ${remaining >= 0 ? 'bg-indigo-600' : 'bg-red-600'}`}>
             <div className="relative z-10">
                <div className="text-white/80 text-sm font-medium uppercase tracking-wide mb-1">
                   Monthly {remaining >= 0 ? 'Surplus' : 'Deficit'}
                </div>
                <div className="text-5xl font-extrabold mb-4">
                   ${Math.abs(remaining).toLocaleString(undefined, {maximumFractionDigits: 0})}
                </div>
                
                <div className="grid grid-cols-2 gap-8 text-sm opacity-90 border-t border-white/20 pt-6">
                   <div>
                      <div className="text-white/70 mb-1">Total Expenses</div>
                      <div className="font-bold text-xl">${totalExpenses.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                   </div>
                   <div>
                      <div className="text-white/70 mb-1">Savings Rate</div>
                      <div className="font-bold text-xl">{savingsRate.toFixed(1)}%</div>
                   </div>
                </div>
             </div>
             <Calculator className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-[-10deg]" />
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">The 50/30/20 Rule</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                A popular budgeting framework suggests splitting your after-tax income into:
             </p>
             <div className="grid grid-cols-3 gap-4 text-center mb-4">
                 <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-xl font-bold text-blue-600 dark:text-blue-400">50%</div>
                    <div className="text-xs text-slate-500">Needs</div>
                 </div>
                 <div className="p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                    <div className="text-xl font-bold text-purple-600 dark:text-purple-400">30%</div>
                    <div className="text-xs text-slate-500">Wants</div>
                 </div>
                 <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-xl font-bold text-green-600 dark:text-green-400">20%</div>
                    <div className="text-xs text-slate-500">Savings</div>
                 </div>
             </div>
             <p className="text-slate-600 dark:text-slate-400 text-sm">
                In your current plan, your savings rate is <strong>{savingsRate.toFixed(1)}%</strong>. {savingsRate >= 20 ? 'Great job!' : 'Try to cut some wants to boost this.'}
             </p>
          </div>
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
