'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, AlertCircle, XCircle } from 'lucide-react';
import { Anomaly } from '@/lib/api';
import { cn, formatNumber, formatDateDisplay } from '@/lib/utils';

interface AnomalyFeedProps {
  anomalies: Anomaly[];
  limit?: number;
}

const severityConfig = {
  CRITICAL: {
    icon: XCircle,
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/30',
    text: 'text-rose-400',
    badge: 'bg-rose-500/20 text-rose-300',
  },
  HIGH: {
    icon: AlertTriangle,
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    badge: 'bg-amber-500/20 text-amber-300',
  },
  MEDIUM: {
    icon: AlertCircle,
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    text: 'text-yellow-400',
    badge: 'bg-yellow-500/20 text-yellow-300',
  },
};

export function AnomalyFeed({ anomalies, limit = 5 }: AnomalyFeedProps) {
  const displayAnomalies = anomalies.slice(0, limit);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Recent Anomalies</h3>
        <span className="text-slate-400 text-sm">{anomalies.length} detected</span>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {displayAnomalies.map((anomaly, index) => {
            const config = severityConfig[anomaly.severity];
            const Icon = config.icon;

            return (
              <motion.div
                key={anomaly.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: index * 0.05 }}
                className={cn(
                  'p-4 rounded-xl border-l-4 transition-all hover:bg-slate-700/30',
                  config.bg,
                  config.border
                )}
              >
                <div className="flex items-start gap-3">
                  <Icon className={cn('w-5 h-5 mt-0.5', config.text)} />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', config.badge)}>
                        {anomaly.severity}
                      </span>
                      <span className="text-slate-500 text-xs">
                        {formatDateDisplay(anomaly.date)}
                      </span>
                    </div>
                    
                    <p className="text-white font-medium truncate">
                      {anomaly.district}, {anomaly.state}
                    </p>
                    
                    <p className="text-slate-400 text-sm mt-1">
                      {anomaly.description}
                    </p>
                    
                    <div className="flex items-center gap-4 mt-2 text-xs">
                      <span className="text-slate-500">
                        Expected: <span className="text-slate-300 font-mono">{formatNumber(anomaly.expected_count)}</span>
                      </span>
                      <span className="text-slate-500">
                        Actual: <span className={cn('font-mono', config.text)}>{formatNumber(anomaly.count)}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {anomalies.length === 0 && (
          <div className="text-center py-8 text-slate-500">
            No anomalies detected for this date
          </div>
        )}
      </div>
    </motion.div>
  );
}
