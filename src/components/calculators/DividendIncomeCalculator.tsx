'use client';

import { useState, useEffect } from 'react';
import { PieChart, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function DividendIncomeCalculator() {
  const [portfolioValue, setPortfolioValue] = useState(100000);
  const [dividendYield, setDividendYield] = useState(3.5);
  const [annualContribution, setAnnualContribution] = useState(6000); // $500/mo
  const [years, setYears] = useState(10);
  const [dividendGrowth, setDividendGrowth] = useState(5.0); // Dividend growth rate (CAGR)
  const [priceAppreciation, setPriceAppreciation] = useState(4.0); // Stock price growth
  const [reinvest, setReinvest] = useState(true);

  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [portfolioValue, dividendYield, annualContribution, years, dividendGrowth, priceAppreciation, reinvest]);

  const calculate = () => {
    let currentBalance = portfolioValue;
    // Current yield needs to track dividend per share growth vs price.
    // Simplifying: Track Income separately from Balance.
    
    // Initial Annual Income
    let currentAnnualIncome = currentBalance * (dividendYield / 100);
    
    // We iterate year by year
    for (let i = 1; i <= years; i++) {
        // 1. Income grows by Dividend Growth Rate
        // Note: If we reinvest, we buy MORE shares, which also increases income.
        // Pure dividend growth (companies raising payouts):
        // Yield * Balance isn't quite right if yield stays static but price goes up accurately.
        // Better model: 
        // Shares * DPS (Dividend Per Share).
        
        // Let's model it simply as:
        // Total Return = Price Apprec + Dividend Yield.
        // Reinvested dividends add to Principal.
        // Separately, the "Yield on Cost" grows or the Payout grows.
        
        const dividendsEarned = currentBalance * (dividendYield / 100);
        currentAnnualIncome = dividendsEarned; 
        
        // Growth of capital
        currentBalance *= (1 + priceAppreciation / 100);
        
        // Add Contribution
        currentBalance += annualContribution;

        // Reinvest?
        if (reinvest) {
            currentBalance += dividendsEarned;
        }

        // Warning: This simple model assumes Yield stays constant on the growing price, 
        // which implies dividends grow at same rate as price.
        // If we want specific Dividend Growth distinct from Price, it's complex. 
        // Let's stick to "Yield" being constant relative to Price (meaning div growth matches price growth).
    }

    // Recalculate final income based on final balance
    const finalAnnualIncome = currentBalance * (dividendYield / 100);

    setResult({
        finalBalance: currentBalance,
        annualIncome: finalAnnualIncome,
        monthlyIncome: finalAnnualIncome / 12,
        yieldOnCost: (finalAnnualIncome / (portfolioValue + (annualContribution * years))) * 100
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <PieChart className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Portfolio Details</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Portfolio Value ($)</label>
                   <input type="number" value={portfolioValue} onChange={(e) => setPortfolioValue(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Dividend Yield (%)</label>
                   <input type="number" step="0.1" value={dividendYield} onChange={(e) => setDividendYield(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Annual Contribution ($)</label>
                   <input type="number" value={annualContribution} onChange={(e) => setAnnualContribution(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Capital Appreciation (%)</label>
                   <input type="number" step="0.5" value={priceAppreciation} onChange={(e) => setPriceAppreciation(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Years to Grow</label>
                   <input type="range" min="1" max="50" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700" />
                   <div className="text-right text-sm text-slate-500">{years} Years</div>
                </div>
                <div className="flex items-center gap-2">
                   <input type="checkbox" checked={reinvest} onChange={(e) => setReinvest(e.target.checked)} id="reinvest" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-5 w-5" />
                   <label htmlFor="reinvest" className="text-sm font-medium text-slate-700 dark:text-slate-300">Reinvest Dividends (DRIP)</label>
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
                   <div className="text-emerald-100 text-sm font-medium uppercase tracking-wide mb-1">
                      Projected Annual Income
                   </div>
                   <div className="text-5xl font-extrabold mb-4">
                      ${result.annualIncome.toLocaleString(undefined, {maximumFractionDigits: 0})}
                   </div>
                   
                   <div className="grid grid-cols-2 gap-8 text-sm opacity-90 border-t border-white/20 pt-6">
                      <div>
                         <div className="text-emerald-200 mb-1">Monthly Cash Flow</div>
                         <div className="font-bold text-xl">${result.monthlyIncome.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                      </div>
                      <div>
                         <div className="text-emerald-200 mb-1">Portfolio Value</div>
                         <div className="font-bold text-xl">${result.finalBalance.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                      </div>
                   </div>
                </div>
                <PieChart className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-[-10deg]" />
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">The Snowball Effect</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Dividend investing relies on the <strong>compound growth of income</strong>. By reinvesting your dividends, you buy more shares, which pay more dividends, which buy even <em>more</em> shares.
             </p>
             <h4 className="text-md font-semibold text-slate-800 dark:text-white mb-2">Yield on Cost:</h4>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                In this simulation, your Yield on Cost is <strong>{result?.yieldOnCost.toFixed(2)}%</strong>. This means for every dollar you originally invested, you are now earning {result?.yieldOnCost.toFixed(1)} cents per year in pure cash flow.
             </p>
             <div className="flex gap-4 items-start p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-emerald-700 dark:text-emerald-300">
                   <strong>Tip:</strong> Look for "Dividend Aristocrats"—companies that have increased their dividend for 25+ consecutive years.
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
