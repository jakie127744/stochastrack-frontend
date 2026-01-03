import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function MonteCarloArticle() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
        <Link href="/blog" className="inline-flex items-center text-sm text-slate-500 hover:text-indigo-600 mb-8 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Articles
        </Link>
        
        <article className="prose prose-slate dark:prose-invert lg:prose-lg mx-auto">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">Understanding Monte Carlo Simulations</h1>
            
            <div className="flex items-center gap-4 text-slate-500 text-sm mb-8 border-b border-slate-200 dark:border-slate-800 pb-8">
                <span>January 3, 2025</span>
                <span>•</span>
                <span>5 min read</span>
            </div>

            <p className="lead text-xl text-slate-600 dark:text-slate-300 mb-8">
                Uncertainty is the only certainty in financial markets. Monte Carlo simulations offer a powerful way to peek through the fog, replacing single-point guesses with a probability-based roadmap of the future.
            </p>

            <div className="my-10 p-2 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                    <Image 
                        src="/images/monte-carlo-chart.png" 
                        alt="Monte Carlo Simulation Chart showing projected price paths" 
                        fill
                        className="object-contain"
                    />
                </div>
                <p className="text-center text-sm text-slate-500 mt-2 italic">A sample Monte Carlo projection from StochasTrack, visualizing thousands of potential future price paths.</p>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">What is it?</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                A <strong>Monte Carlo simulation</strong> is a mathematical technique used to model the probability of different outcomes in a process that cannot easily be predicted due to the intervention of random variables. It is essentially a way of virtually "rolling the dice" thousands of times to see all possible outcomes.
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                In finance, instead of asking "What will the price of Apple be in a year?", we ask "What are the 10,000 most likely paths Apple's price could take, given its historical volatility?"
            </p>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">A Brief History</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                The method was coined in the 1940s by <strong>Stanislaw Ulam</strong>, a mathematician working on the Manhattan Project. Recovering from an illness and playing solitaire, Ulam wondered what the probability was of winning a hand. He realized that calculating the combinatorics was brutally difficult, but simply playing out the game 100 times and counting the wins was much easier.
            </p>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                He shared this idea with <strong>John von Neumann</strong>, who recognized its potential for complex physics problems (like neutron diffusion). They code-named it "Monte Carlo" after the famous casino in Monaco, a nod to Ulam's gambling uncle and the element of chance central to the method.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">How It Works</h2>
            <ol className="list-decimal list-inside space-y-4 text-slate-600 dark:text-slate-300 mb-8">
                <li className="pl-2">
                    <strong>Define the Inputs:</strong> We start with known data, such as a stock's current price, its historical <span className="text-indigo-600 font-medium">Drift</span> (average return), and <span className="text-indigo-600 font-medium">Volatility</span> (standard deviation).
                </li>
                <li className="pl-2">
                    <strong>Generate Random Variables:</strong> We introduce a random element (stochastic component) representing daily market noise.
                </li>
                <li className="pl-2">
                    <strong>Run Iterations:</strong> We simulate the stock's path one day at a time, thousands of times over. Each simulation (or "walk") tells a different story.
                </li>
                <li className="pl-2">
                    <strong>Analyze the Aggregate:</strong> By looking at all 1,000+ simulations together, we can form a "cone" of probability. We can say "There is a 95% chance the price will end up between $X and $Y."
                </li>
            </ol>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mt-12 mb-4">Why the Industry Uses It</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
                Modern Portfolio Theory (MPT) and risk management rely heavily on Monte Carlo methods. Investment banks, hedge funds, and financial planners use it for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-slate-600 dark:text-slate-300 mb-6">
                <li><strong>Value at Risk (VaR):</strong> Estimating the maximum potential loss over a given timeframe (e.g., "We are 99% sure we won't lose more than $5M tomorrow").</li>
                <li><strong>Retirement Planning:</strong> determining the probability that a portfolio will last for a client's entire retirement.</li>
                <li><strong>Option Pricing:</strong> Valuing complex derivatives where traditional formulas (like Black-Scholes) fall short.</li>
            </ul>

            <div className="bg-indigo-50 dark:bg-slate-800 p-6 rounded-xl border border-indigo-100 dark:border-slate-700 mt-12">
                <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-100 mb-2">Try It Yourself</h3>
                <p className="text-indigo-700 dark:text-slate-300 mb-4">
                    StochasTrack puts this institutional-grade power in your hands. Search for any ticker to run your own live Monte Carlo simulation.
                </p>
                <Link href="/" className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded-lg transition-colors">
                    Start a Simulation
                </Link>
            </div>
        </article>
    </div>
  );
}
