'use client';

import { useState, useEffect } from 'react';
import { Building, HelpCircle, DollarSign, Home } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';

export function RentVsBuyCalculator() {
  const [homePrice, setHomePrice] = useState(400000);
  const [rentPrice, setRentPrice] = useState(2500);
  const [years, setYears] = useState(7);
  const [appreciation, setAppreciation] = useState(3);
  const [rentIncrease, setRentIncrease] = useState(3);
  const [mortgageRate, setMortgageRate] = useState(6.5);
  
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [homePrice, rentPrice, years, appreciation, rentIncrease, mortgageRate]);

  const calculate = () => {
     // Buying Costs
     const downPayment = homePrice * 0.20;
     const loanAmount = homePrice - downPayment;
     const r = mortgageRate / 100 / 12;
     const n = 30 * 12;
     
     let monthlyMortgage = 0;
     if (r > 0) monthlyMortgage = loanAmount * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
     
     // Simplified Ownership Costs: P&I + 1% Maintenance + 1% Property Tax + 0.5% Insurance
     const annualMaintenance = homePrice * 0.01;
     const annualTax = homePrice * 0.01;
     const annualInsurance = homePrice * 0.005;
     const monthlyOwnershipExtra = (annualMaintenance + annualTax + annualInsurance) / 12;
     
     let totalBuyingCost = downPayment + (homePrice * 0.03); // Closing costs
     let equity = downPayment;
     let currentHomeValue = homePrice;
     let remainingLoan = loanAmount;

     // Renting Costs
     let totalRentCost = 0;
     let currentRent = rentPrice;
     
     // Investment Opportunity Cost (investing the down payment instead)
     let investedSavings = downPayment + (homePrice * 0.03); 
     const investmentReturn = 0.07; // Assumed 7% return on S&P 500

     for (let year = 1; year <= years; year++) {
        // Buying Logic
        currentHomeValue *= (1 + appreciation / 100);
        
        let interestPaidYear = 0;
        let principalPaidYear = 0;
        for (let m = 0; m < 12; m++) {
           const interest = remainingLoan * r;
           const principal = monthlyMortgage - interest;
           remainingLoan -= principal;
           interestPaidYear += interest;
           principalPaidYear += principal;
        }
        
        const yearCostBuy = (monthlyMortgage * 12) + annualMaintenance + annualTax + annualInsurance;
        totalBuyingCost += yearCostBuy;
        equity = currentHomeValue - remainingLoan;

        // Renting Logic
        totalRentCost += currentRent * 12;
        currentRent *= (1 + rentIncrease / 100);
        
        // Invest Savings Logic (Renters invest the difference? Simplified: just compounding the initial capital)
        investedSavings *= (1 + investmentReturn);
     }
     
     const netCostBuy = totalBuyingCost - equity; // Cost minus what you get back
     const netCostRent = totalRentCost - (investedSavings - (downPayment + (homePrice * 0.03))); // Cost minus investment gains
     
     setResult({
        netCostBuy,
        netCostRent,
        cheaperOption: netCostBuy < netCostRent ? 'buy' : 'rent',
        savings: Math.abs(netCostBuy - netCostRent)
     });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <Home className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">Comparison Details</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Home Price ($)</label>
                   <input type="number" value={homePrice} onChange={(e) => setHomePrice(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Monthly Rent ($)</label>
                   <input type="number" value={rentPrice} onChange={(e) => setRentPrice(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Duration (Years)</label>
                   <input type="range" min="1" max="30" value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700" />
                   <div className="text-right text-sm text-slate-500">{years} Years</div>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-200 mb-4">Assumptions (%)</h3>
                    <div className="grid grid-cols-2 gap-4">
                       <div>
                          <label className="block text-xs text-slate-500 mb-1">Mortgage Rate</label>
                          <input type="number" value={mortgageRate} onChange={(e) => setMortgageRate(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white text-sm" />
                       </div>
                       <div>
                          <label className="block text-xs text-slate-500 mb-1">Home Appreciation</label>
                          <input type="number" value={appreciation} onChange={(e) => setAppreciation(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white text-sm" />
                       </div>
                    </div>
                </div>
             </div>
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          {result && (
             <div className={`rounded-2xl p-8 text-white shadow-lg relative overflow-hidden transition-colors ${result.cheaperOption === 'buy' ? 'bg-indigo-600' : 'bg-emerald-600'}`}>
                <div className="relative z-10">
                   <div className="text-white/80 text-sm font-medium uppercase tracking-wide mb-1">
                      Over {years} years, it is cheaper to
                   </div>
                   <div className="text-5xl font-extrabold mb-4 capitalize">
                      {result.cheaperOption}
                   </div>
                   <div className="mb-6 text-xl opacity-90">
                      You save approx <span className="font-bold text-yellow-300">${result.savings.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
                   </div>
                   
                   <div className="grid grid-cols-2 gap-8 text-sm opacity-90 border-t border-white/20 pt-6">
                      <div>
                         <div className="text-white/70 mb-1">Net Cost to Buy</div>
                         <div className="font-bold text-xl">${result.netCostBuy.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                         <p className="text-xs mt-1 text-white/60">Includes equity gained</p>
                      </div>
                      <div>
                         <div className="text-white/70 mb-1">Net Cost to Rent</div>
                         <div className="font-bold text-xl">${result.netCostRent.toLocaleString(undefined, {maximumFractionDigits: 0})}</div>
                         <p className="text-xs mt-1 text-white/60">Includes investment gains</p>
                      </div>
                   </div>
                </div>
                {result.cheaperOption === 'buy' 
                   ? <Home className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-indigo-500 opacity-20 rotate-[-10deg]" />
                   : <Building className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-emerald-500 opacity-20 rotate-[-10deg]" />
                }
             </div>
          )}

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Rent vs Buy Analysis</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Buying builds equity, but renting offers flexibility and lower upfront costs. This calculator compares the <strong>Unrecoverable Costs</strong> of both:
             </p>
             <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 mb-4 space-y-1">
                <li><strong>Buying Unrecoverable:</strong> Mortgage Interest, Property Tax, Maintenance, Insurance, Closing Costs.</li>
                <li><strong>Renting Unrecoverable:</strong> Monthly Rent Payments.</li>
             </ul>
             <div className="flex gap-4 items-start p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <HelpCircle className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-blue-700 dark:text-blue-300">
                   <strong>Tip:</strong> If you plan to move within 5 years, renting is often cheaper due to the high closing costs of buying and selling.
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
