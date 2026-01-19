'use client';

import { motion } from 'framer-motion';
import {
  ComposedChart,
  Area,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
  CartesianGrid,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { ForecastPoint, HistoricalPoint } from '@/lib/api';
import { formatCompactNumber } from '@/lib/utils';

interface ForecastChartProps {
  historical: HistoricalPoint[];
  forecast: ForecastPoint[];
  forecastFrom: string;
}

interface CombinedDataPoint {
  date: string;
  historical?: number;
  predicted?: number;
  lower_bound?: number;
  upper_bound?: number;
}

export function ForecastChart({ historical, forecast, forecastFrom }: ForecastChartProps) {
  // Combine historical and forecast data
  const combinedData: CombinedDataPoint[] = [
    ...historical.map((h) => ({
      date: h.date,
      historical: h.total,
    })),
    ...forecast.map((f) => ({
      date: f.date,
      predicted: f.predicted,
      lower_bound: f.lower_bound,
      upper_bound: f.upper_bound,
    })),
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;

    const data = payload[0]?.payload as CombinedDataPoint;
    const isHistorical = data.historical !== undefined;

    return (
      <div className="bg-slate-800/95 backdrop-blur-xl border border-slate-700 rounded-xl p-4 shadow-xl">
        <p className="text-slate-400 text-sm mb-2">
          {format(parseISO(label), 'MMMM dd, yyyy')}
        </p>
        {isHistorical ? (
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-white font-mono font-semibold">
              {formatCompactNumber(data.historical!)}
            </span>
            <span className="text-slate-400 text-sm">Historical</span>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full bg-violet-500" />
              <span className="text-white font-mono font-semibold">
                {formatCompactNumber(data.predicted!)}
              </span>
              <span className="text-slate-400 text-sm">Predicted</span>
            </div>
            <div className="text-slate-500 text-xs">
              Range: {formatCompactNumber(data.lower_bound!)} - {formatCompactNumber(data.upper_bound!)}
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
    >
      <div className="flex items-center gap-6 mb-6">
        <h3 className="text-lg font-semibold text-white">MBU Demand Forecast</h3>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-400">Historical</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-violet-500" />
            <span className="text-slate-400">Predicted</span>
          </div>
        </div>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={combinedData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="confidenceBand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="historicalGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} />

            <XAxis
              dataKey="date"
              tickFormatter={(d) => format(parseISO(d), 'MMM dd')}
              stroke="#64748b"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#64748b"
              fontSize={12}
              tickFormatter={(v) => formatCompactNumber(v)}
              tickLine={false}
              axisLine={false}
              width={50}
            />

            <Tooltip content={<CustomTooltip />} />

            {/* Forecast date reference line */}
            <ReferenceLine
              x={forecastFrom}
              stroke="#64748b"
              strokeDasharray="5 5"
              label={{
                value: 'Today',
                position: 'top',
                fill: '#94a3b8',
                fontSize: 12,
              }}
            />

            {/* Confidence band */}
            <Area
              type="monotone"
              dataKey="upper_bound"
              stroke="none"
              fill="url(#confidenceBand)"
            />
            <Area
              type="monotone"
              dataKey="lower_bound"
              stroke="none"
              fill="#0f172a"
            />

            {/* Historical area */}
            <Area
              type="monotone"
              dataKey="historical"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#historicalGradient)"
              dot={false}
            />

            {/* Prediction line */}
            <Line
              type="monotone"
              dataKey="predicted"
              stroke="#8b5cf6"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
