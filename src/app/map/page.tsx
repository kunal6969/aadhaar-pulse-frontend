'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Map as MapIcon, Layers } from 'lucide-react';
import { TimeSlider } from '@/components/TimeSlider';
import { IndiaMap } from '@/components/IndiaMap';
import { MapSkeleton } from '@/components/Skeleton';
import { Tabs } from '@/components/ui/Tabs';
import { useHeatmap } from '@/hooks/useData';
import { formatNumber } from '@/lib/utils';

const dataTypes = [
  { value: 'enrollment', label: 'Enrollments' },
  { value: 'demographic', label: 'Demographics' },
  { value: 'biometric', label: 'Biometrics' },
];

export default function MapPage() {
  const [dataType, setDataType] = useState<'enrollment' | 'demographic' | 'biometric'>('enrollment');

  const { data: heatmapData, isLoading } = useHeatmap(dataType);

  // Calculate stats
  const stats = heatmapData?.locations ? {
    total: heatmapData.locations.reduce((sum, loc) => sum + loc.value, 0),
    maxLocation: heatmapData.locations.reduce((max, loc) => 
      loc.value > max.value ? loc : max, heatmapData.locations[0]),
    avgIntensity: heatmapData.locations.reduce((sum, loc) => sum + loc.intensity, 0) / heatmapData.locations.length,
  } : null;

  return (
    <div className="min-h-screen p-6 lg:p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-violet-500/10 rounded-xl">
            <MapIcon className="w-6 h-6 text-violet-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">Geographic Heatmap</h1>
        </div>
        <p className="text-slate-400">Visualize Aadhaar activity intensity across India</p>
      </motion.div>

      {/* Time Slider */}
      <div className="mb-8">
        <TimeSlider />
      </div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center justify-between gap-4 mb-8"
      >
        <Tabs 
          tabs={dataTypes} 
          value={dataType} 
          onChange={(v) => setDataType(v as 'enrollment' | 'demographic' | 'biometric')} 
        />

        {/* Legend */}
        <div className="flex items-center gap-4 text-sm">
          <span className="text-slate-400">Intensity:</span>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500" />
            <span className="text-slate-500">Low</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-cyan-500" />
            <span className="text-slate-500">Medium</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-emerald-500" />
            <span className="text-slate-500">High</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-amber-500" />
            <span className="text-slate-500">Very High</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-rose-500" />
            <span className="text-slate-500">Critical</span>
          </div>
        </div>
      </motion.div>

      {/* Map and Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Map */}
        <div className="lg:col-span-3">
          {isLoading ? (
            <MapSkeleton />
          ) : heatmapData ? (
            <IndiaMap data={heatmapData.locations} dataType={dataType} />
          ) : null}
        </div>

        {/* Stats Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Layers className="w-5 h-5 text-slate-400" />
              <h3 className="text-lg font-semibold text-white">Map Statistics</h3>
            </div>

            {stats && (
              <div className="space-y-4">
                <div className="p-4 bg-slate-700/30 rounded-xl">
                  <p className="text-slate-400 text-sm mb-1">Total {dataType}s</p>
                  <p className="text-2xl font-bold text-white font-mono">
                    {formatNumber(stats.total)}
                  </p>
                </div>

                <div className="p-4 bg-slate-700/30 rounded-xl">
                  <p className="text-slate-400 text-sm mb-1">Districts Shown</p>
                  <p className="text-2xl font-bold text-cyan-400 font-mono">
                    {heatmapData?.total_locations}
                  </p>
                </div>

                <div className="p-4 bg-slate-700/30 rounded-xl">
                  <p className="text-slate-400 text-sm mb-1">Highest Activity</p>
                  <p className="text-lg font-bold text-white">
                    {stats.maxLocation?.name}
                  </p>
                  <p className="text-amber-400 font-mono text-sm">
                    {formatNumber(stats.maxLocation?.value || 0)}
                  </p>
                </div>

                <div className="p-4 bg-slate-700/30 rounded-xl">
                  <p className="text-slate-400 text-sm mb-1">Avg Intensity</p>
                  <p className="text-2xl font-bold text-emerald-400 font-mono">
                    {stats.avgIntensity.toFixed(1)}%
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6">
            <h4 className="text-white font-medium mb-3">How to Use</h4>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>• Click and drag to pan the map</li>
              <li>• Scroll to zoom in/out</li>
              <li>• Hover over markers for details</li>
              <li>• Use slider to change date</li>
              <li>• Toggle between data types above</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
