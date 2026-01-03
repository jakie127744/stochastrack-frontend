'use client';

import { useState } from 'react';
import { PieChart, ListPlus, Trash2 } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

type Asset = {
  id: number;
  name: string;
  value: number;
  category: string;
};

export function PortfolioAllocationCalculator() {
  const [assets, setAssets] = useState<Asset[]>([
    { id: 1, name: 'VTI (US Stock)', value: 50000, category: 'Stocks' },
    { id: 2, name: 'BND (Bonds)', value: 20000, category: 'Bonds' },
    { id: 3, name: 'Cash / HYSA', value: 10000, category: 'Cash' },
    { id: 4, name: 'Bitcoin', value: 5000, category: 'Crypto' }
  ]);

  const updateAsset = (id: number, field: keyof Asset, value: any) => {
     setAssets(assets.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const removeAsset = (id: number) => {
     setAssets(assets.filter(a => a.id !== id));
  };

  const addAsset = () => {
     setAssets([...assets, { id: Date.now(), name: 'New Asset', value: 0, category: 'Stocks' }]);
  };

  const totalValue = assets.reduce((sum, a) => sum + a.value, 0);

  // Group by Category
  const byCategory = assets.reduce((acc, asset) => {
     acc[asset.category] = (acc[asset.category] || 0) + asset.value;
     return acc;
  }, {} as Record<string, number>);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <PieChart className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Your Assets</h2>
             </div>
             
             <div className="space-y-4 mb-6">
                {assets.map((asset) => (
                   <div key={asset.id} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600">
                      <div className="flex justify-between mb-2">
                         <input type="text" value={asset.name} onChange={(e) => updateAsset(asset.id, 'name', e.target.value)} className="bg-transparent font-medium text-sm w-full focus:outline-none" />
                         <button onClick={() => removeAsset(asset.id)} className="text-red-400 hover:text-red-500">
                             <Trash2 className="h-4 w-4" />
                         </button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                         <div>
                            <label className="text-[10px] uppercase text-slate-500">Value ($)</label>
                            <input type="number" value={asset.value} onChange={(e) => updateAsset(asset.id, 'value', Number(e.target.value))} className="w-full text-sm bg-white dark:bg-slate-800 rounded px-2 py-1 border border-slate-200 dark:border-slate-600" />
                         </div>
                         <div>
                            <label className="text-[10px] uppercase text-slate-500">Category</label>
                             <select value={asset.category} onChange={(e) => updateAsset(asset.id, 'category', e.target.value)} className="w-full text-sm bg-white dark:bg-slate-800 rounded px-2 py-1 border border-slate-200 dark:border-slate-600">
                                <option>Stocks</option>
                                <option>Bonds</option>
                                <option>Cash</option>
                                <option>Real Estate</option>
                                <option>Crypto</option>
                                <option>Other</option>
                             </select>
                         </div>
                      </div>
                   </div>
                ))}
                <button onClick={addAsset} className="w-full py-2 flex items-center justify-center gap-2 text-sm text-blue-600 font-medium border border-dashed border-blue-300 rounded-lg hover:bg-blue-50 transition-colors">
                    <ListPlus className="h-4 w-4" /> Add Asset
                </button>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          <div className="bg-indigo-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
             <div className="relative z-10">
                <div className="text-indigo-100 text-sm font-medium uppercase tracking-wide mb-1">Total Portfolio Value</div>
                <div className="text-5xl font-extrabold mb-8">
                   ${totalValue.toLocaleString(undefined, {maximumFractionDigits: 0})}
                </div>
                
                <div className="space-y-4">
                    {Object.entries(byCategory).map(([cat, val]) => {
                        const percent = (val / totalValue) * 100;
                        return (
                            <div key={cat}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="font-medium">{cat}</span>
                                    <span className="opacity-90">{percent.toFixed(1)}% (${val.toLocaleString()})</span>
                                </div>
                                <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-white/90 rounded-full" style={{ width: `${percent}%` }}></div>
                                </div>
                            </div>
                        );
                    })}
                </div>
             </div>
             <PieChart className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-[-10deg]" />
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Why Asset Allocation Matters</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Asset allocation is the process of deciding where to put your money. Studies show that <strong>over 90%</strong> of investment returns are determined by asset class selection (Stocks vs Bonds) rather than individual stock picking.
             </p>
             <h4 className="font-semibold text-slate-800 dark:text-white mb-2">Common Rules of Thumb:</h4>
             <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1">
                <li><strong>Age Rule:</strong> Hold your age in bonds (e.g., Age 30 = 30% Bonds, 70% Stocks). <em>(Seen as conservative today)</em>.</li>
                <li><strong>110/120 Rule:</strong> Subtract your age from 110 or 120 to get your stock allocation percentage.</li>
             </ul>
          </div>
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
