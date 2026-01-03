import React from 'react';

type GuideTip = {
  title: string;
  description: string;
};

type Props = {
  tips: GuideTip[];
};

export function CalculatorGuide({ tips }: Props) {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Financial Calculator Guide</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {tips.map((tip, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-600">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-2">{tip.title}</h4>
            <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">{tip.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
