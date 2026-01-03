"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, TrendingUp, Shield } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TrendingCarousel } from "@/components/TrendingCarousel";

export default function Home() {
  const [ticker, setTicker] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (ticker.trim()) {
      router.push(`/stocks/${ticker.trim().toUpperCase()}`);
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 flex flex-col items-center text-center px-4">
         <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50 via-white to-white opacity-70"></div>
         
         <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-8 border border-blue-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Stochastic Engine v1.0 Online
         </div>

         <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 max-w-4xl">
            Visualize the Future of <br className="hidden md:block"/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Your Portfolio</span>
         </h1>

         <p className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl leading-relaxed">
            Stop guessing. Use institutional-grade Monte Carlo simulations to analyze the probability of thousands of potential market scenarios.
         </p>

         <form onSubmit={handleSearch} className="w-full max-w-lg relative mb-12">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
               <Search className="h-6 w-6 text-slate-400" />
            </div>
            <input 
              type="text"
              value={ticker}
              onChange={(e) => setTicker(e.target.value)}
              placeholder="Enter Ticker Symbol (e.g. NVDA, SPY)..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 shadow-xl shadow-blue-900/5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
            />
            <Button 
                type="submit" 
                className="absolute right-2 top-2 bottom-2 rounded-xl"
            >
               Analyze <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
         </form>

         {/* Trending Tickers Carousel */}
         <TrendingCarousel />

         {/* Features Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full text-left">
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                   <TrendingUp className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Price Forecasting</h3>
                <p className="text-slate-500 text-sm">Visualize 1,000+ potential future price paths using Geometric Brownian Motion.</p>
             </div>
             
             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-10 w-10 bg-green-50 rounded-lg flex items-center justify-center mb-4">
                   <Shield className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Risk Analysis</h3>
                <p className="text-slate-500 text-sm">Understand your Value at Risk (VaR) and prepare for worst-case market downturns.</p>
             </div>

             <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="h-10 w-10 bg-purple-50 rounded-lg flex items-center justify-center mb-4">
                   <Search className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-lg mb-2">Deep Fundamentals</h3>
                <p className="text-slate-500 text-sm">Get instant context with P/E ratios, dividend yields, and sector benchmarks.</p>
             </div>
         </div>

      </section>
    </div>
  );
}
