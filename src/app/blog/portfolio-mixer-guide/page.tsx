import Link from 'next/link';
import { ArrowLeft, TrendingUp, PieChart } from 'lucide-react';

export default function PortfolioMixerGuide() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
        <Link href="/blog" className="inline-flex items-center text-sm text-slate-500 hover:text-indigo-600 mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Articles
        </Link>
        
        <article className="prose prose-slate dark:prose-invert lg:prose-lg mx-auto">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Portfolio Mixer: Build Your Perfect Investment Strategy</h1>
            
            <div className="flex items-center gap-4 text-slate-500 text-sm mb-8 border-b border-slate-200 dark:border-slate-800 pb-8">
                <span>January 3, 2026</span>
                <span>•</span>
                <span>7 min read</span>
            </div>

            <p className="lead text-xl text-slate-600 dark:text-slate-300 mb-8">
                Building the perfect portfolio shouldn't require a PhD in finance. With StochasTrack's Portfolio Mixer, you can test drive professional asset allocation strategies, visualize thousands of market scenarios, and make data-driven decisions with confidence.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">What Makes a Great Portfolio?</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                The secret to investment success isn't picking the next hot stock—it's <strong>asset allocation</strong>. Studies show that over 90% of portfolio performance comes from <em>how</em> you divide your money across asset classes, not which specific stocks you pick.
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                A well-diversified portfolio balances three critical factors:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 mb-6">
                <li><strong>Growth Potential:</strong> Higher expected returns over the long term</li>
                <li><strong>Risk Management:</strong> Protection against catastrophic losses</li>
                <li><strong>Behavioral Sustainability:</strong> Can you sleep at night during a 30% crash?</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">How the Portfolio Mixer Works</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                Our tool uses <strong>Monte Carlo simulations</strong>—the same statistical method used by Wall Street quants—to project thousands of possible future outcomes for your portfolio.
            </p>
            
            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 my-8">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-indigo-600" />
                    Step-by-Step Process
                </h3>
                <ol className="list-decimal list-inside space-y-3 text-slate-600 dark:text-slate-300">
                    <li><strong>Choose Your Mix:</strong> Adjust the slider to set your stock/bond ratio (e.g., 80/20, 60/40)</li>
                    <li><strong>Pick Real ETFs:</strong> Select specific tickers like VTI (US stocks), VXUS (International), BND (Bonds)</li>
                    <li><strong>Run the Simulation:</strong> We project 1,000+ potential paths your portfolio could take</li>
                    <li><strong>Analyze Results:</strong> View the median outcome, best/worst cases, and probability ranges</li>
                </ol>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">Classic Portfolio Strategies</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                Not sure where to start? Here are battle-tested allocations recommended by industry legends:
            </p>

            <div className="grid grid-cols-1 gap-4 my-8">
                <div className="bg-blue-50 dark:bg-slate-800 p-5 rounded-xl border border-blue-100 dark:border-slate-700">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">Three-Fund Portfolio (Bogleheads)</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">60% US Stocks / 30% International / 10% Bonds</p>
                    <p className="text-xs text-slate-500">Simple, diversified, and tax-efficient. Perfect for beginners and retirees alike.</p>
                </div>

                <div className="bg-emerald-50 dark:bg-slate-800 p-5 rounded-xl border border-emerald-100 dark:border-slate-700">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">All-Weather Portfolio (Ray Dalio)</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">30% Stocks / 40% Long Bonds / 15% Short Bonds / 7.5% Gold / 7.5% Commodities</p>
                    <p className="text-xs text-slate-500">Designed to perform in any economic environment—boom, bust, inflation, or deflation.</p>
                </div>

                <div className="bg-purple-50 dark:bg-slate-800 p-5 rounded-xl border border-purple-100 dark:border-slate-700">
                    <h4 className="font-bold text-slate-900 dark:text-white mb-2">Aggressive Growth</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">100% Stocks (80% US / 20% International)</p>
                    <p className="text-xs text-slate-500">For long time horizons (20+ years). Expect wild swings but maximum growth potential.</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">Understanding the Results</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                After running a simulation, you'll see a "fan" of outcomes radiating from today's value. Here's how to read it:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 mb-6">
                <li><strong>Median Path (solid line):</strong> 50% of outcomes are above this, 50% below</li>
                <li><strong>10th/90th Percentile (shaded area):</strong> 80% of outcomes fall within this range</li>
                <li><strong>Best/Worst Case:</strong> The extreme tails—useful for stress testing</li>
            </ul>

            <div className="bg-amber-50 dark:bg-slate-800 p-6 rounded-xl border border-amber-200 dark:border-slate-700 mt-8">
                <h3 className="text-lg font-bold text-amber-900 dark:text-amber-100 mb-2">⚠️ Important Caveat</h3>
                <p className="text-amber-800 dark:text-slate-300 text-sm">
                    Past performance does not guarantee future results. Monte Carlo simulations are based on <em>historical</em> volatility and returns. Black swan events (2008 crisis, COVID crash) can and will happen. Always maintain an emergency fund and don't invest money you might need in the next 5 years.
                </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">Pro Tips for Power Users</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-300 mb-6">
                <div className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">1</div>
                    <div>
                        <strong>Test Multiple Scenarios:</strong> Run 70/30, 60/40, and 50/50 portfolios side-by-side. See how small tweaks affect your worst-case outcomes.
                    </div>
                </div>
                <div className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">2</div>
                    <div>
                        <strong>Rebalance Annually:</strong> If stocks surge and bonds lag, your 60/40 might drift to 70/30. Sell winners, buy losers to maintain your target mix.
                    </div>
                </div>
                <div className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">3</div>
                    <div>
                        <strong>Consider Tax Location:</strong> Hold bonds in tax-advantaged (IRA/401k) accounts; stocks in taxable accounts (preferably total market index funds).
                    </div>
                </div>
            </div>

            <div className="bg-indigo-50 dark:bg-slate-800 p-6 rounded-xl border border-indigo-100 dark:border-slate-700 mt-12">
                <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-100 mb-2 flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Start Mixing Your Portfolio
                </h3>
                <p className="text-indigo-700 dark:text-slate-300 mb-4">
                    Ready to build a portfolio tailored to your risk tolerance and goals? Try different allocations and see how they perform across thousands of market scenarios.
                </p>
                <Link href="/portfolio" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded-lg transition-colors">
                    Open Portfolio Mixer
                </Link>
            </div>
        </article>
    </div>
  );
}
