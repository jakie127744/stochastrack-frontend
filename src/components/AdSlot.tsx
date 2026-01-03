"use client"

import React from 'react';

export function AdSlot({ side, variant = 'vertical' }: { side?: 'left' | 'right', variant?: 'vertical' | 'rectangle' }) {
  if (variant === 'rectangle') {
      return (
        <div className="w-full h-[90px] bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-center text-center p-4">
            <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">ADVERTISEMENT</span>
                <div className="text-slate-300 dark:text-slate-600 text-[10px]">AdSense Slot #48291</div>
            </div>
        </div>
      );
  }

  return (
    <div className="hidden xl:flex flex-col gap-4 w-[160px] flex-shrink-0">
      <div className="sticky top-24 space-y-4">
        <div className="bg-slate-50 dark:bg-slate-800 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-xl h-[600px] flex items-center justify-center text-center p-4">
            <div>
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest block mb-2">Ad Space ({side})</span>
                <div className="text-slate-300 dark:text-slate-600 text-xs">Vertical Skyscraper</div>
            </div>
        </div>
      </div>
    </div>
  );
}
