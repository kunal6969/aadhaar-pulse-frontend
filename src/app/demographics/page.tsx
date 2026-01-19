'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { UserCheck } from 'lucide-react';
import { TimeSlider } from '@/components/TimeSlider';
import { TrendChart } from '@/components/TrendChart';
import { ChartSkeleton } from '@/components/Skeleton';
import { Tabs } from '@/components/ui/Tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/Select';
import { useDemographicTrends, useStates } from '@/hooks/useData';

const viewModes = [
  { value: 'daily', label: 'Daily' },
  { value: 'monthly', label: 'Monthly' },
];

export default function DemographicsPage() {
  const [viewMode, setViewMode] = useState('daily');
  const [selectedState, setSelectedState] = useState<string>('');

  const { data: states } = useStates();
  const { data: trends, isLoading: trendsLoading } = useDemographicTrends({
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
          <div className="p-2 bg-emerald-500/10 rounded-xl">
            <UserCheck className="w-6 h-6 text-emerald-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Demographics</h1>
        </div>
        <p className="text-slate-400">Monitor demographic update requests and patterns</p>
      </motion.div>

      {/* Time Slider */}
      <div className="mb-8">
        <TimeSlider />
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
            title="Demographic Update Trends"
            color="emerald"
          />
        ) : null}
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">What are Demographic Updates?</h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            Demographic updates include changes to name, address, date of birth, gender, 
            mobile number, and email linked to an Aadhaar. These updates help residents 
            keep their identity information current.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Update Types</h3>
          <ul className="text-slate-400 text-sm space-y-2">
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan-400" />
              Name Correction
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              Address Change
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-amber-400" />
              Mobile/Email Update
            </li>
            <li className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-violet-400" />
              DOB/Gender Correction
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4">Key Insights</h3>
          <div className="space-y-3">
            {trends?.data && (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Total Records</span>
                  <span className="text-white font-mono">{trends.total_records}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400 text-sm">Date Range</span>
                  <span className="text-white font-mono text-xs">
                    {trends.actual_date_range.start} to {trends.actual_date_range.end}
                  </span>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
