'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, AlertCircle, Search } from 'lucide-react';
import { TimeSlider } from '@/components/TimeSlider';
import { ForecastChart } from '@/components/ForecastChart';
import { ChartSkeleton } from '@/components/Skeleton';
import { useForecast, useStates, useDistricts } from '@/hooks/useData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/Select';
import { cn } from '@/lib/utils';

export default function ForecastPage() {
  const [selectedState, setSelectedState] = useState<string>('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('');
  const [horizonDays, setHorizonDays] = useState(90);

  const { data: states } = useStates();
  const { data: districts } = useDistricts(selectedState);
  const { data: forecast, isLoading: forecastLoading, error: forecastError } = useForecast(
    selectedDistrict,
    horizonDays
  );

  const handleStateChange = (state: string) => {
    setSelectedState(state);
    setSelectedDistrict('');
  };

  const riskColors = {
    LOW: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    MEDIUM: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    HIGH: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
  };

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
            <TrendingUp className="w-6 h-6 text-violet-400" />
          </div>
          <h1 className="text-3xl font-bold text-white">MBU Demand Forecasting</h1>
        </div>
        <p className="text-slate-400">Predict future Mandatory Biometric Update demand by district</p>
      </motion.div>

      {/* Time Slider */}
      <div className="mb-8">
        <TimeSlider />
      </div>

      {/* Controls */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 mb-8"
      >
        <h3 className="text-lg font-semibold text-white mb-4">Select District to Forecast</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-slate-400 text-sm mb-2 block">State</label>
            <Select value={selectedState} onValueChange={handleStateChange}>
              <SelectTrigger>
                <SelectValue placeholder="Select State" />
              </SelectTrigger>
              <SelectContent>
                {states?.states.map((state) => (
                  <SelectItem key={state} value={state}>
                    {state}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-slate-400 text-sm mb-2 block">District</label>
            <Select 
              value={selectedDistrict} 
              onValueChange={setSelectedDistrict}
              disabled={!selectedState}
            >
              <SelectTrigger>
                <SelectValue placeholder={selectedState ? "Select District" : "Select state first"} />
              </SelectTrigger>
              <SelectContent>
                {districts?.districts.map((district) => (
                  <SelectItem key={district} value={district}>
                    {district}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-slate-400 text-sm mb-2 block">Forecast Horizon</label>
            <Select value={String(horizonDays)} onValueChange={(v) => setHorizonDays(Number(v))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 Days</SelectItem>
                <SelectItem value="60">60 Days</SelectItem>
                <SelectItem value="90">90 Days</SelectItem>
                <SelectItem value="120">120 Days</SelectItem>
                <SelectItem value="180">180 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-end">
            {selectedDistrict && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-4 py-2 bg-violet-500/20 border border-violet-500/30 rounded-xl"
              >
                <span className="text-violet-300 text-sm">
                  Forecasting: <strong>{selectedDistrict}</strong>
                </span>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* No District Selected */}
      {!selectedDistrict && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-12 text-center"
        >
          <Search className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Select a District</h3>
          <p className="text-slate-400 max-w-md mx-auto">
            Choose a state and district above to generate MBU demand predictions 
            using historical data patterns.
          </p>
        </motion.div>
      )}

      {/* Error State */}
      {forecastError && selectedDistrict && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 mb-8"
        >
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-rose-400" />
            <p className="text-rose-400">
              Unable to generate forecast. Insufficient historical data for this district.
            </p>
          </div>
        </motion.div>
      )}

      {/* Forecast Results */}
      {selectedDistrict && !forecastError && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chart */}
          <div className="lg:col-span-3">
            {forecastLoading ? (
              <ChartSkeleton />
            ) : forecast ? (
              <ForecastChart
                historical={forecast.historical}
                forecast={forecast.forecast}
                forecastFrom={forecast.forecast_from}
              />
            ) : null}
          </div>

          {/* Risk Assessment */}
          <div className="space-y-4">
            {forecast?.risk_assessment && (
              <>
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    'rounded-2xl border p-6',
                    riskColors[forecast.risk_assessment.risk_level as keyof typeof riskColors] || riskColors.MEDIUM
                  )}
                >
                  <h4 className="text-white font-semibold mb-2">Risk Level</h4>
                  <p className="text-3xl font-bold">{forecast.risk_assessment.risk_level}</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
                >
                  <h4 className="text-white font-semibold mb-4">Key Metrics</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-slate-400 text-sm">MBU Percentage</span>
                      <span className="text-white font-mono">
                        {forecast.risk_assessment.mbu_percentage.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 text-sm">Daily Update Rate</span>
                      <span className="text-cyan-400 font-mono">
                        {forecast.risk_assessment.daily_update_rate.toFixed(0)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 text-sm">Forecast Days</span>
                      <span className="text-white font-mono">{horizonDays}</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6"
                >
                  <h4 className="text-white font-semibold mb-3">Interpretation</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {forecast.risk_assessment.risk_level === 'HIGH' 
                      ? 'High MBU demand expected. Consider increasing enrollment center capacity.'
                      : forecast.risk_assessment.risk_level === 'MEDIUM'
                      ? 'Moderate demand expected. Current capacity should be sufficient.'
                      : 'Low demand expected. Normal operations can continue.'}
                  </p>
                </motion.div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
