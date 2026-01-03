'use client';

import { useState } from 'react';
import { TrendingUp, Plus, Trash2 } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

type Item = { id: number, name: string, value: number };

export function NetWorthCalculator() {
  const [assets, setAssets] = useState<Item[]>([
    { id: 1, name: 'Home Value', value: 400000 },
    { id: 2, name: 'Retirement (401k/IRA)', value: 150000 },
    { id: 3, name: 'Savings / Cash', value: 25000 },
    { id: 4, name: 'Vehicles', value: 30000 }
  ]);

  const [liabilities, setLiabilities] = useState<Item[]>([
    { id: 101, name: 'Mortgage', value: 320000 },
    { id: 102, name: 'Student Loans', value: 15000 },
    { id: 103, name: 'Credit Cards', value: 2000 }
  ]);

  const updateItem = (list: Item[], setList: any, id: number, field: keyof Item, value: any) => {
     setList(list.map(i => i.id === id ? { ...i, [field]: value } : i));
  };

  const removeItem = (list: Item[], setList: any, id: number) => {
     setList(list.filter(i => i.id !== id));
  };

  const addItem = (setList: any, list: Item[]) => {
     setList([...list, { id: Date.now(), name: 'New Item', value: 0 }]);
  };

  const totalAssets = assets.reduce((sum, a) => sum + a.value, 0);
  const totalLiabilities = liabilities.reduce((sum, l) => sum + l.value, 0);
  const netWorth = totalAssets - totalLiabilities;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1 space-y-8">
          {/* Assets Section */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
                <span>Assets (Own)</span>
                <span className="text-green-600 text-sm">${totalAssets.toLocaleString()}</span>
             </h2>
             <div className="space-y-3">
                {assets.map((item) => (
                   <div key={item.id} className="flex gap-2 items-center">
                      <input type="text" value={item.name} onChange={(e) => updateItem(assets, setAssets, item.id, 'name', e.target.value)} className="flex-1 min-w-0 bg-slate-50 dark:bg-slate-700/50 rounded-lg px-3 py-2 text-sm border border-slate-200 dark:border-slate-600" />
                      <input type="number" value={item.value} onChange={(e) => updateItem(assets, setAssets, item.id, 'value', Number(e.target.value))} className="w-28 bg-slate-50 dark:bg-slate-700/50 rounded-lg px-3 py-2 text-sm border border-slate-200 dark:border-slate-600" />
                      <button onClick={() => removeItem(assets, setAssets, item.id)} className="text-slate-400 hover:text-red-500 flex-shrink-0">
                         <Trash2 className="h-4 w-4" />
                      </button>
                   </div>
                ))}
                <button onClick={() => addItem(setAssets, assets)} className="w-full py-2 flex items-center justify-center gap-2 text-sm text-green-600 font-medium border border-dashed border-green-300 rounded-lg hover:bg-green-50 transition-colors">
                    <Plus className="h-4 w-4" /> Add Asset
                </button>
             </div>
          </div>

          {/* Liabilities Section */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-between">
                <span>Liabilities (Owe)</span>
                <span className="text-red-500 text-sm">-${totalLiabilities.toLocaleString()}</span>
             </h2>
             <div className="space-y-3">
                {liabilities.map((item) => (
                   <div key={item.id} className="flex gap-2 items-center">
                      <input type="text" value={item.name} onChange={(e) => updateItem(liabilities, setLiabilities, item.id, 'name', e.target.value)} className="flex-1 min-w-0 bg-slate-50 dark:bg-slate-700/50 rounded-lg px-3 py-2 text-sm border border-slate-200 dark:border-slate-600" />
                      <input type="number" value={item.value} onChange={(e) => updateItem(liabilities, setLiabilities, item.id, 'value', Number(e.target.value))} className="w-28 bg-slate-50 dark:bg-slate-700/50 rounded-lg px-3 py-2 text-sm border border-slate-200 dark:border-slate-600" />
                      <button onClick={() => removeItem(liabilities, setLiabilities, item.id)} className="text-slate-400 hover:text-red-500 flex-shrink-0">
                         <Trash2 className="h-4 w-4" />
                      </button>
                   </div>
                ))}
                <button onClick={() => addItem(setLiabilities, liabilities)} className="w-full py-2 flex items-center justify-center gap-2 text-sm text-red-600 font-medium border border-dashed border-red-300 rounded-lg hover:bg-red-50 transition-colors">
                    <Plus className="h-4 w-4" /> Add Liability
                </button>
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          <div className={`rounded-2xl p-8 text-white shadow-lg relative overflow-hidden transition-colors ${netWorth >= 0 ? 'bg-blue-600' : 'bg-slate-600'}`}>
             <div className="relative z-10">
                <div className="text-white/80 text-sm font-medium uppercase tracking-wide mb-1">
                   Total Net Worth
                </div>
                <div className="text-4xl md:text-5xl font-extrabold mb-4">
                   ${netWorth.toLocaleString(undefined, {maximumFractionDigits: 0})}
                </div>
                
                <div className="grid grid-cols-2 gap-8 text-sm opacity-90 border-t border-white/20 pt-6">
                   <div>
                      <div className="text-white/70 mb-1">Total Assets</div>
                      <div className="font-bold text-xl">${totalAssets.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                   </div>
                   <div>
                      <div className="text-white/70 mb-1">Total Liabilities</div>
                      <div className="font-bold text-xl">-${totalLiabilities.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                   </div>
                </div>
             </div>
             <TrendingUp className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-[-10deg]" />
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">The Ultimate Scorecard</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                <strong>Net Worth</strong> (Assets - Liabilities) is the most accurate measure of your financial health. A high income doesn't mean much if you have zero net worth!
             </p>
             <h4 className="font-semibold text-slate-800 dark:text-white mb-2">How to increase it:</h4>
             <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 mb-4 space-y-1">
                <li><strong>Pay off debt:</strong> Reducing liabilities directly increases net worth.</li>
                <li><strong>Invest:</strong> Growing assets (Home, Stocks) increases net worth.</li>
             </ul>
          </div>
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
