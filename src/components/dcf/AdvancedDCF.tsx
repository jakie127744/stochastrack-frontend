"use client";

import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Info, Table, Grid, Calculator, Percent, Download } from 'lucide-react';
import { Tooltip } from "@/components/Tooltip";

interface Projection {
  year: number;
  revenue: number;
  fcf: number;
  pv: number;
  growth: number;
  margin: number;
}

interface Sensitivity {
  columns: number[]; // Growth Rates
  rows: { wacc: number; prices: number[] }[];
}

interface DCFData {
  symbol: string;
  dcf_price: number;
  current_price: number;
  upside: number;
  buy_target: number;
  scenarios: {
    conservative: number;
    base: number;
    optimistic: number;
  };
  assumptions: {
    wacc: number;
    tax_rate: number;
    terminal_growth: number;
    growth_rate_start: number;
    target_margin: number;
    delta_nwc_pct?: number;
  };
  projections: Projection[];
  sensitivity: Sensitivity;
}

export function AdvancedDCF({ data }: { data: DCFData | null }) {
  const [activeTab, setActiveTab] = useState<'summary' | 'forecast' | 'sensitivity' | 'methodology'>('summary');

  if (!data) return null;



  const handleDownload = () => {
    if (!data) return;
    
    const csvContent = [
        ["valuation_summary"],
        ["Fair Value", data.dcf_price],
        ["Current Price", data.current_price],
        ["Upside (%)", data.upside],
        ["Buy Target (20% MoS)", data.buy_target],
        [],
        ["scenarios"],
        ["Conservative", data.scenarios.conservative],
        ["Base Case", data.scenarios.base],
        ["Optimistic", data.scenarios.optimistic],
        [],
        ["assumptions"],
        ["WACC (%)", data.assumptions.wacc],
        ["Target Margin (%)", data.assumptions.target_margin],
        ["Terminal Growth (%)", data.assumptions.terminal_growth],
        ["Tax Rate (%)", data.assumptions.tax_rate],
        ["Initial Growth (%)", data.assumptions.growth_rate_start],
        ["Delta NWC (%)", data.assumptions.delta_nwc_pct],
        [],
        ["projections_year_by_year"],
        ["Year", "Revenue", "Growth (%)", "Margin (%)", "FCF", "PV of FCF"],
        ...data.projections.map(p => [
            p.year,
            p.revenue,
            (p.growth * 100).toFixed(2),
            (p.margin * 100).toFixed(2),
            p.fcf,
            p.pv
        ])
    ].map(e => e.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${data.symbol}_DCF_Report.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const isUndervalued = data.dcf_price > data.current_price;
  const color = isUndervalued ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400';
  const bgColor = isUndervalued ? 'bg-green-50 dark:bg-green-900/20' : 'bg-red-50 dark:bg-red-900/20';
  const borderColor = isUndervalued ? 'border-green-200 dark:border-green-800' : 'border-red-200 dark:border-red-800';
  // ... rest of vars ...

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <DollarSign className="h-6 w-6 text-blue-600" />
              Discounted Cash Flow Model
           </h2>
           <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              10-Year Discounted Cash Flow valuation with WACC & Sensitivity Analysis.
           </p>
        </div>
        
        <div className="flex items-center gap-3">
             {/* Download Button */}
            <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                title="Download CSV Report"
            >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Export</span>
            </button>

            {/* Tab Switcher */}
            <div className="flex p-1 bg-slate-100 dark:bg-slate-700 rounded-lg">
           <button 
             onClick={() => setActiveTab('summary')}
             className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'summary' ? 'bg-white dark:bg-slate-600 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
           >
             Summary
           </button>
           <button 
             onClick={() => setActiveTab('forecast')}
             className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'forecast' ? 'bg-white dark:bg-slate-600 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
           >
             Forecast
           </button>
           <button 
             onClick={() => setActiveTab('sensitivity')}
             className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${activeTab === 'sensitivity' ? 'bg-white dark:bg-slate-600 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'}`}
           >
             Sensitivity
           </button>
        </div>
      </div>
    </div>

      <div className="p-6">
         {/* SUMMARY TAB */}
         {activeTab === 'summary' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Left: Valuation Result */}
                  <div className={`p-6 rounded-xl border ${borderColor} ${bgColor} flex flex-col justify-center items-center text-center`}>
                      <div className="text-sm font-bold uppercase tracking-wider mb-1 opacity-70 flex items-center gap-1">
                         Fair Value Estimate
                         <Tooltip content="The estimated intrinsic value per share based on the sum of discounted future cash flows."><Info className="h-3 w-3 text-slate-400" /></Tooltip>
                      </div>
                      <div className={`text-5xl font-extrabold mb-1 ${color}`}>
                         ${data.dcf_price.toFixed(2)}
                      </div>
                      <div className={`flex items-center gap-2 font-bold px-3 py-1 rounded-full bg-white/50 dark:bg-black/20 ${color} mb-4`}>
                         {isUndervalued ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                         {data.upside > 0 ? '+' : ''}{data.upside}% {isUndervalued ? 'Upside' : 'Overvalued'}
                      </div>
                      
                      {/* Margin of Safety Target */}
                       <div className="w-full pt-4 border-t border-slate-200 dark:border-slate-700/50">
                          <div className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-1 flex items-center justify-center gap-1">
                             Buy Target (20% Safety)
                             <Tooltip content="The recommended entry price. It includes a 20% discount to the Fair Value to protect against model errors or unforeseen risks."><Info className="h-3 w-3 text-slate-400" /></Tooltip>
                          </div>
                          <div className="text-2xl font-bold text-slate-800 dark:text-slate-200">
                             ${data.buy_target?.toFixed(2) || (data.dcf_price * 0.8).toFixed(2)}
                          </div>
                       </div>
                   </div>

                   {/* Right: Scenarios % Assumptions */}
                   <div className="space-y-6">
                      {/* Scenarios */}
                      <div>
                          <h3 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-3">
                              <Grid className="h-4 w-4" /> Valuation Scenarios
                              <Tooltip content="Sensitivity analysis showing how valuation changes with different WACC and Growth assumptions."><Info className="h-3 w-3 text-slate-400" /></Tooltip>
                          </h3>
                          <div className="grid grid-cols-3 gap-2">
                              <div className="p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700 text-center relative group cursor-help">
                                  <div className="text-xs text-slate-500 mb-1">Conservative</div>
                                  <div className="font-bold text-slate-700 dark:text-slate-300">
                                      ${data.scenarios?.conservative.toFixed(2) || '-'}
                                  </div>
                                  {/* Custom Tooltip using title for simplicity or tooltip component if needed, but sticking to pattern */}
                                  <div className="absolute opacity-0 group-hover:opacity-100 bg-black text-white text-xs p-2 rounded -top-12 left-0 right-0 z-10 pointer-events-none transition-opacity">
                                     Higher WACC (+0.5%), Lower Growth (-0.5%)
                                  </div>
                              </div>
                              <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800 text-center ring-2 ring-blue-500/20 relative group cursor-help">
                                  <div className="text-xs text-blue-600 dark:text-blue-400 font-bold mb-1">Base Case</div>
                                  <div className="font-bold text-blue-700 dark:text-blue-300">
                                      ${data.scenarios?.base.toFixed(2) || data.dcf_price.toFixed(2)}
                                  </div>
                                   <div className="absolute opacity-0 group-hover:opacity-100 bg-black text-white text-xs p-2 rounded -top-8 left-0 right-0 z-10 pointer-events-none transition-opacity">
                                     Standard Assumptions
                                  </div>
                              </div>
                               <div className="p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700 text-center relative group cursor-help">
                                  <div className="text-xs text-slate-500 mb-1">Optimistic</div>
                                  <div className="font-bold text-slate-700 dark:text-slate-300">
                                      ${data.scenarios?.optimistic.toFixed(2) || '-'}
                                  </div>
                                   <div className="absolute opacity-0 group-hover:opacity-100 bg-black text-white text-xs p-2 rounded -top-12 left-0 right-0 z-10 pointer-events-none transition-opacity">
                                     Lower WACC (-0.5%), Higher Growth (+0.5%)
                                  </div>
                              </div>
                          </div>
                      </div>

                      {/* Assumptions */}
                      <div>
                      <h3 className="font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2 mb-3">
                         <Info className="h-4 w-4" /> Key Assumptions
                      </h3>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                          <div className="p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
                             <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase flex items-center gap-1">
                                Target Margin
                                <Tooltip content="The Free Cash Flow margin the company is expected to reach by Year 5."><Info className="h-3 w-3 text-slate-400" /></Tooltip>
                             </div>
                             <div className="font-mono font-medium">{data.assumptions.target_margin}%</div>
                          </div>
                           <div className="p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
                             <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase flex items-center gap-1">
                                WACC
                                <Tooltip content="Weighted Average Cost of Capital. The required rate of return used to discount future cash flows."><Info className="h-3 w-3 text-slate-400" /></Tooltip>
                             </div>
                             <div className="font-mono font-medium">{data.assumptions.wacc}%</div>
                          </div>
                           <div className="p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
                             <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase flex items-center gap-1">
                                Delta NWC
                                <Tooltip content="% of Revenue allocated to Net Working Capital changes (Inv + AR - AP). 2% is standard for growing firms."><Info className="h-3 w-3 text-slate-400" /></Tooltip>
                             </div>
                             <div className="font-mono font-medium">{data.assumptions.delta_nwc_pct || 2.0}%</div>
                          </div>
                           <div className="p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
                             <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase flex items-center gap-1">
                                Term Growth
                                <Tooltip content="The rate the company is expected to grow at forever after Year 10 (Usually matches GDP ~2-3%)."><Info className="h-3 w-3 text-slate-400" /></Tooltip>
                             </div>
                             <div className="font-mono font-medium">{data.assumptions.terminal_growth}%</div>
                          </div>
                          <div className="p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
                             <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase flex items-center gap-1">
                                Tax Rate
                                <Tooltip content="Effective Corporate Tax Rate used for NOPAT calculation."><Info className="h-3 w-3 text-slate-400" /></Tooltip>
                             </div>
                             <div className="font-mono font-medium">{data.assumptions.tax_rate}%</div>
                          </div>
                           <div className="p-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-100 dark:border-slate-700 flex flex-col justify-between">
                             <div className="text-slate-500 dark:text-slate-400 text-[10px] uppercase flex items-center gap-1">
                                Rev Growth
                                <Tooltip content="Revenue growth rate for Year 1, linearly fading to the Terminal Growth rate over 10 years."><Info className="h-3 w-3 text-slate-400" /></Tooltip>
                             </div>
                             <div className="font-mono font-medium">{data.assumptions.growth_rate_start}%</div>
                          </div>
                      </div>
                      </div>
                   </div>
            </div>
         )}
         
         {/* FORECAST TAB */}
         {activeTab === 'forecast' && (
             <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left">
                     <thead className="bg-slate-50 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 uppercase text-xs font-semibold">
                         <tr>
                             <th className="px-4 py-3 rounded-l-lg">Year</th>
                             <th className="px-4 py-3">Growth Rate</th>
                             <th className="px-4 py-3">Revenue (Est)</th>
                             <th className="px-4 py-3">Free Cash Flow</th>
                             <th className="px-4 py-3 rounded-r-lg">PV of FCF</th>
                         </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                         {data.projections.map((row) => (
                             <tr key={row.year} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition-colors">
                                 <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">Year {row.year}</td>
                                 <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{(row.growth * 100).toFixed(1)}%</td>
                                 <td className="px-4 py-3 text-slate-600 dark:text-slate-300">${(row.revenue / 1e9).toFixed(2)}B</td>
                                 <td className="px-4 py-3 font-mono text-blue-600 dark:text-blue-400">${(row.fcf / 1e9).toFixed(2)}B</td>
                                 <td className="px-4 py-3 font-mono text-slate-400">${(row.pv / 1e9).toFixed(2)}B</td>
                             </tr>
                         ))}
                     </tbody>
                 </table>
             </div>
         )}

         {/* SENSITIVITY TAB */}
         {activeTab === 'sensitivity' && (
             <div>
                 <h3 className="text-sm font-bold text-center mb-4 text-slate-700 dark:text-slate-300">
                    Implied Share Price Sensitivity (WACC vs Terminal Growth)
                 </h3>
                 <div className="overflow-x-auto flex justify-center">
                     <table className="text-xs md:text-sm border-collapse">
                         <thead>
                             <tr>
                                 <th className="p-2 text-slate-400 font-normal italic border-r border-slate-200 dark:border-slate-700">WACC \ Growth</th>
                                 {data.sensitivity.columns.map((g, i) => (
                                     <th key={i} className="p-2 bg-slate-50 dark:bg-slate-800 font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                                         {g}%
                                     </th>
                                 ))}
                             </tr>
                         </thead>
                         <tbody>
                             {data.sensitivity.rows.map((row, rIdx) => (
                                 <tr key={rIdx}>
                                     <td className="p-2 bg-slate-50 dark:bg-slate-800 font-bold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-center">
                                         {(row.wacc * 100).toFixed(1)}%
                                     </td>
                                     {row.prices.map((price, cIdx) => {
                                         // Color coding
                                         let cellBg = "";
                                         const diff = (price - data.current_price) / data.current_price;
                                         if (price === 0) cellBg = "bg-slate-100 dark:bg-slate-800 text-slate-300"; // Invalid
                                         else if (diff > 0.15) cellBg = "bg-green-100 dark:bg-green-900/40 text-green-800 dark:text-green-300 font-bold";
                                         else if (diff > 0) cellBg = "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400";
                                         else if (diff > -0.15) cellBg = "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400";
                                         else cellBg = "bg-red-100 dark:bg-red-900/40 text-red-800 dark:text-red-300 font-bold";
                                         
                                         // Highlight current scenario
                                         const isBaseCase = rIdx === 2 && cIdx === 2; // Middle is base

                                         return (
                                             <td key={cIdx} className={`p-3 border border-slate-200 dark:border-slate-700 text-center ${cellBg} ${isBaseCase ? 'ring-2 ring-blue-500 inset-0' : ''}`}>
                                                 ${price.toFixed(2)}
                                             </td>
                                         )
                                     })}
                                 </tr>
                             ))}
                         </tbody>
                     </table>
                 </div>
                 <div className="text-center mt-4 text-xs text-slate-400">
                     Center cell represents current Base Case assumptions.
                 </div>
             </div>
         )}

         {/* METHODOLOGY TAB */}
         {activeTab === 'methodology' && (
            <div className="space-y-6 animate-in fade-in duration-300">
                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                        <Calculator className="h-4 w-4 text-blue-500"/> Free Cash Flow to Firm (FCFF)
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Used to project future cash generation available to all capital providers.</p>
                    <code className="block bg-slate-100 dark:bg-slate-800 p-2 rounded text-xs font-mono text-slate-700 dark:text-slate-300">
                        FCFF = EBIT × (1 - Tax Rate) + D&A - CapEx - Δ NWC
                    </code>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                        <Percent className="h-4 w-4 text-purple-500"/> WACC (Discount Rate)
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Weighted Average Cost of Capital, used to discount future FCFs to present value.</p>
                    <code className="block bg-slate-100 dark:bg-slate-800 p-2 rounded text-xs font-mono text-slate-700 dark:text-slate-300">
                        WACC = (E/V × Re) + (D/V × Rd × (1 - T))
                    </code>
                    <div className="mt-2 text-xs text-slate-500">
                        <span className="font-medium">Re</span> = Risk Free Rate + (Beta × Market Risk Premium)<br/>
                        <span className="font-medium">Rd</span> = Cost of Debt (Interest Expense / Total Debt)
                    </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-green-500"/> Terminal Value
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">The value of the company beyond the projection period (Years 11+).</p>
                    <code className="block bg-slate-100 dark:bg-slate-800 p-2 rounded text-xs font-mono text-slate-700 dark:text-slate-300">
                        TV = [Final FCF × (1 + g)] / (WACC - g)
                    </code>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-100 dark:border-slate-700">
                    <h4 className="font-semibold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                        <DollarSign className="h-4 w-4 text-yellow-500"/> Equity Value Calculation
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                        The final step to arrive at the intrinsic value per share.
                    </p>
                    <code className="block bg-slate-100 dark:bg-slate-800 p-2 rounded text-xs font-mono text-slate-700 dark:text-slate-300">
                        Enterprise Value = Sum of PV of FCFs + PV of Terminal Value<br/>
                        Equity Value = Enterprise Value + Cash & Equivalents - Total Debt<br/>
                        Intrinsic Value Per Share = Equity Value / Diluted Shares Outstanding
                    </code>
                </div>
            </div>
         )}
      </div>
    </div>
  );
}
