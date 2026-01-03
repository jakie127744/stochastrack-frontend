'use client';

import { useState } from 'react';
import { Briefcase, Activity, HelpCircle } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';
import { CalculatorGuide } from './CalculatorGuide';

export function SafeWithdrawalCalculator() {
  const [portfolio, setPortfolio] = useState(1000000);
  const [annualSpend, setAnnualSpend] = useState(40000);
  const [withdrawalRate, setWithdrawalRate] = useState(4.0);
  const [annualReturn, setAnnualReturn] = useState(7.0);
  const [inflation, setInflation] = useState(3.0);
  
  // Handlers for bidirectional sync
  const handleSpendChange = (value: number) => {
     setAnnualSpend(value);
     setWithdrawalRate((value / portfolio) * 100);
  };

  const handleRateChange = (value: number) => {
     setWithdrawalRate(value);
     setAnnualSpend((value / 100) * portfolio);
  };

  const handlePortfolioChange = (value: number) => {
     setPortfolio(value);
     // Keep rate constant, update spend
     setAnnualSpend((withdrawalRate / 100) * value);
  };

  const rate = withdrawalRate;
  
  // Calculate Solvency Duration
  let duration = "";
  let balance = portfolio;
  let currentSpend = annualSpend;
  let years = 0;
  const LIMIT = 60;
  
  // Simple deterministic simulation
  while (years < LIMIT && balance > 0) {
      // 1. Withdraw (Start of Year)
      balance -= currentSpend;
      
      // Check if broke
      if (balance < 0) break;
      
      // 2. Growth (End of Year)
      balance *= (1 + annualReturn / 100);
      
      // 3. Inflation adjust spend for next year
      currentSpend *= (1 + inflation / 100);
      
      years++;
  }
  
  duration = years >= LIMIT ? "Forever (60+ Years)" : `${years} Years`;

  let riskLevel = 'Safe';
  let color = 'bg-blue-600';
  if (rate > 3.5 && rate <= 4.0) { riskLevel = 'Standard (4% Rule)'; color = 'bg-emerald-600'; }
  if (rate > 4.0 && rate <= 5.0) { riskLevel = 'Aggressive'; color = 'bg-orange-500'; }
  if (rate > 5.0) { riskLevel = 'Dangerous'; color = 'bg-red-600'; }

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
       <div className="xl:col-span-1">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <div className="flex items-center gap-2 mb-6 text-slate-900 dark:text-white">
                <Briefcase className="h-6 w-6 text-blue-500" />
                <h2 className="text-xl font-bold">FIRE Parameters</h2>
             </div>
             <div className="space-y-6">
                <div>
                   <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Total Nest Egg ($)</label>
                   <input type="number" value={portfolio} onChange={(e) => handlePortfolioChange(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                   <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Annual Spend ($)</label>
                      <input type="number" value={Math.round(annualSpend)} onChange={(e) => handleSpendChange(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                   </div>
                   <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Withdrawal Rate (%)</label>
                      <input type="number" step="0.1" value={withdrawalRate.toFixed(2)} onChange={(e) => handleRateChange(Number(e.target.value))} className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
                   </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                    <div>
                       <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mb-2 min-h-[2rem] flex items-center">Assumed Return (%)</label>
                       <input type="number" step="0.1" value={annualReturn} onChange={(e) => setAnnualReturn(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white text-sm" />
                    </div>
                    <div>
                       <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 uppercase mb-2 min-h-[2rem] flex items-center">Inflation (%)</label>
                       <input type="number" step="0.1" value={inflation} onChange={(e) => setInflation(Number(e.target.value))} className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:bg-slate-700 dark:border-slate-600 dark:text-white text-sm" />
                    </div>
                </div>
             </div>
             
             <div className="mt-6">
                <AdSlot variant="rectangle" />
             </div>
             
             <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
                <AdSlot variant="rectangle" />
             </div>
          </div>
       </div>

       <div className="xl:col-span-2 space-y-6">
          <div className={`${color} rounded-2xl p-8 text-white shadow-lg relative overflow-hidden transition-colors`}>
             <div className="relative z-10">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="text-white/80 text-sm font-medium uppercase tracking-wide mb-1">
                           Withdrawal Rate
                        </div>
                        <div className="text-5xl font-extrabold mb-4">
                           {rate.toFixed(2)}%
                        </div>
                        <div className="inline-block px-4 py-2 bg-white/20 rounded-lg text-lg font-bold backdrop-blur-sm">
                           Risk Level: {riskLevel}
                        </div>
                    </div>
                    <div className="text-right hidden sm:block">
                        <div className="text-white/80 text-sm font-medium uppercase tracking-wide mb-1 flex items-center justify-end gap-1">
                            Est. Solvency
                            <div className="group relative inline-block">
                                <HelpCircle className="h-3.5 w-3.5 cursor-help" />
                                <div className="invisible group-hover:visible absolute right-0 top-full mt-2 w-64 p-3 bg-slate-900 text-white text-xs rounded-lg shadow-xl z-50 border border-slate-700">
                                    How long your portfolio will last at this withdrawal rate, accounting for growth and inflation. Based on a simple year-by-year simulation.
                                    <div className="absolute -top-1 right-2 w-2 h-2 bg-slate-900 border-l border-t border-slate-700 transform rotate-45"></div>
                                </div>
                            </div>
                        </div>
                        <div className="text-3xl font-bold">{duration}</div>
                        <div className="text-xs text-white/60 mt-1">Assuming {annualReturn}% Growth</div>
                    </div>
                </div>
                
                {/* Mobile view for solvency */}
                <div className="mt-6 pt-6 border-t border-white/20 sm:hidden">
                    <div className="text-white/80 text-sm font-medium uppercase tracking-wide mb-1 flex items-center gap-1">
                        Est. Solvency
                        <div className="group relative inline-block">
                            <HelpCircle className="h-3.5 w-3.5 cursor-help" />
                            <div className="invisible group-hover:visible absolute left-0 top-full mt-2 w-64 p-3 bg-slate-900 text-white text-xs rounded-lg shadow-xl z-50 border border-slate-700">
                                How long your portfolio will last at this withdrawal rate, accounting for growth and inflation. Based on a simple year-by-year simulation.
                                <div className="absolute -top-1 left-4 w-2 h-2 bg-slate-900 border-l border-t border-slate-700 transform rotate-45"></div>
                            </div>
                        </div>
                    </div>
                    <div className="text-3xl font-bold">{duration}</div>
                    <div className="text-xs text-white/60 mt-1">Assuming {annualReturn}% Growth</div>
                </div>
             </div>
             <Activity className="absolute right-[-20px] bottom-[-20px] h-48 w-48 text-white opacity-10 rotate-[-10deg]" />
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
             <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Understanding Safe Withdrawal Rates</h3>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                The safest rate is generally considered to be <strong>3-3.5%</strong> for indefinite retirement (40+ years). The classic <strong>4% Rule</strong> is designed for 30 years and has a 95% historical success rate.
             </p>
             <h4 className="font-semibold text-slate-800 dark:text-white mb-2">Sequence of Returns Risk:</h4>
             <p className="text-slate-600 dark:text-slate-400 mb-4">
                Withdrawing too much during a market crash early in retirement can deplete your portfolio. Lower withdrawal rates provide a buffer against this risk.
             </p>
          </div>
          
          <CalculatorGuide tips={[
            {
              title: "The 4% Rule",
              description: "The classic safe withdrawal rate. Trinity Study showed that withdrawing 4% annually (adjusted for inflation) gave a 95% success rate over 30 years. For longer retirements, consider 3-3.5%."
            },
            {
              title: "Sequence of Returns Risk",
              description: "Market crashes early in retirement are devastating. If you retire into a bear market, a high withdrawal rate can permanently deplete your portfolio. Lower rates provide a safety buffer."
            },
            {
              title: "Dynamic Withdrawal",
              description: "Instead of fixed 4%, adjust spending based on portfolio performance. Cut back 10-20% during down years, increase during boom years. This flexibility dramatically improves success rates."
            },
            {
              title: "The 25x Rule",
              description: "To sustain a 4% withdrawal rate indefinitely, you need 25x your annual expenses saved (100 / 4 = 25). Want to spend $40k/year? You need $1 million (40k × 25)."
            }
          ]} />
          
          <div className="mt-8">
              <AdSlot variant="rectangle" />
          </div>
       </div>
    </div>
  );
}
