'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Fingerprint, AlertTriangle } from 'lucide-react';
import { TimeSlider } from '@/components/TimeSlider';
import { TrendChart } from '@/components/TrendChart';
import { ChartSkeleton, KPICardSkeleton } from '@/components/Skeleton';
import { KPICard } from '@/components/KPICard';
import { Tabs } from '@/components/ui/Tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/Select';
import { useBiometricTrends, useStates, useKPIs } from '@/hooks/useData';

const viewModes = [
  { value: 'daily', label: 'Daily' },
  { value: 'monthly', label: 'Monthly' },
];

export default function BiometricsPage() {
  const [viewMode, setViewMode] = useState('daily');
  const [selectedState, setSelectedState] = useState<string>('');

  const { data: states } = useStates();
  const { data: kpis, isLoading: kpisLoading } = useKPIs();
  const { data: trends, isLoading: trendsLoading } = useBiometricTrends({
    viewMode,
    state: selectedState || undefined,
  });

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-amber-500/10 rounded-xl">
            <Fingerprint className="w-6 h-6 text-amber-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Biometric Updates</h1>
        </div>
        <p className="text-slate-400">Track Mandatory Biometric Updates (MBU) and fingerprint/iris updates</p>
      </motion.div>

      {/* Time Slider */}
      <div className="mb-8">
        <TimeSlider />
      </div>

      {/* MBU Alert Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-2xl p-6 mb-8"
      >
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Mandatory Biometric Update (MBU)
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              As per UIDAI guidelines, children who enrolled before age 5 must update their biometrics 
              at ages 5 and 15. Adults should update biometrics every 10 years to maintain accuracy.
              This helps ensure the integrity of the Aadhaar authentication ecosystem.
            </p>
          </div>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {kpisLoading ? (
          <>
            <KPICardSkeleton />
            <KPICardSkeleton />
            <KPICardSkeleton />
          </>
        ) : kpis ? (
          <>
            <KPICard
              title="Biometric Updates (30d)"
              value={kpis.total_bio_updates_30d}
              growth={kpis.bio_growth_rate}
              icon={Fingerprint}
              color="amber"
              delay={0}
            />
            <KPICard
              title="Pending MBU"
              value={kpis.pending_mbu_count}
              subtitle="Awaiting updates"
              icon={AlertTriangle}
              color="rose"
              delay={0.1}
            />
            <KPICard
              title="MBU Completion"
              value={Math.round(kpis.mbu_completion_percentage)}
              subtitle="% of required updates done"
              icon={Fingerprint}
              color="emerald"
              delay={0.2}
            />
          </>
        ) : null}
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center gap-4 mb-8"
      >
        <Tabs tabs={viewModes} value={viewMode} onChange={setViewMode} />

        <Select value={selectedState} onValueChange={setSelectedState}>
          <SelectTrigger className="w-[200px]">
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

      {/* Main Chart */}
      <div className="mb-8">
        {trendsLoading ? (
          <ChartSkeleton />
        ) : trends ? (
          <TrendChart
            data={trends.data}
            title="Biometric Update Trends"
            color="amber"
          />
        ) : null}
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">MBU Timeline</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-3 bg-cyan-500/10 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center">
                <span className="text-cyan-400 font-bold">5</span>
              </div>
              <div>
                <p className="text-white font-medium">Age 5 Update</p>
                <p className="text-slate-400 text-sm">First mandatory update for children</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-violet-500/10 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center">
                <span className="text-violet-400 font-bold">15</span>
              </div>
              <div>
                <p className="text-white font-medium">Age 15 Update</p>
                <p className="text-slate-400 text-sm">Second mandatory update for teens</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 bg-emerald-500/10 rounded-xl">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center">
                <span className="text-emerald-400 font-bold">10y</span>
              </div>
              <div>
                <p className="text-white font-medium">Decennial Update</p>
                <p className="text-slate-400 text-sm">Adults update every 10 years</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">What Gets Updated?</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
              <span className="text-slate-300">Fingerprints (10 fingers)</span>
              <span className="text-amber-400">Primary</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
              <span className="text-slate-300">Iris (Both eyes)</span>
              <span className="text-cyan-400">Secondary</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl">
              <span className="text-slate-300">Photograph</span>
              <span className="text-emerald-400">Updated</span>
            </div>
          </div>
          <p className="text-slate-500 text-xs mt-4">
            Note: Biometric data is stored securely and cannot be shared with anyone.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
