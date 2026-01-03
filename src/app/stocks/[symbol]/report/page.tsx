import { DollarSign, TrendingUp, TrendingDown, AlertTriangle, Activity, Grid } from "lucide-react";
import Image from "next/image";
import { API_URL } from "@/lib/api-config";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

async function getAnalysis(symbol: string, days: number = 252) {
  const res = await fetch(`${API_URL}/api/analysis/${symbol}?days=${days}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default async function ReportPage({ params }: { params: Promise<{ symbol: string }> }) {
  const { symbol } = await params;
  let data;
  try {
    data = await getAnalysis(symbol);
  } catch (e) {
    return <div>Error generating report</div>;
  }

  const { fundamentals, simulation, scorecard, deep_analysis, financials } = data;
  const dcf = deep_analysis?.dcf;
  const isGain = simulation.prob_gain > 0.5;

  return (
    <div className="bg-white text-slate-900 min-h-screen p-8 max-w-[210mm] mx-auto print:max-w-none print:p-0">
      {/* Header */}
      <header className="flex justify-between items-center border-b-2 border-slate-900 pb-6 mb-8">
        <div className="flex items-center gap-4">
           {/* Logo */}
           <div className="relative h-16 w-48">
              <Image 
                src="/molave_labs_official.png" 
                alt="Molave Labs" 
                fill 
                className="object-contain object-left"
              />
           </div>
        </div>
        <div className="text-right">
           <h1 className="text-3xl font-extrabold tracking-tight uppercase">Equity Research</h1>
           <div className="text-sm font-semibold text-slate-500 uppercase tracking-widest mt-1">StochasTrack Intelligence</div>
           <div className="text-xs text-slate-400 mt-1">{new Date().toLocaleDateString()}</div>
        </div>
      </header>

      {/* Ticker Overview */}
      <section className="mb-8">
         <div className="flex justify-between items-end mb-4">
             <div>
                 <h2 className="text-4xl font-black">{fundamentals.name}</h2>
                 <div className="flex items-center gap-4 mt-2">
                     <span className="px-3 py-1 bg-slate-900 text-white font-mono font-bold text-lg rounded">{symbol.toUpperCase()}</span>
                     <span className="text-lg font-medium text-slate-600">{fundamentals.sector} | {fundamentals.industry}</span>
                 </div>
             </div>
             <div className="text-right">
                 <div className="text-5xl font-extrabold flex items-center justify-end gap-1">
                    <span className="text-2xl text-slate-400 font-normal self-start mt-2">$</span>
                    {simulation.last_price.toFixed(2)}
                 </div>
                 <div className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Current Price</div>
             </div>
         </div>
         <p className="text-sm text-slate-600 leading-relaxed border-l-4 border-slate-200 pl-4">
             {fundamentals.summary}
         </p>
      </section>

      {/* Dynamic Grid Layout */}
      {(() => {
          // Determine if we have data for the left column
          const hasAnalyst = !!deep_analysis.analyst_rating && deep_analysis.analyst_rating !== 'N/A';
          const hasScorecard = !!scorecard && (scorecard.overall_score !== undefined && scorecard.overall_score !== null);
          const hasLeftCol = hasAnalyst || hasScorecard;

          return (
            <div className={`grid ${hasLeftCol ? 'grid-cols-3' : 'grid-cols-1'} gap-8 mb-8`}>
                
                {/* Column 1: Analyst Verdict & Scorecard (Only show if data exists) */}
                {hasLeftCol && (
                    <div className="col-span-1 space-y-6">
                        {/* Analyst Consensus */}
                        {hasAnalyst && (
                            <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Analyst Consensus</h3>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className={`text-4xl font-black ${
                                        deep_analysis.analyst_rating?.includes('Buy') ? 'text-green-600' : 
                                        deep_analysis.analyst_rating?.includes('Sell') ? 'text-red-600' : 'text-yellow-600'
                                    }`}>
                                        {deep_analysis.analyst_rating}
                                    </div>
                                </div>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between border-b border-slate-200 pb-1">
                                        <span className="text-slate-500">Target Mean</span>
                                        <span className="font-bold">${deep_analysis.target_mean || 'N/A'}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-slate-200 pb-1">
                                        <span className="text-slate-500">Earnings Surprise</span>
                                        <span className={`font-bold ${deep_analysis.earnings?.surprise_pct >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                            {deep_analysis.earnings?.surprise_pct ? (deep_analysis.earnings.surprise_pct > 0 ? '+' : '') + deep_analysis.earnings.surprise_pct.toFixed(2) + '%' : 'N/A'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}
                        
                        {/* Scorecard Summary */}
                        {hasScorecard && (
                            <div className="p-6 border border-slate-200 rounded-xl">
                                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Fundamental Score</h3>
                                <div className="flex items-center justify-center mb-4">
                                    <div className="relative w-32 h-32 flex items-center justify-center rounded-full border-8 border-slate-100">
                                        <span className="text-4xl font-black text-blue-600">{scorecard.overall_score?.toFixed(1) || '-'}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div className="flex justify-between px-2 py-1 bg-slate-50 rounded"><span>Growth</span> <b>{scorecard.components?.growth?.score?.toFixed(1) || '-'}</b></div>
                                    <div className="flex justify-between px-2 py-1 bg-slate-50 rounded"><span>Value</span> <b>{scorecard.components?.valuation?.score?.toFixed(1) || '-'}</b></div>
                                    <div className="flex justify-between px-2 py-1 bg-slate-50 rounded"><span>Profit</span> <b>{scorecard.components?.profitability?.score?.toFixed(1) || '-'}</b></div>
                                    <div className="flex justify-between px-2 py-1 bg-slate-50 rounded"><span>Momtm</span> <b>{scorecard.components?.momentum?.score?.toFixed(1) || '-'}</b></div>
                                </div>
                            </div>
                        )}
                    </div>
                )}

                {/* Column 2: DCF Model or Fund Profile */}
                <div className={`${hasLeftCol ? 'col-span-2' : 'col-span-1'} p-6 bg-slate-900 text-white rounded-xl shadow-lg print:bg-slate-900 print:text-white print-color-adjust-exact`}>
                    {fundamentals.quote_type === 'ETF' || fundamentals.quote_type === 'MUTUALFUND' ? (
                        // ETF / Fund View
                        <div className="h-full flex flex-col justify-center">
                            <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
                                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Fund Profile Analysis</h3>
                                <span className="text-xs font-mono text-slate-500">{fundamentals.quote_type}</span>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-8 mb-8">
                                <div>
                                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wide">Yield (TTM)</div>
                                    <div className="text-5xl font-black mb-2 text-green-400">
                                        {fundamentals.div_yield ? `${fundamentals.div_yield.toFixed(2)}%` : 'N/A'}
                                    </div>
                                    <div className="text-sm text-slate-500">Annual Dividend Yield</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wide">Beta (Volatility)</div>
                                    <div className="text-4xl font-bold mb-2">{fundamentals.beta !== 'N/A' ? parseFloat(fundamentals.beta).toFixed(2) : 'N/A'}</div>
                                    <div className="text-xs text-slate-500">Relative to S&P 500</div>
                                </div>
                            </div>

                            <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                                <div className="flex items-start gap-3">
                                    <Activity className="h-5 w-5 text-blue-400 mt-1" />
                                    <div>
                                        <h4 className="font-bold text-blue-100 mb-1">DCF Model Not Applicable</h4>
                                        <p className="text-xs text-slate-400 leading-relaxed">
                                            Discounted Cash Flow (DCF) models quantify the present value of future free cash flows for operating companies. 
                                            As {fundamentals.name} is an {fundamentals.quote_type}, its value is derived from its Net Asset Value (NAV) of holdings, 
                                            not internal cash generation. Please refer to yield and expense metrics.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        // Standard Equity DCF View
                        <>
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Discounted Cash Flow Model</h3>
                            <span className="text-xs font-mono text-slate-500">10-Year Projections</span>
                        </div>
                        
                        {dcf ? (
                        <>
                            <div className="grid grid-cols-2 gap-8 mb-8">
                                <div>
                                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wide">Fair Value Estimate</div>
                                    <div className="text-5xl font-black mb-2">${dcf.dcf_price?.toFixed(2) ?? 'N/A'}</div>
                                    <div className={`inline-block px-3 py-1 rounded text-sm font-bold ${dcf.upside > 0 ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                        {dcf.upside > 0 ? '+' : ''}{dcf.upside}% Upside
                                    </div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-400 mb-1 uppercase tracking-wide">Buy Target (20% MoS)</div>
                                    <div className="text-4xl font-bold text-green-400 mb-2">${dcf.buy_target?.toFixed(2) ?? 'N/A'}</div>
                                    <div className="text-xs text-slate-500">Recommended entry price for safety.</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 border-t border-slate-800 pt-6">
                                <div>
                                    <div className="text-xs text-slate-500 mb-1">Base Case</div>
                                    <div className="text-xl font-bold">${dcf.scenarios?.base?.toFixed(2) ?? '-'}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500 mb-1">Conservative</div>
                                    <div className="text-xl font-bold text-slate-400">${dcf.scenarios?.conservative?.toFixed(2) ?? '-'}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500 mb-1">Optimistic</div>
                                    <div className="text-xl font-bold text-slate-400">${dcf.scenarios?.optimistic?.toFixed(2) ?? '-'}</div>
                                </div>
                            </div>
                        </>
                        ) : (
                            <div className="py-12 text-center text-slate-500 font-medium">
                                DCF Model data is unavailable for this asset.
                            </div>
                        )}
                        </>
                    )}
                </div>
            </div>
          );
      })()}

      {/* Financial Insights Section */}
      {deep_analysis && (deep_analysis.sentiment || deep_analysis.earnings || deep_analysis.guidance) && (
          <div className="p-6 border-2 border-slate-100 rounded-xl mb-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">Financial Insights</h3>
              <div className="grid grid-cols-3 gap-8">
                  {/* Sentiment */}
                  {deep_analysis.sentiment && (
                      <div>
                          <div className="flex justify-between items-center mb-2">
                              <span className="text-xs font-medium text-slate-400">News Sentiment</span>
                              <span className={`text-xs font-bold px-2 py-1 rounded ${
                                  deep_analysis.sentiment.overall === 'Buy' ? 'bg-green-100 text-green-700' :
                                  deep_analysis.sentiment.overall === 'Sell' ? 'bg-red-100 text-red-700' :
                                  'bg-slate-100 text-slate-700'
                              }`}>
                                  {deep_analysis.sentiment.overall}
                              </span>
                          </div>
                          <div className="flex h-2 rounded-full overflow-hidden bg-slate-100">
                              <div style={{ width: `${(deep_analysis.sentiment.buy / (deep_analysis.sentiment.buy + deep_analysis.sentiment.hold + deep_analysis.sentiment.sell || 1)) * 100}%` }} className="bg-green-500" />
                              <div style={{ width: `${(deep_analysis.sentiment.hold / (deep_analysis.sentiment.buy + deep_analysis.sentiment.hold + deep_analysis.sentiment.sell || 1)) * 100}%` }} className="bg-yellow-400" />
                              <div style={{ width: `${(deep_analysis.sentiment.sell / (deep_analysis.sentiment.buy + deep_analysis.sentiment.hold + deep_analysis.sentiment.sell || 1)) * 100}%` }} className="bg-red-500" />
                          </div>
                          <div className="flex justify-between text-xs text-slate-400 mt-1">
                              <span>Buy ({deep_analysis.sentiment.buy})</span>
                              <span>Hold ({deep_analysis.sentiment.hold})</span>
                              <span>Sell ({deep_analysis.sentiment.sell})</span>
                          </div>
                      </div>
                  )}

                  {/* Earnings Surprise */}
                  {deep_analysis.earnings && (
                      <div className="border-l border-slate-200 pl-8">
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Last Earnings Surprise</span>
                          <div className="text-3xl font-bold text-slate-900 mt-2">
                              {deep_analysis.earnings.surprise_pct ? (deep_analysis.earnings.surprise_pct > 0 ? '+' : '') + deep_analysis.earnings.surprise_pct.toFixed(2) + '%' : 'N/A'}
                          </div>
                          <div className={`text-sm font-medium mt-1 ${deep_analysis.earnings.surprise_pct >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {deep_analysis.earnings.surprise_pct ? (deep_analysis.earnings.surprise_pct >= 0 ? 'Beat Estimate' : 'Missed Estimate') : '-'}
                          </div>
                      </div>
                  )}

                  {/* Guidance */}
                  {deep_analysis.guidance && (
                      <div className="border-l border-slate-200 pl-8">
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Next Year Growth Est.</span>
                          <div className="text-3xl font-bold text-blue-600 mt-2">
                              {deep_analysis.guidance.next_year_growth ? deep_analysis.guidance.next_year_growth.toFixed(2) + '%' : 'N/A'}
                          </div>
                          <div className="text-xs text-slate-500 mt-1">Analyst Consensus</div>
                      </div>
                  )}
              </div>
          </div>
      )}

      {/* Related Assets Section */}
      {data.related && data.related.length > 0 && (
          <div className="p-6 border-2 border-slate-100 rounded-xl mb-8">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Related Assets</h3>
              <div className="flex flex-wrap gap-2">
                  {data.related.map((ticker: string) => (
                      <span key={ticker} className="px-3 py-1 bg-slate-50 text-slate-700 rounded-lg text-sm font-medium border border-slate-200">
                          {ticker}
                      </span>
                  ))}
              </div>
          </div>
      )}

       {/* Monte Carlo & Risk */}
      <div className="p-6 border-2 border-slate-100 rounded-xl mb-8">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Risk & Probability (Monte Carlo)</h3>
          <div className="grid grid-cols-4 gap-8">
              <div>
                  <div className="text-xs text-slate-400 mb-1">Median Price (1Y)</div>
                  <div className="text-2xl font-bold">
                      {simulation.future_median ? `$${simulation.future_median.toFixed(2)}` : 'N/A'}
                  </div>
              </div>
               <div>
                  <div className="text-xs text-slate-400 mb-1">Probability of Gain</div>
                  <div className={`text-2xl font-bold ${isGain ? 'text-green-600' : 'text-red-600'}`}>{(simulation.prob_gain * 100).toFixed(1)}%</div>
              </div>
               <div>
                  <div className="text-xs text-slate-400 mb-1">Value at Risk (95%)</div>
                  <div className="text-2xl font-bold text-red-600">
                      {simulation.var_95 ? `$${simulation.var_95.toFixed(2)}` : 'N/A'}
                  </div>
              </div>
              <div>
                  <div className="text-xs text-slate-400 mb-1">Volatility</div>
                  <div className="text-2xl font-bold">
                    {simulation.future_median ? 
                        `${((simulation.percentile_95[simulation.percentile_95.length-1] - simulation.percentile_5[simulation.percentile_5.length-1])/simulation.future_median * 100).toFixed(0)}%`
                        : 'N/A'}
                  </div>
              </div>
          </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 pt-6 flex justify-between items-center text-xs text-slate-400">
          <div>
              <p className="font-bold text-slate-600 mb-1">EDUCATIONAL REPORT</p>
              <p>Generated for educational and research purposes.</p>
          </div>
          <div className="text-right">
              <p>Powered by StochasTrack</p>
              <p>Data provided is for informational purposes only. Not financial advice.</p>
          </div>
      </footer>
    </div>
  );
}
