'use client';

import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { TopState } from '@/lib/api';
import { formatCompactNumber } from '@/lib/utils';

interface TopStatesChartProps {
  data: TopState[];
}

const colors = ['#06b6d4', '#10b981', '#f59e0b', '#8b5cf6', '#f43f5e'];

export function TopStatesChart({ data }: TopStatesChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;

    const item = payload[0].payload as TopState;

    return (
      <div className="bg-slate-800/95 backdrop-blur-xl border border-slate-700 rounded-xl p-4 shadow-xl">
        <p className="text-white font-semibold mb-2">{item.state}</p>
        <div className="space-y-1 text-sm">
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Enrollments:</span>
            <span className="text-cyan-400 font-mono">
              {formatCompactNumber(item.enrollment_count)}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Demographics:</span>
            <span className="text-emerald-400 font-mono">
              {formatCompactNumber(item.demographic_count)}
            </span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Biometrics:</span>
            <span className="text-amber-400 font-mono">
              {formatCompactNumber(item.biometric_count)}
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
    >
      <h3 className="text-lg font-semibold text-white mb-6">Top 5 States by Activity</h3>

      <div className="h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 0, right: 10, left: 0, bottom: 0 }}
          >
            <XAxis
              type="number"
              stroke="#64748b"
              fontSize={12}
              tickFormatter={(v) => formatCompactNumber(v)}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="state"
              stroke="#64748b"
              fontSize={12}
              width={100}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
            <Bar dataKey="total_activity" radius={[0, 8, 8, 0]}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
