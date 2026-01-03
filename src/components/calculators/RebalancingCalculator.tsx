'use client';

import { useState } from 'react';
import { RefreshCw, ArrowRight } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

type Position = {
  id: number;
  name: string;
  currentValue: number;
  targetPercent: number;
};

export function RebalancingCalculator() {
  const [positions, setPositions] = useState<Position[]>([
    { id: 1, name: 'Stocks (VTI)', currentValue: 7000, targetPercent: 60 },
    { id: 2, name: 'Bonds (BND)', currentValue: 2000, targetPercent: 30 },
    { id: 3, name: 'Cash', currentValue: 1000, targetPercent: 10 }
  ]);
  const [newMoney, setNewMoney] = useState(0);

  const totalValue = positions.reduce((sum, p) => sum + p.currentValue, 0) + newMoney;
  const totalTarget = positions.reduce((sum, p) => sum + p.targetPercent, 0);

  const updatePosition = (id: number, field: keyof Position, value: any) => {
     setPositions(positions.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <RefreshCw className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Current Portfolio</h2>
             </div>
             
             <div className="space-y-4 mb-6">
                {positions.map((pos) => (
                   <div key={pos.id} className="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600">
                      <div className="mb-2">
                         <input type="text" value={pos.name} onChange={(e) => updatePosition(pos.id, 'name', e.target.value)} className="bg-transparent font-medium text-sm w-full focus:outline-none" />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                         <div>
                            <label className="text-[10px] uppercase text-slate-500">Value ($)</label>
                            <input type="number" value={pos.currentValue} onChange={(e) => updatePosition(pos.id, 'currentValue', Number(e.target.value))} className="w-full text-sm bg-white dark:bg-slate-800 rounded px-2 py-1 border border-slate-200 dark:border-slate-600" />
                         </div>
                         <div>
                            <label className="text-[10px] uppercase text-slate-500">Target %</label>
                            <input type="number" value={pos.targetPercent} onChange={(e) => updatePosition(pos.id, 'targetPercent', Number(e.target.value))} className="w-full text-sm bg-white dark:bg-slate-800 rounded px-2 py-1 border border-slate-200 dark:border-slate-600" />
                         </div>
                      </div>
                   </div>
                ))}
                
                <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-100 dark:border-blue-900">
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Add New Cash to Invest ($)</label>
                   <input type="number" value={newMoney} onChange={(e) => setNewMoney(Number(e.target.value))} className="w-full px-4 py-2 rounded-lg border border-blue-200 dark:border-slate-600 dark:bg-slate-800" />
                </div>
             </div>
             
             {totalTarget !== 100 && (
                <div className="text-red-500 text-xs text-center font-bold">
                   Warning: Target percentages sum to {totalTarget}% (should be 100%)
                </div>
             )}

             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
             <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/50">
                <h3 className="font-bold text-slate-900 dark:text-white">Rebalancing Plan</h3>
             </div>
             <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                   <thead className="bg-slate-100 dark:bg-slate-800 text-slate-500">
                      <tr>
                         <th className="px-6 py-3">Asset</th>
                         <th className="px-6 py-3">Current %</th>
                         <th className="px-6 py-3">Target %</th>
                         <th className="px-6 py-3 text-right">Action Needed</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                      {positions.map((pos) => {
                         const currentTotal = totalValue - newMoney; // If measuring pure rebalance vs contribution
                         // Actually target includes new money
                         const targetVal = totalValue * (pos.targetPercent / 100);
                         const diff = targetVal - pos.currentValue;
                         const currentPercent = ((pos.currentValue / (totalValue - newMoney)) * 100) || 0; // Avoid NaN

                         return (
                            <tr key={pos.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                               <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{pos.name}</td>
                               <td className="px-6 py-4 text-slate-500">{currentPercent.toFixed(1)}%</td>
                               <td className="px-6 py-4 text-slate-500">{pos.targetPercent}%</td>
                               <td className="px-6 py-4 text-right">
                                  {diff > 0 ? (
                                     <span className="text-green-600 font-bold flex items-center justify-end gap-1">
                                        Buy ${diff.toFixed(0)} <ArrowRight className="h-3 w-3" />
                                     </span>
                                  ) : (
                                     <span className="text-red-500 font-bold flex items-center justify-end gap-1">
                                        Sell ${Math.abs(diff).toFixed(0)} <ArrowRight className="h-3 w-3" />
                                     </span>
                                  )}
                               </td>
                            </tr>
                         );
                      })}
                   </tbody>
                </table>
             </div>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Rebalancing Strategy</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                This tool helps you calculate which assets to Buy or Sell to return your portfolio to its intended risk profile.
             </p>
             <h4 className="font-semibold text-slate-800 dark:text-white mb-2">Using New Money:</h4>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                The most tax-efficient way to rebalance is to buy underweighted assets with <strong>new contributions</strong> (the "New Cash" field above) rather than selling winners, which triggers capital gains taxes.
             </p>
          </div>
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
