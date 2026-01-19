'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import { TimeSlider } from '@/components/TimeSlider';
import { TrendChart } from '@/components/TrendChart';
import { ChartSkeleton, TableSkeleton } from '@/components/Skeleton';
import { Tabs } from '@/components/ui/Tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/Select';
import { useEnrollmentTrends, useEnrollmentByDistrict, useStates } from '@/hooks/useData';
import { formatNumber } from '@/lib/utils';

const viewModes = [
  { value: 'daily', label: 'Daily' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
];

const ageGroups = [
  { value: 'all', label: 'All Ages' },
  { value: '0-5', label: '0-5 Years' },
  { value: '5-17', label: '5-17 Years' },
  { value: '18+', label: '18+ Years' },
];

export default function EnrollmentsPage() {
  const [viewMode, setViewMode] = useState('daily');
  const [selectedState, setSelectedState] = useState<string>('');
  const [ageGroup, setAgeGroup] = useState('all');

  const { data: states } = useStates();
  const { data: trends, isLoading: trendsLoading } = useEnrollmentTrends({
    viewMode,
    state: selectedState || undefined,
    ageGroup: ageGroup !== 'all' ? ageGroup : undefined,
  });
  const { data: districts, isLoading: districtsLoading } = useEnrollmentByDistrict(
    selectedState || undefined
  );

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-cyan-500/10 rounded-xl">
            <Users className="w-6 h-6 text-cyan-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Enrollments</h1>
        </div>
        <p className="text-slate-400">Track Aadhaar enrollment trends by geography and demographics</p>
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

        <Select value={ageGroup} onValueChange={setAgeGroup}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Age Group" />
          </SelectTrigger>
          <SelectContent>
            {ageGroups.map((ag) => (
              <SelectItem key={ag.value} value={ag.value}>
                {ag.label}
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
            title={`Enrollment Trends - ${viewMode.charAt(0).toUpperCase() + viewMode.slice(1)} View`}
            color="cyan"
            showAgeBreakdown={ageGroup === 'all'}
          />
        ) : null}
      </div>

      {/* District Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">
          Top Districts by Enrollment
          {selectedState && <span className="text-slate-400 font-normal"> in {selectedState}</span>}
        </h3>

        {districtsLoading ? (
          <TableSkeleton rows={10} />
        ) : districts?.data ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-slate-400 text-sm border-b border-slate-700">
                  <th className="pb-3 font-medium">District</th>
                  <th className="pb-3 font-medium">State</th>
                  <th className="pb-3 font-medium text-right">Total</th>
                  <th className="pb-3 font-medium text-right">0-5 Years</th>
                  <th className="pb-3 font-medium text-right">5-17 Years</th>
                  <th className="pb-3 font-medium text-right">18+ Years</th>
                  <th className="pb-3 font-medium text-right">Daily Avg</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {districts.data.slice(0, 20).map((district, idx) => (
                  <motion.tr
                    key={`${district.district}-${district.state}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                  >
                    <td className="py-3 text-white font-medium">{district.district}</td>
                    <td className="py-3 text-slate-400">{district.state}</td>
                    <td className="py-3 text-right font-mono text-cyan-400">
                      {formatNumber(district.total)}
                    </td>
                    <td className="py-3 text-right font-mono text-amber-400">
                      {formatNumber(district.age_0_5)}
                    </td>
                    <td className="py-3 text-right font-mono text-violet-400">
                      {formatNumber(district.age_5_17)}
                    </td>
                    <td className="py-3 text-right font-mono text-emerald-400">
                      {formatNumber(district.age_18_plus)}
                    </td>
                    <td className="py-3 text-right font-mono text-slate-300">
                      {district.daily_average.toFixed(0)}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            No data available
          </div>
        )}
      </motion.div>
    </div>
  );
}
