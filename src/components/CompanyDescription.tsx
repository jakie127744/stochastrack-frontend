"use client";

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export function CompanyDescription({ summary }: { summary: string }) {
    const [isExpanded, setIsExpanded] = useState(false);
    
    // If summary is short, just show it all without toggle
    if (!summary || summary.length <= 150) {
        return <p className="text-slate-500 dark:text-slate-400 max-w-2xl text-lg">{summary}</p>;
    }

    return (
        <div className="max-w-2xl">
            <p className={`text-slate-500 dark:text-slate-400 text-lg transition-all duration-300 ease-in-out ${isExpanded ? '' : 'line-clamp-2'}`}>
                {summary}
            </p>
            <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="mt-1 flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 focus:outline-none"
            >
                {isExpanded ? (
                    <>
                        Read Less <ChevronUp className="h-3 w-3" />
                    </>
                ) : (
                    <>
                        Read More <ChevronDown className="h-3 w-3" />
                    </>
                )}
            </button>
        </div>
    );
}
