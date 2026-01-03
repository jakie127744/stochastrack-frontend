"use client";

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Calendar } from 'lucide-react';

const TIME_OPTIONS = [
    { label: '30 Days', value: 30 },
    { label: '60 Days', value: 60 },
    { label: '90 Days', value: 90 },
    { label: '1 Year', value: 252 },
    { label: '5 Years', value: 1260 },
    { label: '10 Years', value: 2520 },
    { label: '15 Years', value: 3780 },
    { label: '20 Years', value: 5040 },
    { label: '25 Years', value: 6300 },
    { label: '30 Years', value: 7560 },
];

export function SimulationControls({ symbol, currentDays }: { symbol: string, currentDays: number }) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newDays = parseInt(e.target.value);
        setIsLoading(true);
        // Navigate to the same page with the new days parameter
        router.push(`/stocks/${symbol}?days=${newDays}`);
    };

    return (
        <div className="flex items-center gap-3 bg-white dark:bg-slate-800 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm">
            <Calendar className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Simulation Period:</span>
            <select 
                value={currentDays}
                onChange={handleChange}
                disabled={isLoading}
                className="bg-transparent text-sm font-semibold text-slate-900 dark:text-slate-100 focus:outline-none cursor-pointer disabled:opacity-50"
            >
                {TIME_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value} className="bg-white dark:bg-slate-800">
                        {opt.label}
                    </option>
                ))}
            </select>
            {isLoading && <span className="text-xs text-slate-400 animate-pulse">Loading...</span>}
        </div>
    );
}
