'use client';

import { motion } from 'framer-motion';
import { Users, UserCheck, Fingerprint, Clock, AlertTriangle, RefreshCw } from 'lucide-react';
import { TimeSlider } from '@/components/TimeSlider';
import { KPICard } from '@/components/KPICard';
import { TrendChart } from '@/components/TrendChart';
import { TopStatesChart } from '@/components/TopStatesChart';
import { AnomalyFeed } from '@/components/AnomalyFeed';
import { KPICardSkeleton, ChartSkeleton } from '@/components/Skeleton';
import { useKPIs, useEnrollmentTrends, useAnomalies } from '@/hooks/useData';
import { useQueryClient } from '@tanstack/react-query';

export default function Dashboard() {
  const queryClient = useQueryClient();
  const { data: kpis, isLoading: kpisLoading, error: kpisError, isError: isKpisError } = useKPIs();
  const { data: trends, isLoading: trendsLoading, error: trendsError } = useEnrollmentTrends();
  const { data: anomalies, isLoading: anomaliesLoading } = useAnomalies();

  const hasError = isKpisError || trendsError;

  const handleRefresh = () => {
    queryClient.invalidateQueries();
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          Aadhaar Pulse <span className="text-gradient-cyan">Dashboard</span>
        </h1>
        <p className="text-slate-400">
          Real-time analytics for India&apos;s identity infrastructure
        </p>
      </motion.div>

      {/* Time Slider */}
      <div className="mb-8">
        <TimeSlider />
      </div>

      {/* Error State */}
      {hasError && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-6 mb-8"
        >
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-rose-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-rose-300 mb-2">Connection Error</h3>
              <p className="text-rose-400 mb-3">
                Unable to connect to the backend server. This could be due to:
              </p>
              <ul className="list-disc list-inside text-rose-400/80 text-sm space-y-1 mb-4">
                <li>Server cold start (Render free tier takes ~30 seconds to wake up)</li>
                <li>Database connection issues</li>
                <li>Network connectivity problems</li>
              </ul>
              <button
                onClick={handleRefresh}
                className="inline-flex items-center gap-2 px-4 py-2 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/50 rounded-lg text-rose-300 transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Retry Connection
              </button>
            </div>
          </div>
          {kpisError && (
            <p className="mt-4 text-xs text-rose-500/70 font-mono">
              Error: {kpisError instanceof Error ? kpisError.message : 'Unknown error'}
            </p>
          )}
        </motion.div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpisLoading ? (
          <>
            <KPICardSkeleton />
            <KPICardSkeleton />
            <KPICardSkeleton />
            <KPICardSkeleton />
          </>
        ) : kpis ? (
          <>
            <KPICard
              title="Enrollments (30d)"
              value={kpis.total_enrollments_30d}
              growth={kpis.enrollment_growth_rate}
              icon={Users}
              color="cyan"
              delay={0}
            />
            <KPICard
              title="Demographic Updates (30d)"
              value={kpis.total_demo_updates_30d}
              growth={kpis.demo_growth_rate}
              icon={UserCheck}
              color="emerald"
              delay={0.1}
            />
            <KPICard
              title="Biometric Updates (30d)"
              value={kpis.total_bio_updates_30d}
              growth={kpis.bio_growth_rate}
              icon={Fingerprint}
              color="amber"
              delay={0.2}
            />
            <KPICard
              title="Pending MBU"
              value={kpis.pending_mbu_count}
              subtitle={`${kpis.mbu_completion_percentage.toFixed(1)}% completion`}
              icon={Clock}
              color="rose"
              delay={0.3}
            />
          </>
        ) : null}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          {trendsLoading ? (
            <ChartSkeleton />
          ) : trends ? (
            <TrendChart
              data={trends.data}
              title="Enrollment Trends (Last 90 Days)"
              color="cyan"
            />
          ) : null}
        </div>

        <div>
          {kpisLoading ? (
            <ChartSkeleton />
          ) : kpis?.top_5_states ? (
            <TopStatesChart data={kpis.top_5_states} />
          ) : null}
        </div>
      </div>

      {/* Anomalies Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          {anomaliesLoading ? (
            <ChartSkeleton />
          ) : anomalies ? (
            <AnomalyFeed anomalies={anomalies.anomalies} limit={5} />
          ) : null}
        </div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-6">System Overview</h3>
          
          {kpis && (
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-700/30 rounded-xl">
                <span className="text-slate-400">Active States</span>
                <span className="text-2xl font-bold text-white font-mono">{kpis.active_states}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-700/30 rounded-xl">
                <span className="text-slate-400">Active Districts</span>
                <span className="text-2xl font-bold text-white font-mono">{kpis.active_districts}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-700/30 rounded-xl">
                <span className="text-slate-400">Today&apos;s Enrollments</span>
                <span className="text-2xl font-bold text-cyan-400 font-mono">
                  {kpis.total_enrollments_today.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-700/30 rounded-xl">
                <span className="text-slate-400">7-Day Total</span>
                <span className="text-2xl font-bold text-emerald-400 font-mono">
                  {kpis.total_enrollments_7d.toLocaleString()}
                </span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
