"use client";

import React, { useState } from 'react';
import { Activity, Info } from 'lucide-react';
import { Tooltip } from '../Tooltip';

interface ScorecardData {
  growth: { score: number; metrics: Record<string, string> };
  profitability: { score: number; metrics: Record<string, string> };
  valuation: { score: number; metrics: Record<string, string> };
  overall: number;
}

interface Props {
  data?: ScorecardData;
  symbol?: string;
  price?: number;
}

export default function FundamentalScorecard({ data, symbol }: Props) {
  const [riskProfile, setRiskProfile] = useState<'Conservative' | 'Balanced' | 'Aggressive'>('Balanced');

  // Calculate dynamic score based on risk profile
  const getWeightedScore = () => {
    if (!data) return "0.0";
    
    // Default weights (Balanced)
    let wG = 0.33, wP = 0.33, wV = 0.34;

    if (riskProfile === 'Conservative') {
      wP = 0.50; wV = 0.30; wG = 0.20;
    } else if (riskProfile === 'Aggressive') {
      wG = 0.50; wP = 0.30; wV = 0.20;
    }

    return (data.growth.score * wG + data.profitability.score * wP + data.valuation.score * wV).toFixed(1);
  };

  const currentScore = data ? getWeightedScore() : "0.0";
  
  const getScoreColor = (scoreStr: string) => {
    const s = parseFloat(scoreStr);
    if (s >= 4.0) return 'text-green-600 dark:text-green-400';
    if (s >= 3.0) return 'text-blue-600 dark:text-blue-400';
    if (s >= 2.0) return 'text-yellow-600 dark:text-yellow-400';
    return 'text-red-600 dark:text-red-400';
  };

  const MetricTooltipContent = ({ metrics }: { metrics: Record<string, string> }) => (
      <div className="space-y-1">
          {Object.entries(metrics).map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 text-xs">
                  <span className="text-slate-300">{k}:</span>
                  <span className="font-mono text-white">{v}</span>
              </div>
          ))}
      </div>
  );

  // Debug: Always render something to confirm component placement
  if (!data) {
      return (
          <div className="p-4 bg-red-100 text-red-700 rounded-lg border border-red-200">
              <h3 className="font-bold">Scorecard Debug</h3>
              <p>No Data Received</p>
              <pre className="text-xs mt-2 overflow-auto max-h-40">
                  {JSON.stringify(data, null, 2)}
              </pre>
          </div>
      );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 flex flex-col items-center gap-6 w-full">
      
      {/* 1. Overall Score Badge */}
      <div className="flex-shrink-0 flex flex-col items-center justify-center w-full text-center border-b border-slate-100 dark:border-slate-700 pb-6">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1">
              Scorecard
              <Tooltip content="A composite score (1-5) based on Growth, Profitability, and Valuation metrics. Adjusted by your Risk Profile.">
                 <span className="w-full h-full"></span>
              </Tooltip>
          </h3>
          <div className={`text-5xl font-black tracking-tighter ${getScoreColor(currentScore)}`}>
              {currentScore}
          </div>
          <div className="mt-2">
               <select 
                  className="bg-slate-50 dark:bg-slate-700 border-none text-xs font-medium text-slate-600 dark:text-slate-300 rounded-full py-1 px-3 cursor-pointer hover:bg-slate-100 focus:ring-0"
                  value={riskProfile}
                  onChange={(e) => setRiskProfile(e.target.value as any)}
               >
                  <option value="Conservative">Conservative</option>
                  <option value="Balanced">Balanced</option>
                  <option value="Aggressive">Aggressive</option>
               </select>
          </div>
      </div>

      {/* 2. Compact Metrics Bars */}
      <div className="flex-grow w-full flex flex-col gap-4">
          {/* Growth */}
          <div>
              <div className="flex justify-between items-center mb-1">
                 <div className="flex items-center gap-1 cursor-help">
                    <Tooltip content={<MetricTooltipContent metrics={data.growth.metrics} />}>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Growth</span>
                    </Tooltip>
                 </div>
                 <span className="text-xs font-mono font-medium text-slate-500">{data.growth.score.toFixed(1)}/5</span>
              </div>
              <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${data.growth.score >= 3 ? 'bg-blue-500' : 'bg-slate-400'}`} style={{ width: `${(data.growth.score / 5) * 100}%` }}></div>
              </div>
          </div>

          {/* Profitability */}
          <div>
              <div className="flex justify-between items-center mb-1">
                 <div className="flex items-center gap-1 cursor-help">
                    <Tooltip content={<MetricTooltipContent metrics={data.profitability.metrics} />}>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Profitability</span>
                    </Tooltip>
                 </div>
                 <span className="text-xs font-mono font-medium text-slate-500">{data.profitability.score.toFixed(1)}/5</span>
              </div>
               <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${data.profitability.score >= 3 ? 'bg-green-500' : 'bg-slate-400'}`} style={{ width: `${(data.profitability.score / 5) * 100}%` }}></div>
              </div>
          </div>

          {/* Valuation */}
          <div>
              <div className="flex justify-between items-center mb-1">
                 <div className="flex items-center gap-1 cursor-help">
                    <Tooltip content={<MetricTooltipContent metrics={data.valuation.metrics} />}>
                        <span className="text-sm font-bold text-slate-700 dark:text-slate-200">Valuation</span>
                    </Tooltip>
                 </div>
                 <span className="text-xs font-mono font-medium text-slate-500">{data.valuation.score.toFixed(1)}/5</span>
              </div>
               <div className="h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${data.valuation.score >= 3 ? 'bg-purple-500' : 'bg-slate-400'}`} style={{ width: `${(data.valuation.score / 5) * 100}%` }}></div>
              </div>
          </div>
      </div>
      
    </div>
  );
}
