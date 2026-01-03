"use client";

import { useState } from 'react';
import { PriceChart } from '@/components/PriceChart';
import { AdSlot } from '@/components/AdSlot';
import { Loader2, DollarSign, Clock, Activity, Shield, TrendingUp, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { API_URL } from '@/lib/api-config';

export default function PortfolioPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  
  // Form State
  const [mode, setMode] = useState<'robo' | 'custom'>('robo');
  
  // Robo State
  const [capital, setCapital] = useState(10000);
  const [years, setYears] = useState(5);
  const [risk, setRisk] = useState('medium');
  const [goal, setGoal] = useState('growth');

  // Custom State
  const [customAssets, setCustomAssets] = useState<{ticker: string, weight: number}[]>([
    { ticker: 'AAPL', weight: 50 },
    { ticker: 'GOOGL', weight: 50 }
  ]);

  const addAsset = () => {
    if (customAssets.length < 5) {
      setCustomAssets([...customAssets, { ticker: '', weight: 0 }]);
    }
  };

  const removeAsset = (index: number) => {
    const newAssets = [...customAssets];
    newAssets.splice(index, 1);
    setCustomAssets(newAssets);
  };

  const updateAsset = (index: number, field: 'ticker'|'weight', value: any) => {
    const newAssets = [...customAssets];
    if (field === 'ticker') newAssets[index].ticker = value.toUpperCase();
    if (field === 'weight') newAssets[index].weight = Number(value);
    setCustomAssets(newAssets);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    let payload: any = {
      initial_capital: capital,
      years: years,
      risk_tolerance: risk, // Still required by backend type, but ignored if custom_weights present
      goal: goal
    };

    if (mode === 'custom') {
      // Validate Custom
      const totalWeight = customAssets.reduce((sum, a) => sum + a.weight, 0);
      if (Math.abs(totalWeight - 100) > 1) {
        setLoading(false);
        alert(`Total allocation must equal 100%. Current: ${totalWeight}%`);
        return;
      }
      if (customAssets.some(a => !a.ticker)) {
         setLoading(false);
         alert("Please define all ticker symbols.");
         return;
      }

      // Convert to dictionary {Ticker: 0.5}
      const weightsDict: any = {};
      customAssets.forEach(a => {
        weightsDict[a.ticker] = a.weight / 100;
      });
      payload.custom_weights = weightsDict;
    }

    try {
      const res = await fetch(`${API_URL}/api/portfolio/optimize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (res.ok) {
        const data = await res.json();
        setResult(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white sm:text-5xl sm:tracking-tight lg:text-6xl">
            Portfolio Mixer
          </h1>
          <p className="max-w-xl mt-5 mx-auto text-xl text-slate-500 dark:text-slate-400">
            Design your ideal portfolio. We'll simulate thousands of future scenarios to find the best mix for your goals.
          </p>
          
          {/* Mode Toggle */}
          <div className="flex justify-center mt-8">
             <div className="bg-slate-200 dark:bg-slate-700 p-1 rounded-xl inline-flex">
                <button
                   onClick={() => setMode('robo')}
                   className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'robo' ? 'bg-white dark:bg-slate-600 shadow text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                >
                   Robo-Advisor
                </button>
                <button
                   onClick={() => setMode('custom')}
                   className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${mode === 'custom' ? 'bg-white dark:bg-slate-600 shadow text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'}`}
                >
                   DIY Custom
                </button>
             </div>
          </div>
        </div>

        <div className="mb-8">
          <AdSlot variant="rectangle" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <h2 className="text-xl font-bold mb-6 text-slate-900 dark:text-white">
                {mode === 'robo' ? 'Configuration' : 'Build Your Portfolio'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Capital */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Initial Capital
                  </label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-slate-500 sm:text-sm">$</span>
                    </div>
                    <input
                      type="number"
                      value={capital}
                      onChange={(e) => setCapital(Number(e.target.value))}
                      className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-7 pr-12 sm:text-sm border-slate-300 rounded-xl py-3 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                      placeholder="10000"
                    />
                  </div>
                </div>

                {/* Time Horizon */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Time Horizon: {years} Years
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="30"
                    value={years}
                    onChange={(e) => setYears(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer dark:bg-slate-700"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>1y</span>
                    <span>15y</span>
                    <span>30y</span>
                  </div>
                </div>

                {/* ROBO MODE INPUTS */}
                {mode === 'robo' && (
                 <>
                   {/* Risk Tolerance */}
                   <div>
                     <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                       Risk Tolerance
                     </label>
                     <div className="grid grid-cols-3 gap-3">
                       {['Low', 'Medium', 'High'].map((r) => (
                         <button
                           key={r}
                           type="button"
                           onClick={() => setRisk(r.toLowerCase())}
                           className={`py-2 px-4 rounded-xl text-sm font-medium border transition-colors ${
                             risk === r.toLowerCase()
                               ? 'bg-blue-50 border-blue-500 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400'
                               : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-300'
                           }`}
                         >
                           {r}
                         </button>
                       ))}
                     </div>
                   </div>

                   {/* Goal */}
                   <div>
                     <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">
                       Primary Goal
                     </label>
                     <div className="grid grid-cols-2 gap-3">
                       <button
                         type="button"
                         onClick={() => setGoal('growth')}
                         className={`py-3 px-4 rounded-xl text-sm font-medium border transition-colors flex items-center justify-center gap-2 ${
                           goal === 'growth'
                             ? 'bg-green-50 border-green-500 text-green-700 dark:bg-green-900/20 dark:text-green-400'
                             : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-300'
                         }`}
                       >
                         <TrendingUp className="h-4 w-4" /> Growth
                       </button>
                       <button
                         type="button"
                         onClick={() => setGoal('income')}
                         className={`py-3 px-4 rounded-xl text-sm font-medium border transition-colors flex items-center justify-center gap-2 ${
                           goal === 'income'
                             ? 'bg-purple-50 border-purple-500 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400'
                             : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 dark:bg-slate-700 dark:border-slate-600 dark:text-slate-300'
                         }`}
                       >
                         <Wallet className="h-4 w-4" /> Income
                       </button>
                     </div>
                   </div>
                 </>
                )}

                {/* CUSTOM MODE INPUTS */}
                {mode === 'custom' && (
                  <div className="space-y-4">
                     <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Asset Allocation (Max 5)
                     </label>
                     <div className="space-y-3">
                        {customAssets.map((asset, idx) => (
                           <div key={idx} className="flex gap-2 items-center">
                              <input 
                                type="text" 
                                placeholder="Ticker (e.g SPY)" 
                                value={asset.ticker}
                                onChange={(e) => updateAsset(idx, 'ticker', e.target.value)}
                                className="flex-1 min-w-0 block w-full px-3 py-2 sm:text-sm border-slate-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white uppercase placeholder-slate-400"
                              />
                              <div className="relative w-24">
                                <input 
                                  type="number" 
                                  placeholder="%" 
                                  value={asset.weight}
                                  onChange={(e) => updateAsset(idx, 'weight', e.target.value)}
                                  className="block w-full pl-3 pr-8 py-2 sm:text-sm border-slate-300 rounded-lg dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                                />
                                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                  <span className="text-slate-500 sm:text-sm">%</span>
                                </div>
                              </div>
                              {customAssets.length > 1 && (
                                <button type="button" onClick={() => removeAsset(idx)} className="p-2 text-slate-400 hover:text-red-500">
                                   &times;
                                </button>
                              )}
                           </div>
                        ))}
                     </div>
                     
                     {customAssets.length < 5 && (
                       <button
                         type="button"
                         onClick={addAsset}
                         className="w-full py-2 border-2 border-dashed border-slate-300 rounded-xl text-sm font-medium text-slate-500 hover:border-slate-400 hover:text-slate-600 dark:border-slate-600 dark:text-slate-400"
                       >
                         + Add Asset
                       </button>
                     )}
                     
                     <div className={`text-sm text-right font-medium ${customAssets.reduce((sum, a) => sum + a.weight, 0) === 100 ? 'text-green-600' : 'text-amber-500'}`}>
                        Total: {customAssets.reduce((sum, a) => sum + a.weight, 0)}%
                     </div>
                  </div>
                )}

                <Button type="submit" disabled={loading} className="w-full py-6 text-lg rounded-xl">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Simulating...
                    </>
                  ) : (
                    'Generate Portfolio'
                  )}
                </Button>
                </form>
                <div className="mt-8">
                   <AdSlot variant="rectangle" />
                </div>
            </div>
            
            {/* Sidebar SEO Box */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 mt-6">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Why Monte Carlo?</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
                  Traditional calculators use a fixed return (e.g., 8%). Monte Carlo runs 1,000 different simulations to show you the *range* of possible outcomes.
                </p>
                <div className="border-t border-slate-100 dark:border-slate-700 pt-4">
                  <h4 className="font-semibold text-xs uppercase text-slate-400 mb-1">Key Metrics</h4>
                  <ul className="text-xs text-slate-500 space-y-1">
                    <li>• <strong>Median:</strong> Most likely outcome.</li>
                    <li>• <strong>VaR:</strong> Capital at risk (Worst 5%).</li>
                  </ul>
                </div>
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-2 space-y-6">
             {/* ... */}
            {!result && !loading && (
              <div className="h-full flex flex-col items-center justify-center p-12 text-center text-slate-400 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 border-dashed">
                <Shield className="h-16 w-16 mb-4 text-slate-300" />
                <h3 className="text-lg font-medium text-slate-900 dark:text-white">Ready to Simulate</h3>
                <p className="max-w-sm mx-auto mt-2">Configure your preferences and we'll build a custom portfolio model for you.</p>
              </div>
            )}

            {/* Error State */}
            {result?.error && (
              <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 rounded-md">
                 <div className="flex">
                    <div className="flex-shrink-0">
                       <Shield className="h-5 w-5 text-red-500" />
                    </div>
                    <div className="ml-3">
                       <h3 className="text-sm font-medium text-red-800 dark:text-red-200">Simulation Error</h3>
                       <div className="mt-2 text-sm text-red-700 dark:text-red-300">
                          {result.error} (Likely due to missing data for one of the tickers).
                       </div>
                    </div>
                 </div>
              </div>
            )}

            {result && !result.error && (
              <>
                {/* Summary Card */}
                <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{result.label}</h2>
                      <p className="text-slate-500 dark:text-slate-400 mt-1">{result.description}</p>
                    </div>
                    <div className="mt-4 md:mt-0 flex gap-4">
                       <div className="text-right">
                          <div className="text-sm text-slate-500">Projected Portfolio Value</div>
                          <div className="text-2xl font-bold text-blue-600">
                            ${result.simulation?.percentile_50?.[result.simulation.percentile_50.length - 1]?.toLocaleString(undefined, {maximumFractionDigits: 0}) || 'N/A'}
                          </div>
                          <div className="text-xs text-slate-400">Median Outcome</div>
                       </div>
                    </div>
                  </div>

                  {/* Allocation Tickers */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                     {Object.entries(result.allocation).map(([ticker, weight]: [string, any]) => (
                        <div key={ticker} className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-xl border border-slate-100 dark:border-slate-600">
                           <div className="text-lg font-bold text-slate-900 dark:text-white">{ticker}</div>
                           <div className="text-sm text-slate-500 dark:text-slate-400">{(weight * 100).toFixed(0)}% Allocation</div>
                        </div>
                     ))}
                  </div>

                  {/* Mid-Content Ad */}
                  <div className="mb-8">
                     <AdSlot variant="rectangle" />
                  </div>
                </div>

                {/* Simulation Chart */}
                <PriceChart 
                   history={result.simulation.history}
                   meanPath={result.simulation.percentile_50}
                   upperPath={result.simulation.percentile_95}
                   lowerPath={result.simulation.percentile_5}
                   days={years * 252}
                />
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                   <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-2xl border border-green-100 dark:border-green-800">
                      <div className="text-green-800 dark:text-green-300 font-semibold mb-1">Probability of Gain</div>
                      <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                        {result.simulation?.prob_gain !== undefined ? Math.round(result.simulation.prob_gain * 100) : '--'}%
                      </div>
                      <p className="text-xs text-green-700 dark:text-green-500 mt-2">Likelihood your portfolio is worth more than initial capital.</p>
                   </div>
                   
                   <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border border-blue-100 dark:border-blue-800">
                      <div className="text-blue-800 dark:text-blue-300 font-semibold mb-1">Median Annual Return</div>
                      <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                        {((Math.pow(result.simulation.percentile_50[result.simulation.percentile_50.length - 1] / capital, 1/years) - 1) * 100).toFixed(1)}%
                      </div>
                      <p className="text-xs text-blue-700 dark:text-blue-500 mt-2">Estimated Compound Annual Growth Rate (CAGR).</p>
                   </div>
                   
                    <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-2xl border border-red-100 dark:border-red-800">
                      <div className="text-red-800 dark:text-red-300 font-semibold mb-1">Worst Case (VaR)</div>
                      <div className="text-3xl font-bold text-red-600 dark:text-red-400">
                        ${result.simulation?.lower_5?.toLocaleString(undefined, {maximumFractionDigits: 0}) || 'N/A'}
                      </div>
                      <p className="text-xs text-red-700 dark:text-red-500 mt-2">Value in bottom 5% of outcomes (Capital at Risk).</p>
                   </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* SEO Content Section */}
        <div className="mt-16 border-t border-slate-200 dark:border-slate-800 pt-12">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Understanding Your Portfolio Simulation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-slate-600 dark:text-slate-400">
               <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">What is Monte Carlo Simulation?</h3>
                  <p className="mb-4">
                     Our Portfolio Mixer uses Monte Carlo simulation to project future wealth. Unlike standard retirement calculators that assume a flat 7-8% return, we analyze the historical volatility and correlations of your selected assets (Stocks, ETFs, Bonds) to generate 1,000 unique market scenarios.
                  </p>
                  <p>
                     This allows us to estimate the <strong>Probability of Gain</strong> and the <strong>Value at Risk (VaR)</strong>—metrics that are critical for understanding the true risk profile of your investments over time.
                  </p>
               </div>
               <div>
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Growth vs. Income Strategies</h3>
                  <p className="mb-4">
                     <strong>Growth Portfolios</strong> focus on capital appreciation, typically holding assets like Tech Stocks (QQQ) or broad market US Equities (VTI). These have higher volatility but higher potential returns.
                  </p>
                  <p>
                     <strong>Income Portfolios</strong> prioritize cash flow and capital preservation, utilizing Dividend Aristocrats (SCHD), REITs (O), and Bonds (BND). These are usually more stable but may have lower total appreciation.
                  </p>
               </div>
            </div>
            
            <div className="mt-12">
               <AdSlot variant="rectangle" />
            </div>
        </div>
      </div>
    </div>
  );
}
