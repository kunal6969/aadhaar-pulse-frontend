'use client';

import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { TrendDataPoint } from '@/lib/api';
import { formatCompactNumber } from '@/lib/utils';

interface TrendChartProps {
  data: TrendDataPoint[];
  title: string;
  color?: 'cyan' | 'emerald' | 'amber' | 'violet';
  showAgeBreakdown?: boolean;
}

const gradientColors = {
  cyan: { start: '#06b6d4', end: '#0891b2' },
  emerald: { start: '#10b981', end: '#059669' },
  amber: { start: '#f59e0b', end: '#d97706' },
  violet: { start: '#8b5cf6', end: '#7c3aed' },
};

export function TrendChart({
  data,
  title,
  color = 'cyan',
  showAgeBreakdown = false,
}: TrendChartProps) {
  const colors = gradientColors[color];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;

    return (
      <div className="bg-slate-800/95 backdrop-blur-xl border border-slate-700 rounded-xl p-4 shadow-xl">
        <p className="text-slate-400 text-sm mb-2">
          {format(parseISO(label), 'MMMM dd, yyyy')}
        </p>
        {payload.map((item: any, idx: number) => (
          <div key={idx} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-white font-mono font-semibold">
              {formatCompactNumber(item.value)}
            </span>
            <span className="text-slate-400 text-sm">{item.name}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-6">{title}</h3>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={colors.start} stopOpacity={0.3} />
                <stop offset="95%" stopColor={colors.start} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradient-age-0-5" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradient-age-5-17" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradient-age-18" x1="0" y1="0" x2="0" y2="1">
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

            {showAgeBreakdown ? (
              <>
                <Area
                  type="monotone"
                  dataKey="age_18_plus"
                  name="18+ Years"
                  stackId="1"
                  stroke="#10b981"
                  fill="url(#gradient-age-18)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="age_5_17"
                  name="5-17 Years"
                  stackId="1"
                  stroke="#8b5cf6"
                  fill="url(#gradient-age-5-17)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="age_0_5"
                  name="0-5 Years"
                  stackId="1"
                  stroke="#f59e0b"
                  fill="url(#gradient-age-0-5)"
                  strokeWidth={2}
                />
              </>
            ) : (
              <Area
                type="monotone"
                dataKey="total"
                name="Total"
                stroke={colors.start}
                fill={`url(#gradient-${color})`}
                strokeWidth={2}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
