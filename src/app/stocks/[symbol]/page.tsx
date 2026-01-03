import { PriceChart } from "@/components/PriceChart";
import { AlertTriangle, TrendingUp, TrendingDown, DollarSign, Activity, LineChart } from "lucide-react";
import Link from "next/link";
import { Tooltip } from "@/components/Tooltip";
import { AdSlot } from "@/components/AdSlot";
import { CompanyDescription } from "@/components/CompanyDescription";
import { SimulationControls } from "@/components/SimulationControls";
import FundamentalScorecard from "@/components/scorecard/FundamentalScorecard";
import { AdvancedDCF } from "@/components/dcf/AdvancedDCF";
import { GlobalExportButton } from "@/components/GlobalExportButton";
import { API_URL } from "@/lib/api-config";

// Force dynamic rendering since we are fetching data that changes (or we can cache it)
export const dynamic = 'force-dynamic';

async function getAnalysis(symbol: string, days: number = 252) {
  const res = await fetch(`${API_URL}/api/analysis/${symbol}?days=${days}`, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default async function TickerPage({ 
  params, 
  searchParams 
}: { 
  params: Promise<{ symbol: string }>,
  searchParams: Promise<{ days?: string }>
}) {
  const { symbol } = await params;
  const resolvedSearchParams = await searchParams;
  const days = parseInt(resolvedSearchParams.days || '252');
  
  let data;
  let error = null;

  try {
    data = await getAnalysis(symbol, days);
  } catch (e) {
    error = "Could not retrieve data for this ticker. It might be delisted or invalid.";
  }

  if (error || !data || data.error) {
    return (
      <div className="max-w-4xl mx-auto p-12 text-center">
        <div className="bg-red-50 text-red-700 p-6 rounded-lg border border-red-200 inline-block">
             <AlertTriangle className="h-10 w-10 mx-auto mb-4" />
             <h2 className="text-xl font-bold mb-2">Analysis Failed</h2>
             <p>{error || data?.error || "Unknown error occurred"}</p>
             <Link href="/" className="mt-6 inline-block text-blue-600 hover:underline">Return Home</Link>
        </div>
      </div>
    );
  }

  const { fundamentals, simulation, deep_analysis } = data;
  const isGain = simulation.prob_gain > 0.5;

  return (
    <div className="max-w-[1600px] mx-auto p-4 md:p-6 lg:p-8 flex gap-8 justify-center">
      
      {/* Left Ad Slot */}
      <AdSlot side="left" />

      {/* Main Content */}
      <div className="flex-1 max-w-7xl space-y-8 min-w-0">
          {/* Navigation Helper */}
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
             <Link href="/" className="hover:text-blue-600 hover:underline">Home</Link>
             <span>/</span>
             <span className="font-semibold text-slate-900 dark:text-slate-200">{symbol.toUpperCase()}</span>
          </div>
    




          {/* Header Section */}
          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-700 pb-6">
            <div>
               <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">{fundamentals.name}</h1>
                  <span className="px-3 py-1 bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 font-mono font-bold rounded-full text-sm">{symbol.toUpperCase()}</span>
               </div>
               <CompanyDescription summary={fundamentals.summary} />
            </div>
            <div className="text-right flex flex-col items-end gap-2">
                 <div className="text-3xl font-bold flex items-center justify-end text-slate-900 dark:text-white">
                    <DollarSign className="h-6 w-6 text-slate-400" />
                    {simulation.last_price.toFixed(2)}
                 </div>
                 <p className="text-sm text-slate-500 dark:text-slate-400">Current Price (1 Share)</p>
                 <GlobalExportButton data={data} symbol={symbol} />
            </div>
          </header>

          {/* Simulation Controls */}
          <SimulationControls symbol={symbol} currentDays={days} />
    
          {/* Mock Data Warning */}
          {simulation.is_mock && (
             <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-4 rounded-r-md flex items-start">
                <AlertTriangle className="h-5 w-5 text-yellow-500 mr-3 mt-0.5" />
                <div>
                   <h3 className="text-sm font-medium text-yellow-800 dark:text-yellow-200">Simulated Data Mode</h3>
                   <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                      We could not retrieve real-time data for this ticker. 
                      We are showing a <strong>generated fall-back simulation</strong>.
                   </p>
                </div>
             </div>
          )}
    
          {/* Probability Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`p-6 rounded-xl border ${isGain ? 'bg-green-50 border-green-100 dark:bg-green-900/20 dark:border-green-800' : 'bg-red-50 border-red-100 dark:bg-red-900/20 dark:border-red-800'}`}>
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                      <Tooltip content="The percentage of simulated outcomes where the price ends higher than today.">Probability of Gain</Tooltip>
                  </h3>
                  <div className={`text-4xl font-bold flex items-center gap-2 ${isGain ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'}`}>
                     {isGain ? <TrendingUp className="h-8 w-8" /> : <TrendingDown className="h-8 w-8" />}
                     {(simulation.prob_gain * 100).toFixed(2)}%
                  </div>
                  <p className="text-sm mt-2 text-slate-600 dark:text-slate-400">Likelihood price is higher in 1 year.</p>
              </div>
    
              <div className="p-6 rounded-xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                      <Tooltip content="The median (50th percentile) ending price from 1,000 simulations.">Most Likely Price (Median)</Tooltip>
                  </h3>
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400">
                     ${simulation.percentile_50[simulation.percentile_50.length - 1].toFixed(2)}
                  </div>
                  <p className="text-sm mt-2 text-slate-600 dark:text-slate-400">Expected value in volatility-neutral scenario.</p>
              </div>
    
               <div className="p-6 rounded-xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
                  <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 flex items-center">
                      <Tooltip content="Value at Risk (95%). There is a 5% chance the price will drop to or below this level.">Risk (95% VaR)</Tooltip>
                  </h3>
                  <div className="text-4xl font-bold text-slate-700 dark:text-slate-200">
                     ${simulation.lower_5.toFixed(2)}
                  </div>
                  <p className="text-sm mt-2 text-slate-600 dark:text-slate-400">Worst case (5th percentile) outcome.</p>
              </div>
          </div>
    
           {/* Chart Section */}
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 space-y-6">
                  <PriceChart 
                     history={simulation.history} 
                     meanPath={simulation.percentile_50} 
                     upperPath={simulation.percentile_95}
                     lowerPath={simulation.percentile_5}
                     days={days}
                  />

                  {/* Advanced DCF Model */}
                  <AdvancedDCF data={deep_analysis?.dcf} />


                  
                  {/* Top Stories Layout */}
                  {data.news && data.news.length > 0 && (
                      <div className="space-y-4">
                          <h3 className="font-bold text-xl text-slate-800 dark:text-slate-100 flex items-center gap-2">
                             Top Stories
                          </h3>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                              {/* Featured Story (Left, Wider) */}
                              <div className="md:col-span-2">
                                  {data.news[0] && (
                                     <a 
                                        href={data.news[0].link} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="relative block h-full min-h-[280px] bg-slate-900 rounded-2xl overflow-hidden group border border-slate-700 hover:border-slate-500 transition-all"
                                     >
                                        {/* Image Background or Gradient */}
                                        {data.news[0].thumbnail ? (
                                            <div className="absolute inset-0">
                                                <img 
                                                  src={data.news[0].thumbnail} 
                                                  alt={data.news[0].title}
                                                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90" />
                                            </div>
                                        ) : (
                                            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 to-slate-900 opacity-80" />
                                        )}
                                        
                                        <div className="absolute bottom-0 left-0 p-6">
                                            <div className="flex items-center gap-2 text-xs font-semibold text-blue-300 mb-2 uppercase tracking-wider">
                                                {data.news[0].provider || 'News'}
                                                {data.news[0].time && <span className="text-slate-400">• {data.news[0].time}</span>}
                                            </div>
                                            <h4 className="text-xl md:text-2xl font-bold text-white leading-tight mb-2 group-hover:text-blue-200 transition-colors">
                                                {data.news[0].title}
                                            </h4>
                                            {data.news[0].summary && (
                                                <p className="text-sm text-slate-300 line-clamp-2 max-w-xl">
                                                    {data.news[0].summary}
                                                </p>
                                            )}
                                        </div>
                                     </a>
                                  )}
                              </div>

                              {/* Side List (Right, Stacked) */}
                              <div className="flex flex-col gap-3">
                                  {data.news.slice(1, 4).map((item: any, idx: number) => (
                                      <a 
                                        key={idx} 
                                        href={item.link} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="flex gap-4 p-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl border border-slate-700 transition-colors group h-full"
                                      >
                                          <div className="flex-1 min-w-0">
                                              <h5 className="text-sm font-semibold text-slate-200 group-hover:text-blue-300 leading-snug line-clamp-3 mb-2">
                                                  {item.title}
                                              </h5>
                                              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                                                  {item.thumbnail && (
                                                      <span className="flex items-center gap-1">
                                                        <img src={item.provider_icon || '/favicon.ico'} className="w-3 h-3 rounded-full hidden" alt="" />
                                                        {item.provider}
                                                      </span>
                                                  )}
                                                  {!item.thumbnail && <span>{item.provider || 'News'}</span>}
                                                  {item.time && <span>• {item.time}</span>}
                                              </div>
                                          </div>
                                          {item.thumbnail && (
                                              <div className="w-20 h-20 flex-shrink-0 bg-slate-700 rounded-lg overflow-hidden">
                                                  <img 
                                                    src={item.thumbnail} 
                                                    alt="" 
                                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                                                  />
                                              </div>
                                          )}
                                      </a>
                                  ))}
                              </div>
                          </div>
                      </div>
                  )}
               </div>
    
                <div className="space-y-6">
                   {/* Fundamental Scorecard (Sidebar) */}
                   <FundamentalScorecard 
                     data={data.scorecard} 
                     symbol={symbol} 
                     price={simulation.last_price} 
                   />

                   {/* Verdict Checklist */}
                   {deep_analysis.verdict && deep_analysis.verdict.length > 0 && (
                       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm relative overflow-hidden">
                           <div className="absolute top-0 right-0 p-4 opacity-10">
                               <LineChart className="h-24 w-24 text-blue-500" />
                           </div>
                           <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-900 dark:text-slate-100 relative z-10">
                              <TrendingUp className="h-5 w-5 text-blue-500" />
                              Analyst Verdict
                           </h3>
                           <div className="grid grid-cols-1 gap-3 relative z-10">
                               {deep_analysis.verdict.map((item: any, idx: number) => (
                                   <div key={idx} className={`flex items-start gap-3 p-3 rounded-lg border ${
                                       item.sentiment === 'positive' ? 'bg-green-50 border-green-100 dark:bg-green-900/20 dark:border-green-800' :
                                       item.sentiment === 'negative' ? 'bg-red-50 border-red-100 dark:bg-red-900/20 dark:border-red-800' :
                                       'bg-yellow-50 border-yellow-100 dark:bg-yellow-900/20 dark:border-yellow-800'
                                   }`}>
                                       <div className={`mt-0.5 rounded-full p-1 ${
                                           item.sentiment === 'positive' ? 'bg-green-100 text-green-600 dark:bg-green-800 dark:text-green-200' :
                                           item.sentiment === 'negative' ? 'bg-red-100 text-red-600 dark:bg-red-800 dark:text-red-200' :
                                           'bg-yellow-100 text-yellow-600 dark:bg-yellow-800 dark:text-yellow-200'
                                       }`}>
                                           {item.sentiment === 'positive' ? <TrendingUp className="h-3 w-3" /> : 
                                            item.sentiment === 'negative' ? <AlertTriangle className="h-3 w-3" /> : 
                                            <Activity className="h-3 w-3" />}
                                       </div>
                                       <span className={`text-sm font-medium ${
                                           item.sentiment === 'positive' ? 'text-green-800 dark:text-green-200' :
                                           item.sentiment === 'negative' ? 'text-red-800 dark:text-red-200' :
                                           'text-yellow-800 dark:text-yellow-200'
                                       }`}>
                                           {item.label}
                                       </span>
                                   </div>
                               ))}
                           </div>
                       </div>
                   )}

                   {/* Fundamental Data Card */}
                   <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                     <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-900 dark:text-slate-100">
                        <Activity className="h-5 w-5 text-purple-500" />
                        Fundamentals
                     </h3>
                     <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                        <div className="flex flex-col border-b border-slate-50 dark:border-slate-700 pb-2">
                            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center">
                               <Tooltip content="The industry category the company operates in.">Sector</Tooltip>
                            </span>
                            <span className="font-medium text-slate-900 dark:text-slate-200">{fundamentals.sector}</span>
                        </div>
                        <div className="flex flex-col border-b border-slate-50 dark:border-slate-700 pb-2">
                            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center">
                               <Tooltip content="Price-to-Earnings Ratio. A higher ratio suggests the stock is expensive relative to its earnings. Generally, a P/E below 20 is considered good value.">P/E Ratio</Tooltip>
                            </span>
                            <div>
                                <span className="font-medium text-slate-900 dark:text-slate-200 block">{fundamentals.pe || 'N/A'}</span>
                                {fundamentals.pe_peer_avg && fundamentals.pe_peer_avg !== "N/A" && (
                                    <span className="text-xs text-slate-400">Industry Avg: {fundamentals.pe_peer_avg}</span>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-col border-b border-slate-50 dark:border-slate-700 pb-2">
                            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center">
                               <Tooltip content="Annual dividend payments as a percentage of the stock price.">Div Yield</Tooltip>
                            </span>
                            <span className="font-medium text-slate-900 dark:text-slate-200">{fundamentals.div_yield?.toFixed(2)}%</span>
                        </div>
                        
                        {/* New Metrics */}
                        <div className="flex flex-col border-b border-slate-50 dark:border-slate-700 pb-2">
                            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center">
                               <Tooltip content="The total value of all a company's shares of stock.">Market Cap</Tooltip>
                            </span>
                            <span className="font-medium text-slate-900 dark:text-slate-200">
                                {typeof fundamentals.market_cap === 'number' 
                                    ? (fundamentals.market_cap / 1e9).toFixed(2) + "B" 
                                    : fundamentals.market_cap}
                            </span>
                        </div>
                        <div className="flex flex-col border-b border-slate-50 dark:border-slate-700 pb-2">
                            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center">
                               <Tooltip content="A measure of volatility. Beta > 1 means more volatile than the market; < 1 means less.">Volatility</Tooltip>
                            </span>
                            <div>
                                <span className={`font-bold text-sm ${
                                    fundamentals.volatility_score === 'High' ? 'text-red-500' : 
                                    fundamentals.volatility_score === 'Medium' ? 'text-yellow-600 dark:text-yellow-400' : 
                                    fundamentals.volatility_score === 'Low' ? 'text-green-600 dark:text-green-400' : 'text-slate-900 dark:text-slate-200'
                                }`}>
                                    {fundamentals.volatility_rating || 'N/A'}
                                </span>
                                <span className="text-xs text-slate-400 block">
                                    Beta: {typeof fundamentals.beta === 'number' ? fundamentals.beta.toFixed(2) : fundamentals.beta}
                                </span>
                            </div>
                        </div>
                        <div className="flex flex-col border-b border-slate-50 dark:border-slate-700 pb-2">
                            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center">
                               <Tooltip content="Earnings Per Share (Trailing Twelve Months). Profit allocated to each share over the last year.">EPS (TTM)</Tooltip>
                            </span>
                            <span className="font-medium text-slate-900 dark:text-slate-200">
                                {typeof fundamentals.eps === 'number' ? "$" + fundamentals.eps.toFixed(2) : (fundamentals.eps || "N/A")}
                            </span>
                        </div>
                         <div className="flex flex-col border-b border-slate-50 dark:border-slate-700 pb-2">
                            <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">52W High</span>
                            <span className="font-medium text-slate-900 dark:text-slate-200">
                                {typeof fundamentals.high52 === 'number' ? "$" + fundamentals.high52.toFixed(2) : (fundamentals.high52 || "N/A")}
                            </span>
                        </div>
                        <div className="flex flex-col border-b border-slate-50 dark:border-slate-700 pb-2">
                             <span className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">52W Low</span>
                             <span className="font-medium text-slate-900 dark:text-slate-200">
                                 {typeof fundamentals.low52 === 'number' ? "$" + fundamentals.low52.toFixed(2) : (fundamentals.low52 || "N/A")}
                            </span>
                        </div>
                      </div>
                   </div>
    
                   {/* Centered Ad Slot */}
                   <div className="flex justify-center py-4">
                       <AdSlot variant="rectangle" />
                   </div>

                   {/* Financial Insights (Sentiment & Earnings) */}
                   {data.deep_analysis && (
                       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                          <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-900 dark:text-slate-100">
                            <LineChart className="h-5 w-5 text-indigo-500" />
                            Financial Insights
                          </h3>
                          <div className="space-y-6">
                              {/* Sentiment */}
                              <div>
                                  <div className="flex justify-between items-center mb-2">
                                      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">News Sentiment (Real-Time)</span>
                                      <span className={`text-sm font-bold px-2 py-1 rounded ${
                                          data.deep_analysis.sentiment.overall === 'Buy' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' :
                                          data.deep_analysis.sentiment.overall === 'Sell' ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' :
                                          'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                                      }`}>
                                          {data.deep_analysis.sentiment.overall}
                                      </span>
                                  </div>
                                  <div className="flex h-2 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-700">
                                      <div style={{ width: `${(data.deep_analysis.sentiment.buy / (data.deep_analysis.sentiment.buy + data.deep_analysis.sentiment.hold + data.deep_analysis.sentiment.sell || 1)) * 100}%` }} className="bg-green-500" />
                                      <div style={{ width: `${(data.deep_analysis.sentiment.hold / (data.deep_analysis.sentiment.buy + data.deep_analysis.sentiment.hold + data.deep_analysis.sentiment.sell || 1)) * 100}%` }} className="bg-yellow-400" />
                                      <div style={{ width: `${(data.deep_analysis.sentiment.sell / (data.deep_analysis.sentiment.buy + data.deep_analysis.sentiment.hold + data.deep_analysis.sentiment.sell || 1)) * 100}%` }} className="bg-red-500" />
                                  </div>
                                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                                      <span>Buy ({data.deep_analysis.sentiment.buy})</span>
                                      <span>Hold ({data.deep_analysis.sentiment.hold})</span>
                                      <span>Sell ({data.deep_analysis.sentiment.sell})</span>
                                  </div>
                              </div>
    
                              {/* Earnings Surprise */}
                              <div className="border-t border-slate-50 dark:border-slate-700 pt-4">
                                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Last Earnings Surprise</span>
                                  <div className="flex items-end justify-between mt-1">
                                      <div>
                                          <div className="text-2xl font-bold text-slate-900 dark:text-white">
                                              {data.deep_analysis.earnings.surprise_pct ? (data.deep_analysis.earnings.surprise_pct > 0 ? '+' : '') + data.deep_analysis.earnings.surprise_pct.toFixed(2) + '%' : 'N/A'}
                                          </div>
                                          <div className="text-xs text-slate-500 dark:text-slate-400">
                                              Vs Estimate: {data.deep_analysis.earnings.estimate ? '$' + data.deep_analysis.earnings.estimate.toFixed(2) : 'N/A'}
                                          </div>
                                      </div>
                                      <div className={`text-sm font-medium ${data.deep_analysis.earnings.surprise_pct >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                                          {data.deep_analysis.earnings.surprise_pct ? (data.deep_analysis.earnings.surprise_pct >= 0 ? 'Beat' : 'Miss') : '-'}
                                      </div>
                                  </div>
                                  </div>
                                  
                                  {/* Earnings Text Summary */}
                                  <div className="mt-3">
                                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic">
                                          "{data.deep_analysis.earnings.summary_text || 'No report summary found.'}"
                                      </p>
                                  </div>
    
                              {/* Guidance */}
                              <div className="border-t border-slate-50 dark:border-slate-700 pt-4">
                                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Next Year Growth Est.</span>
                                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1">
                                      {data.deep_analysis.guidance.next_year_growth ? data.deep_analysis.guidance.next_year_growth.toFixed(2) + '%' : 'N/A'}
                                  </div>
                              </div>
                          </div>
                       </div>
                   )}
                   
                   {/* Related Assets */}
                   {data.related && data.related.length > 0 && (
                       <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-100 dark:border-slate-700 shadow-sm">
                         <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-slate-900 dark:text-slate-100">
                            <TrendingUp className="h-5 w-5 text-blue-500" />
                            Related Assets
                         </h3>
                         <div className="flex flex-wrap gap-2">
                            {data.related.map((ticker: string) => (
                                <Link 
                                  key={ticker} 
                                  href={`/stocks/${ticker}`}
                                  className="px-3 py-1 bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-600 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-slate-600 dark:hover:text-blue-300 transition-colors"
                                >
                                    {ticker}
                                </Link>
                            ))}
                         </div>
                       </div>
                   )}
                   
                   {/* Ad Placeholder */}
                   <div className="bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl p-8 flex items-center justify-center text-center">
                      <div>
                          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-2">Advertisement</span>
                          <div className="w-full text-slate-300 dark:text-slate-600 text-sm">AdSense Slot #48291</div>
                      </div>
                   </div>
               </div>
          </section>
      </div>

      {/* Right Ad Slot */}
      <AdSlot side="right" />
    </div>
  );
}
