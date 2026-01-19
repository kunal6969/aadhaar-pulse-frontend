'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, XCircle, AlertCircle, Filter } from 'lucide-react';
import { TimeSlider } from '@/components/TimeSlider';
import { ChartSkeleton } from '@/components/Skeleton';
import { useAnomalies, useStates } from '@/hooks/useData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/Select';
import { Tabs } from '@/components/ui/Tabs';
import { cn, formatNumber, formatDateDisplay } from '@/lib/utils';

const severityOptions = [
  { value: 'all', label: 'All Severities' },
  { value: 'CRITICAL', label: 'Critical' },
  { value: 'HIGH', label: 'High' },
  { value: 'MEDIUM', label: 'Medium' },
];

const dataTypeOptions = [
  { value: 'all', label: 'All Types' },
  { value: 'enrollment', label: 'Enrollment' },
  { value: 'demographic', label: 'Demographic' },
  { value: 'biometric', label: 'Biometric' },
];

const severityConfig = {
  CRITICAL: {
    icon: XCircle,
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/30',
    text: 'text-rose-400',
    badge: 'bg-rose-500/20 text-rose-300',
    glow: 'shadow-rose-500/20',
  },
  HIGH: {
    icon: AlertTriangle,
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
    text: 'text-amber-400',
    badge: 'bg-amber-500/20 text-amber-300',
    glow: 'shadow-amber-500/20',
  },
  MEDIUM: {
    icon: AlertCircle,
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/30',
    text: 'text-yellow-400',
    badge: 'bg-yellow-500/20 text-yellow-300',
    glow: 'shadow-yellow-500/20',
  },
};

export default function AnomaliesPage() {
  const [severity, setSeverity] = useState('all');
  const [dataType, setDataType] = useState('all');
  const [selectedState, setSelectedState] = useState<string>('');

  const { data: states } = useStates();
  const { data: anomalies, isLoading } = useAnomalies({
    severity: severity !== 'all' ? severity : undefined,
    dataType: dataType !== 'all' ? dataType : undefined,
    state: selectedState || undefined,
  });

  // Count by severity
  const severityCounts = anomalies?.anomalies.reduce(
    (acc, a) => {
      acc[a.severity] = (acc[a.severity] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  ) || {};

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-rose-500/10 rounded-xl">
            <AlertTriangle className="w-6 h-6 text-rose-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Anomaly Detection</h1>
        </div>
        <p className="text-slate-400">Identify unusual patterns and outliers in Aadhaar activity</p>
      </motion.div>

      {/* Time Slider */}
      <div className="mb-8">
        <TimeSlider />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-4"
        >
          <p className="text-slate-400 text-sm mb-1">Total Anomalies</p>
          <p className="text-3xl font-bold text-white font-mono">
            {anomalies?.total_anomalies || 0}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4"
        >
          <p className="text-rose-400 text-sm mb-1">Critical</p>
          <p className="text-3xl font-bold text-rose-400 font-mono">
            {severityCounts.CRITICAL || 0}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-4"
        >
          <p className="text-amber-400 text-sm mb-1">High</p>
          <p className="text-3xl font-bold text-amber-400 font-mono">
            {severityCounts.HIGH || 0}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-4"
        >
          <p className="text-yellow-400 text-sm mb-1">Medium</p>
          <p className="text-3xl font-bold text-yellow-400 font-mono">
            {severityCounts.MEDIUM || 0}
          </p>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center gap-4 mb-8"
      >
        <div className="flex items-center gap-2 text-slate-400">
          <Filter className="w-4 h-4" />
          <span className="text-sm">Filters:</span>
        </div>

        <Tabs tabs={severityOptions} value={severity} onChange={setSeverity} />

        <Select value={dataType} onValueChange={setDataType}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Data Type" />
          </SelectTrigger>
          <SelectContent>
            {dataTypeOptions.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedState} onValueChange={setSelectedState}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All States" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All States</SelectItem>
            {states?.states.map((state) => (
              <SelectItem key={state} value={state}>
                {state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </motion.div>

      {/* Anomalies List */}
      {isLoading ? (
        <ChartSkeleton />
      ) : (
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {anomalies?.anomalies.map((anomaly, index) => {
              const config = severityConfig[anomaly.severity];
              const Icon = config.icon;

              return (
                <motion.div
                  key={anomaly.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.03 }}
                  whileHover={{ scale: 1.01 }}
                  className={cn(
                    'bg-slate-800/50 backdrop-blur-xl border rounded-2xl p-6 transition-all',
                    'hover:shadow-lg',
                    config.border,
                    config.glow
                  )}
                >
                  <div className="flex items-start gap-4">
                    <div className={cn('p-3 rounded-xl', config.bg)}>
                      <Icon className={cn('w-6 h-6', config.text)} />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={cn('px-3 py-1 rounded-full text-xs font-bold', config.badge)}>
                          {anomaly.severity}
                        </span>
                        <span className="text-slate-500 text-sm">
                          {formatDateDisplay(anomaly.date)}
                        </span>
                        <span className="px-2 py-0.5 bg-slate-700 text-slate-300 rounded text-xs">
                          {anomaly.data_type}
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-white mb-1">
                        {anomaly.district}, {anomaly.state}
                      </h3>

                      <p className="text-slate-400 mb-4">{anomaly.description}</p>

                      <div className="flex flex-wrap items-center gap-6 text-sm">
                        <div>
                          <span className="text-slate-500">Expected:</span>{' '}
                          <span className="text-slate-300 font-mono">
                            {formatNumber(anomaly.expected_count)}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500">Actual:</span>{' '}
                          <span className={cn('font-mono font-bold', config.text)}>
                            {formatNumber(anomaly.count)}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-500">Deviation:</span>{' '}
                          <span className={cn('font-mono font-bold', config.text)}>
                            {anomaly.deviation_ratio > 1 ? '+' : ''}
                            {((anomaly.deviation_ratio - 1) * 100).toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {anomalies?.anomalies.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-12 text-center"
            >
              <AlertCircle className="w-16 h-16 text-slate-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No Anomalies Found</h3>
              <p className="text-slate-400 max-w-md mx-auto">
                No unusual patterns detected for the selected filters and date range.
                Try adjusting the simulation date or filters.
              </p>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
