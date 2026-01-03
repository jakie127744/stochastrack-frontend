"use client";

import { Download, FileText } from "lucide-react";
import React from "react";
import Link from "next/link";

export function GlobalExportButton({ data, symbol }: { data: any, symbol: string }) {
  const handleDownload = () => {
    if (!data) return;

    const { fundamentals, simulation, scorecard, deep_analysis } = data;
    const dcf = deep_analysis?.dcf;

    const csvRows = [];

    // --- SECTION: FUNDAMENTALS ---
    csvRows.push(["--- COMPANY PROFILE ---"]);
    csvRows.push(["Name", fundamentals.name]);
    csvRows.push(["Symbol", symbol.toUpperCase()]);
    csvRows.push(["Sector", fundamentals.sector || "N/A"]);
    csvRows.push(["Industry", fundamentals.industry || "N/A"]);
    csvRows.push(["Current Price", simulation.last_price]);
    csvRows.push(["Market Cap", fundamentals.market_cap || "N/A"]);
    csvRows.push([]);

    // --- SECTION: MONTE CARLO ---
    csvRows.push(["--- MONTE CARLO SIMULATION ---"]);
    csvRows.push(["Projected Median Price", simulation.future_median]);
    csvRows.push(["Probability of Gain (%)", (simulation.prob_gain * 100).toFixed(2)]);
    csvRows.push(["Risk (95% VaR)", simulation.var_95]);
    csvRows.push([]);

    // --- SECTION: SCORECARD ---
    if (scorecard && scorecard.components) {
        csvRows.push(["--- FUNDAMENTAL SCORECARD ---"]);
        csvRows.push(["Overall Score", scorecard.overall_score ?? 'N/A']);
        csvRows.push(["Valuation Score", scorecard.components?.valuation?.score ?? 'N/A']);
        csvRows.push(["Growth Score", scorecard.components?.growth?.score ?? 'N/A']);
        csvRows.push(["Profitability Score", scorecard.components?.profitability?.score ?? 'N/A']);
        csvRows.push(["Momentum Score", scorecard.components?.momentum?.score ?? 'N/A']);
        csvRows.push([]);
    }

    // --- SECTION: DCF ---
    if (dcf) {
        csvRows.push(["--- DCF VALUATION ---"]);
        csvRows.push(["Fair Value", dcf.dcf_price]);
        csvRows.push(["Upside (%)", dcf.upside]);
        csvRows.push(["Buy Target (20% MoS)", dcf.buy_target]);
        csvRows.push(["WACC (%)", dcf.assumptions.wacc]);
        csvRows.push(["Target Margin (%)", dcf.assumptions.target_margin]);
        csvRows.push(["Terminal Growth (%)", dcf.assumptions.terminal_growth]);
        csvRows.push(["Scenarios:", "Conservative", "Base", "Optimistic"]);
        csvRows.push([
             "Values", 
             dcf.scenarios?.conservative || "N/A", 
             dcf.scenarios?.base || "N/A", 
             dcf.scenarios?.optimistic || "N/A"
        ]);
        csvRows.push([]);
    }

    // --- SECTION: ANALYTICS ---
    if (deep_analysis) {
         csvRows.push(["--- ANALYST DATA ---"]);
         csvRows.push(["Analyst Recommendation", deep_analysis.analyst_rating || "N/A"]);
         csvRows.push(["Target Price Mean", deep_analysis.target_mean || "N/A"]);
         
         if (deep_analysis.sentiment) {
             csvRows.push(["News Sentiment", deep_analysis.sentiment.overall]);
         }
         
         if (deep_analysis.earnings) {
             csvRows.push(["Earnings Surprise", deep_analysis.earnings.surprise_pct ? deep_analysis.earnings.surprise_pct + '%' : 'N/A']);
         }
         
         if (deep_analysis.verdict) {
             csvRows.push(["Verdict Points"]);
             deep_analysis.verdict.forEach((v: any) => {
                 csvRows.push([v.sentiment.toUpperCase(), v.label]);
             });
         }
         csvRows.push([]);
    }

    // Convert to CSV String
    const csvContent = csvRows.map(e => e.join(",")).join("\n");

    // Download Logic
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `${symbol}_Full_Report.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex gap-2">
         {/* Report Card Button */}
        <Link 
            href={`/stocks/${symbol}/report`}
            target="_blank"
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 border border-slate-900 rounded-md hover:bg-slate-700 transition-colors shadow-sm"
            title="View Professional Report Card"
        >
            <FileText className="h-4 w-4" />
            View Report Card
        </Link>
        
        {/* CSV Export Button */}
        <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            title="Download Complete Data CSV"
        >
            <Download className="h-4 w-4" />
            Data CSV
        </button>
    </div>
  );
}
