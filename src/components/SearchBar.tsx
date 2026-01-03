"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Loader2 } from "lucide-react";
import { API_URL } from "@/lib/api-config";

interface SearchResult {
  symbol: string;
  name: string;
  exch: string;
  type: string;
}

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (query.length >= 2) {
        setIsLoading(true);
        try {
          const res = await fetch(`${API_URL}/api/search?q=${encodeURIComponent(query)}`);
          if (res.ok) {
            const data = await res.json();
            setResults(data);
            setShowDropdown(true);
          }
        } catch (error) {
          console.error("Search failed", error);
        } finally {
          setIsLoading(false);
        }
      } else {
        setResults([]);
        setShowDropdown(false);
      }
    }, 400); // 400ms debounce

    return () => clearTimeout(timer);
  }, [query]);

  // Handle Click Outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
        if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
            setShowDropdown(false);
        }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (symbol: string) => {
    setShowDropdown(false);
    setQuery(""); // Clear or keep? Usually clear or set to symbol. Let's clear for now.
    router.push(`/stocks/${symbol}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
       // Default to search first result if available, or just go to ticker page
       handleSelect(query.toUpperCase());
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full z-50">
      <form onSubmit={handleSubmit} className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {isLoading ? (
             <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />
          ) : (
             <Search className="h-5 w-5 text-gray-400" />
          )}
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search Company or Ticker"
          className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-slate-700 rounded-lg leading-5 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm transition-shadow shadow-sm"
        />
      </form>

      {/* Dropdown Results */}
      {showDropdown && results.length > 0 && (
          <div className="absolute mt-1 w-full bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden max-h-80 overflow-y-auto">
              <ul>
                  {results.map((item) => (
                      <li 
                        key={item.symbol}
                        onClick={() => handleSelect(item.symbol)}
                        className="px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 cursor-pointer border-b last:border-b-0 border-slate-100 dark:border-slate-800 flex justify-between items-center group"
                      >
                          <div>
                              <div className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                                  {item.symbol}
                              </div>
                              <div className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[180px]">
                                  {item.name}
                              </div>
                          </div>
                          <span className="text-[10px] uppercase font-semibold text-slate-400 bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">
                              {item.exch}
                          </span>
                      </li>
                  ))}
              </ul>
          </div>
      )}
    </div>
  );
}
