'use client';

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, Line, LineChart, ComposedChart } from 'recharts';

interface PriceChartProps {
  history: number[];
  meanPath: number[];
  upperPath: number[];
  lowerPath: number[];
  days?: number;
}

// Helper to convert days to human-readable period
function getPeriodLabel(days: number): string {
  if (days <= 30) return '30 Days';
  if (days <= 60) return '60 Days';
  if (days <= 90) return '90 Days';
  if (days <= 252) return '1 Year';
  if (days <= 1260) return `${Math.round(days / 252)} Years`;
  return `${Math.round(days / 252)} Years`;
}

export function PriceChart({ history = [], meanPath = [], upperPath = [], lowerPath = [], days = 252 }: PriceChartProps) {
  // 1. Prepare Data
  const data: any[] = [];

  // Add History Data
  history.forEach((val, idx) => {
    data.push({
      name: `Past day ${history.length - idx}`,
      type: 'history',
      history: val, // Fixed key from 'price' to 'history'
      mean: null,
      upper_95: null,
      lower_5: null
    });
  });

  // Add Connection Point (Last history value starts the projection)
  if (history.length > 0) {
    const lastVal = history[history.length - 1];
    // We update the last entry to also be the start of the projection lines
    data[data.length - 1].mean = lastVal;
    data[data.length - 1].upper_95 = lastVal;
    data[data.length - 1].lower_5 = lastVal;
  }

  // Add Projection Data
  meanPath.forEach((val, idx) => {
    // Skip index 0 if it's redundant with the connection point, but usually meanPath includes the start?
    // Let's assume meanPath starts at t=1 relative to history end, or t=0. 
    // If it starts at t=0 (current price), we should merge.
    // For safety, let's just append.
    data.push({
      name: `Future day ${idx + 1}`,
      history: null, // Historical data ends here
      mean: val,
      upper_95: upperPath[idx], // Use new key
      lower_5: lowerPath[idx]   // Use new key
    });
  });

  // 2. Calculate Domain for Y-Axis (This part is not directly used by the YAxis domain function provided in the instruction, but kept for completeness if needed elsewhere)
  const allValues = [
    ...history,
    ...meanPath,
    ...upperPath,
    ...lowerPath
  ].filter(v => v !== null && v !== undefined);

  const minPrice = Math.min(...allValues);
  const maxPrice = Math.max(...allValues);
  const buffer = (maxPrice - minPrice) * 0.1; // 10% buffer

  return (
    <div className="w-full bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
        <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100">Monte Carlo Projection ({getPeriodLabel(days)})</h3>
        <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={data} margin={{ top: 20, right: 20, left: 10, bottom: 10 }}>
                        <defs>
                            <linearGradient id="colorUpper" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorLower" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.1} vertical={false} />
                        <XAxis 
                            dataKey="name" 
                            hide={true} 
                        />
                        <YAxis 
                            domain={[
                                (dataMin: number) => Math.floor(dataMin * 0.85),
                                (dataMax: number) => Math.ceil(dataMax * 1.15)
                            ]}
                            orientation="left"
                            tick={{fontSize: 12, fill: '#64748B'}}
                            tickFormatter={(value) => `$${value}`}
                            axisLine={false}
                            tickLine={false}
                            width={40}
                        />
                <Tooltip 
                    formatter={(value: any) => [
                        `$${typeof value === 'number' ? value.toFixed(2) : value}`, 
                        ""
                    ]}
                    contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        borderRadius: '8px', 
                        border: 'none', 
                        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' 
                    }}
                />
                
                {/* Upper Bound (Green) */}
                <Area 
                    type="monotone" 
                    dataKey="upper_95" 
                    stroke="#10B981" 
                    fill="url(#colorUpper)" 
                    fillOpacity={1} 
                    strokeWidth={2}
                    name="Best Case (Top 5%)"
                    connectNulls
                />
                
                {/* Mean Projection (Blue) */}
                <Line 
                    type="monotone" 
                    dataKey="mean" 
                    stroke="#3B82F6" 
                    strokeWidth={3} 
                    dot={false}
                    name="Projected Mean"
                    connectNulls
                />
                
                {/* Lower Bound (Red) */}
                <Area 
                    type="monotone" 
                    dataKey="lower_5" 
                    stroke="#EF4444" 
                    fill="url(#colorLower)" 
                    fillOpacity={1} 
                    strokeWidth={2}
                    name="Worst Case (Bottom 5%)"
                    connectNulls
                />
                
                {/* History (Grey) */}
                <Line 
                    type="monotone" 
                    dataKey="history" 
                    stroke="#64748B" 
                    strokeWidth={2} 
                    dot={false}
                    connectNulls
                    name="Historical"
                />
            </ComposedChart>
        </ResponsiveContainer>
        </div>
    </div>
  );
}
