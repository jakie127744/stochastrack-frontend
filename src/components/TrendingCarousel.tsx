"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TrendingUp, TrendingDown, Loader2 } from 'lucide-react';
import { API_URL } from '@/lib/api-config';

// Hardcoded trending tickers (in production, this could come from an API based on search volume)
const TRENDING_TICKERS = ['AAPL', 'MSFT', 'NVDA', 'TSLA', 'AMZN', 'GOOGL', 'META', 'SPY'];

interface TickerData {
    symbol: string;
    price: number;
    change: number;
    changePercent: number;
    name: string;
}

export function TrendingCarousel() {
    const [tickers, setTickers] = useState<TickerData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchPrices() {
            try {
                const results = await Promise.all(
                    TRENDING_TICKERS.map(async (symbol) => {
                        try {
                            const res = await fetch(`${API_URL}/api/quote/${symbol}`);
                            if (res.ok) {
                                return await res.json();
                            }
                            return null;
                        } catch {
                            return null;
                        }
                    })
                );
                setTickers(results.filter(Boolean) as TickerData[]);
            } catch (e) {
                console.error("Failed to fetch trending prices", e);
            } finally {
                setLoading(false);
            }
        }
        
        fetchPrices();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
            </div>
        );
    }

    if (tickers.length === 0) {
        return null; // Don't show if no data
    }

    return (
        <div className="w-full max-w-5xl mx-auto mb-12">
            <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 text-center">
                Trending Now
            </h2>
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                {tickers.map((ticker) => (
                    <Link 
                        key={ticker.symbol}
                        href={`/stocks/${ticker.symbol}`}
                        className="flex-shrink-0 bg-white border border-slate-200 rounded-xl p-4 hover:shadow-lg hover:border-blue-300 transition-all min-w-[140px] group"
                    >
                        <div className="flex items-center justify-between mb-2">
                            <span className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                {ticker.symbol}
                            </span>
                            {ticker.changePercent >= 0 ? (
                                <TrendingUp className="h-4 w-4 text-green-500" />
                            ) : (
                                <TrendingDown className="h-4 w-4 text-red-500" />
                            )}
                        </div>
                        <div className="text-xl font-semibold text-slate-800">
                            ${ticker.price.toFixed(2)}
                        </div>
                        <div className={`text-sm font-medium ${
                            ticker.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                            {ticker.changePercent >= 0 ? '+' : ''}{ticker.changePercent.toFixed(2)}%
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
