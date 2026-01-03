import Link from 'next/link';
import { ArrowLeft, TrendingUp, Calculator, PieChart, Lightbulb } from 'lucide-react';

export default function StochasTrackOverview() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
        <Link href="/blog" className="inline-flex items-center text-sm text-slate-500 hover:text-indigo-600 mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Articles
        </Link>
        
        <article className="prose prose-slate dark:prose-invert lg:prose-lg mx-auto">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Your Complete Financial Command Center: How StochasTrack Works</h1>
            
            <div className="flex items-center gap-4 text-slate-500 text-sm mb-8 border-b border-slate-200 dark:border-slate-800 pb-8">
                <span>January 3, 2026</span>
                <span>•</span>
                <span>10 min read</span>
            </div>

            <p className="lead text-xl text-slate-600 dark:text-slate-300 mb-8">
                Most financial tools give you one piece of the puzzle. StochasTrack gives you the entire map. From Monte Carlo simulations to debt payoff strategies, from portfolio optimization to retirement planning—everything you need to make confident financial decisions, all in one place.
            </p>

            <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-slate-800 dark:to-slate-800 p-6 rounded-xl border border-indigo-100 dark:border-slate-700 my-8">
                <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-100 mb-2">The Problem We Solve</h3>
                <p className="text-indigo-800 dark:text-slate-300 text-sm">
                    Financial literacy shouldn't require a finance degree. Wall Street has access to sophisticated modeling tools—why shouldn't you? StochasTrack democratizes institutional-grade analytics, making them simple, visual, and <strong>free</strong>.
                </p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">The Three Pillars of Financial Confidence</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                StochasTrack is built on three core capabilities that work together to give you complete financial clarity:
            </p>

            <div className="space-y-8 my-10">
                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border-2 border-blue-200 dark:border-blue-900 shadow-sm">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                            <TrendingUp className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">1. Monte Carlo Simulations (Risk Modeling)</h3>
                            <p className="text-slate-600 dark:text-slate-300 mb-3 text-sm">
                                <strong>What it does:</strong> Projects thousands of potential future price paths for any stock or portfolio, showing you the full range of possible outcomes.
                            </p>
                            <p className="text-slate-600 dark:text-slate-300 mb-3 text-sm">
                                <strong>How it helps you:</strong> Instead of guessing "Will Tesla go up?", you see "There's a 90% chance Tesla will be between $150 and $400 in a year." You make decisions based on probabilities, not hope.
                            </p>
                            <div className="bg-blue-50 dark:bg-slate-900 p-3 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                                <strong>Use Case:</strong> You're thinking of investing $10k in NVDA. Run a simulation. If the 10th percentile (worst likely case) is -30%, ask yourself: "Can I stomach a $3k loss?" If no, adjust your position size.
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border-2 border-purple-200 dark:border-purple-900 shadow-sm">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center">
                            <PieChart className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">2. Portfolio Mixer (Asset Allocation)</h3>
                            <p className="text-slate-600 dark:text-slate-300 mb-3 text-sm">
                                <strong>What it does:</strong> Lets you design custom portfolios (stocks/bonds/gold) and visualize how they'd perform under 1,000+ market scenarios.
                            </p>
                            <p className="text-slate-600 dark:text-slate-300 mb-3 text-sm">
                                <strong>How it helps you:</strong> Asset allocation determines 90%+ of your returns. Test drive a 60/40, 80/20, or All-Weather portfolio before committing real money. See which mix gives you the best risk-adjusted returns.
                            </p>
                            <div className="bg-purple-50 dark:bg-slate-900 p-3 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                                <strong>Use Case:</strong> You're 35 with a high-risk tolerance. Compare 100% stocks vs. 80/20 stocks/bonds. The 80/20 might only reduce median returns by 1% but cut worst-case losses by 15%. Worth it?
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border-2 border-emerald-200 dark:border-emerald-900 shadow-sm">
                    <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center">
                            <Calculator className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">3. Financial Calculators (Tactical Planning)</h3>
                            <p className="text-slate-600 dark:text-slate-300 mb-3 text-sm">
                                <strong>What it does:</strong> 20 specialized calculators covering debt payoff, retirement planning, mortgage amortization, tax estimation, FIRE math, and more.
                            </p>
                            <p className="text-slate-600 dark:text-slate-300 mb-3 text-sm">
                                <strong>How it helps you:</strong> Turns abstract financial questions into concrete action plans. "Should I pay extra on my mortgage?" becomes "Paying $300 extra saves $87k and cuts 8 years off the loan."
                            </p>
                            <div className="bg-emerald-50 dark:bg-slate-900 p-3 rounded-lg text-xs text-slate-600 dark:text-slate-400">
                                <strong>Use Case:</strong> You have $20k credit card debt at 18% APR. Use the Debt Payoff calculator to compare Snowball vs. Avalanche. Avalanche saves you $2,400 in interest and gets you debt-free 4 months faster.
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">How They Work Together: A Real Example</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                Let's walk through how Sarah, a 32-year-old software engineer, used all three tools to transform her finances:
            </p>

            <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 my-8">
                <h4 className="font-bold text-slate-900 dark:text-white mb-4">Sarah's Financial Journey</h4>
                
                <div className="space-y-4 text-sm">
                    <div className="flex gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold">1</div>
                        <div>
                            <strong className="text-slate-900 dark:text-white">Starting Point:</strong>
                            <p className="text-slate-600 dark:text-slate-400">$80k salary, $15k credit card debt, $50k in a random mix of stocks, no clear plan</p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">2</div>
                        <div>
                            <strong className="text-slate-900 dark:text-white">Step 1: Kill the Debt</strong>
                            <p className="text-slate-600 dark:text-slate-400 mb-2">Used the <strong>Credit Card Payoff Calculator</strong> → Paying $1,200/month instead of minimums gets her debt-free in 14 months, saving $4,800 in interest.</p>
                            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-medium">Result: Clear action plan with end date</span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">3</div>
                        <div>
                            <strong className="text-slate-900 dark:text-white">Step 2: Optimize Investments</strong>
                            <p className="text-slate-600 dark:text-slate-400 mb-2">Input her random stock picks into <strong>Monte Carlo</strong> → Saw 10th percentile was -40% (too risky). Switched to index funds.</p>
                            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-medium">Result: Lower risk, better diversification</span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">4</div>
                        <div>
                            <strong className="text-slate-900 dark:text-white">Step 3: Build the Portfolio</strong>
                            <p className="text-slate-600 dark:text-slate-400 mb-2">Used <strong>Portfolio Mixer</strong> to test 70/30 vs. 80/20 stock/bond allocations. Chose 75/25 as her sweet spot.</p>
                            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-medium">Result: Data-backed asset allocation</span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">5</div>
                        <div>
                            <strong className="text-slate-900 dark:text-white">Step 4: Plan for FIRE</strong>
                            <p className="text-slate-600 dark:text-slate-400 mb-2">After debt payoff, used <strong>Retirement Planner</strong> → At $1,500/month savings + 7% returns, she'll have $1.2M by 55. The <strong>Safe Withdrawal Rate</strong> calculator confirmed 4% ($48k/year) is sustainable.</p>
                            <span className="text-emerald-600 dark:text-emerald-400 text-xs font-medium">Result: Clear retirement timeline</span>
                        </div>
                    </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-indigo-600 dark:text-indigo-400 font-bold">18 Months Later:</p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">Debt-free, investing $2,000/month in a diversified portfolio, on track to retire at 55 with a 95% success rate.</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">Who is StochasTrack For?</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                Our tools are designed for anyone who wants to take control of their financial future:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                <div className="bg-blue-50 dark:bg-slate-800 p-4 rounded-lg border border-blue-100 dark:border-slate-700">
                    <h4 className="font-bold text-blue-900 dark:text-blue-100 mb-2">Beginners</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Start with the Budget Planner and Compound Interest calculators. Build your foundation.</p>
                </div>

                <div className="bg-purple-50 dark:bg-slate-800 p-4 rounded-lg border border-purple-100 dark:border-slate-700">
                    <h4 className="font-bold text-purple-900 dark:text-purple-100 mb-2">DIY Investors</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Use Monte Carlo + Portfolio Mixer to test strategies before risking real money.</p>
                </div>

                <div className="bg-emerald-50 dark:bg-slate-800 p-4 rounded-lg border border-emerald-100 dark:border-slate-700">
                    <h4 className="font-bold text-emerald-900 dark:text-emerald-100 mb-2">FIRE Seekers</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Safe Withdrawal Rate, Net Worth Tracker, and Retirement Planner are your roadmap to early retirement.</p>
                </div>

                <div className="bg-amber-50 dark:bg-slate-800 p-4 rounded-lg border border-amber-100 dark:border-slate-700">
                    <h4 className="font-bold text-amber-900 dark:text-amber-100 mb-2">Homebuyers</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">Mortgage Calculator, Rent vs Buy, and Extra Payment tools make your biggest purchase data-driven.</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">Why StochasTrack is Different</h2>
            <div className="space-y-3 my-6">
                <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm"><strong>100% Free:</strong> No paywalls, no premium tiers. Tools that cost $hundreds/month elsewhere.</p>
                </div>
                <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm"><strong>Institutional-Grade Math:</strong> Real Monte Carlo simulations, not simplified guesses.</p>
                </div>
                <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm"><strong>Visual First:</strong> Charts and graphs, not spreadsheets. Understand at a glance.</p>
                </div>
                <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 text-sm"><strong>Education Built-In:</strong> Every tool includes guides, tips, and rules of thumb.</p>
                </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">Your Next Steps</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                Financial freedom isn't luck—it's a system. Here's how to start:
            </p>

            <ol className="list-decimal list-inside space-y-3 text-slate-600 dark:text-slate-300 mb-8">
                <li className="pl-2"><strong>Assess where you are:</strong> Use the Budget Planner and Net Worth Calculator</li>
                <li className="pl-2"><strong>Eliminate high-interest debt:</strong> Debt Payoff or Credit Card Payoff calculators</li>
                <li className="pl-2"><strong>Build your portfolio:</strong> Portfolio Mixer to find your ideal allocation</li>
                <li className="pl-2"><strong>Test individual positions:</strong> Monte Carlo for specific stocks</li>
                <li className="pl-2"><strong>Plan the endgame:</strong> Retirement + Safe Withdrawal calculators</li>
            </ol>

            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 rounded-2xl text-white mt-12 shadow-lg">
                <div className="flex items-start gap-4">
                    <Lightbulb className="h-8 w-8 flex-shrink-0" />
                    <div>
                        <h3 className="text-2xl font-bold mb-3">Knowledge is Power. Data is Confidence.</h3>
                        <p className="mb-6 text-indigo-100">
                            Stop making financial decisions in the dark. Every simulation, every calculation, every optimization brings you one step closer to the life you want.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/portfolio" className="inline-block bg-white text-indigo-600 font-medium px-5 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
                                Portfolio Mixer
                            </Link>
                            <Link href="/calculators" className="inline-block bg-white text-indigo-600 font-medium px-5 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
                                Calculators
                            </Link>
                            <Link href="/" className="inline-block bg-purple-700 text-white font-medium px-5 py-2 rounded-lg hover:bg-purple-800 transition-colors">
                                Run Simulation
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    </div>
  );
}
