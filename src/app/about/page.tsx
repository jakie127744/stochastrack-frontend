import { TrendingUp, Activity, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto p-8 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100">Methodology</h1>
        <p className="text-xl text-slate-500 dark:text-slate-400">How StochasTrack simulates potential market scenarios.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 space-y-8">
        <section>
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
             </div>
             <h2 className="text-2xl font-bold dark:text-white">Monte Carlo Simulation</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            We don't trust single-point predictions. Instead, we use <strong>Geometric Brownian Motion (GBM)</strong> to simulate 1,000 parallel futures for an asset. 
            By analyzing the stock's historical volatility (Beta) and drift, we project thousands of potential price paths.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                <Activity className="h-6 w-6 text-purple-600 dark:text-purple-400" />
             </div>
             <h2 className="text-2xl font-bold dark:text-white">Understanding Probabilities</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            The results you see aren't guarantees—they are probabilities.
          </p>
          <ul className="list-disc pl-6 mt-4 space-y-2 text-slate-600 dark:text-slate-300">
             <li><strong>Mean Price:</strong> The average outcome of all 1,000 simulations.</li>
             <li><strong>Upper 95%:</strong> An optimistic scenario (top 5% of outcomes).</li>
             <li><strong>Lower 5% (VaR):</strong> A pessimistic scenario. This helps you understand "Value at Risk".</li>
          </ul>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
             <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <ShieldCheck className="h-6 w-6 text-green-600 dark:text-green-400" />
             </div>
             <h2 className="text-2xl font-bold dark:text-white">Data Sources</h2>
          </div>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Market data is sourced via <span className="font-mono bg-slate-100 dark:bg-slate-700 px-1 rounded">yahooquery</span>, providing real-time pricing and fundamental metrics. 
            However, all financial trading involves risk. StochasTrack is a research tool, not a financial advisor.
          </p>
        </section>
      </div>
    </div>
  );
}
