'use client';

import { motion } from 'framer-motion';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import CountUp from 'react-countup';
import { cn, formatPercentage } from '@/lib/utils';

interface KPICardProps {
  title: string;
  value: number;
  subtitle?: string;
  growth?: number;
  icon: LucideIcon;
  color?: 'cyan' | 'emerald' | 'amber' | 'rose' | 'violet';
  delay?: number;
}

const colorClasses = {
  cyan: {
    bg: 'from-cyan-500/10 to-cyan-500/5',
    border: 'border-cyan-500/20 hover:border-cyan-500/40',
    icon: 'text-cyan-400 bg-cyan-500/10',
    glow: 'shadow-cyan-500/20',
    accent: 'bg-cyan-500',
  },
  emerald: {
    bg: 'from-emerald-500/10 to-emerald-500/5',
    border: 'border-emerald-500/20 hover:border-emerald-500/40',
    icon: 'text-emerald-400 bg-emerald-500/10',
    glow: 'shadow-emerald-500/20',
    accent: 'bg-emerald-500',
  },
  amber: {
    bg: 'from-amber-500/10 to-amber-500/5',
    border: 'border-amber-500/20 hover:border-amber-500/40',
    icon: 'text-amber-400 bg-amber-500/10',
    glow: 'shadow-amber-500/20',
    accent: 'bg-amber-500',
  },
  rose: {
    bg: 'from-rose-500/10 to-rose-500/5',
    border: 'border-rose-500/20 hover:border-rose-500/40',
    icon: 'text-rose-400 bg-rose-500/10',
    glow: 'shadow-rose-500/20',
    accent: 'bg-rose-500',
  },
  violet: {
    bg: 'from-violet-500/10 to-violet-500/5',
    border: 'border-violet-500/20 hover:border-violet-500/40',
    icon: 'text-violet-400 bg-violet-500/10',
    glow: 'shadow-violet-500/20',
    accent: 'bg-violet-500',
  },
};

export function KPICard({
  title,
  value,
  subtitle,
  growth,
  icon: Icon,
  color = 'cyan',
  delay = 0,
}: KPICardProps) {
  const colors = colorClasses[color];
  const isPositiveGrowth = growth !== undefined && growth >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)' }}
      className={cn(
        'relative overflow-hidden rounded-2xl border p-6',
        'bg-gradient-to-br backdrop-blur-xl',
        'transition-all duration-300 cursor-default',
        colors.bg,
        colors.border
      )}
    >
      {/* Accent line */}
      <div className={cn('absolute top-0 left-0 right-0 h-1', colors.accent)} />

      {/* Icon */}
      <div className="flex items-start justify-between mb-4">
        <div className={cn('p-3 rounded-xl', colors.icon)}>
          <Icon className="w-6 h-6" />
        </div>

        {growth !== undefined && (
          <div
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-lg text-sm font-medium',
              isPositiveGrowth
                ? 'bg-emerald-500/10 text-emerald-400'
                : 'bg-rose-500/10 text-rose-400'
            )}
          >
            {isPositiveGrowth ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            {formatPercentage(growth)}
          </div>
        )}
      </div>

      {/* Value */}
      <div className="mb-2">
        <span className="text-4xl font-bold text-white font-mono tracking-tight">
          <CountUp
            end={value}
            duration={1.5}
            separator=","
            preserveValue
          />
        </span>
      </div>

      {/* Title */}
      <h3 className="text-slate-400 font-medium">{title}</h3>

      {/* Subtitle */}
      {subtitle && (
        <p className="text-slate-500 text-sm mt-1">{subtitle}</p>
      )}

      {/* Decorative glow */}
      <div
        className={cn(
          'absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-3xl opacity-20',
          colors.accent
        )}
      />
    </motion.div>
  );
}
