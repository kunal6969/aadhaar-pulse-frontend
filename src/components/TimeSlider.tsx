'use client';

import { useSimulation } from '@/contexts/SimulationContext';
import { format, differenceInDays, addDays } from 'date-fns';
import { motion } from 'framer-motion';
import { Calendar, Play, Pause } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';

export function TimeSlider() {
  const { simulationDate, setSimulationDate, minDate, maxDate } = useSimulation();
  const [isPlaying, setIsPlaying] = useState(false);

  const totalDays = differenceInDays(maxDate, minDate);
  const currentDay = differenceInDays(simulationDate, minDate);
  const percentage = (currentDay / totalDays) * 100;

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const days = parseInt(e.target.value);
      const newDate = addDays(minDate, days);
      setSimulationDate(newDate);
    },
    [minDate, setSimulationDate]
  );

  // Auto-play functionality
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setSimulationDate((prev: Date) => {
        const next = addDays(prev, 1);
        if (next > maxDate) {
          setIsPlaying(false);
          return maxDate;
        }
        return next;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [isPlaying, maxDate, setSimulationDate]);

  const months = ['MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-slate-900/95 via-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-6 shadow-2xl"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-cyan-400" />
          <span className="text-slate-400 text-sm font-medium">Time Machine</span>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 rounded-lg bg-slate-700/50 hover:bg-cyan-500/20 border border-slate-600 hover:border-cyan-500/50 transition-all"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 text-cyan-400" />
          ) : (
            <Play className="w-4 h-4 text-cyan-400" />
          )}
        </motion.button>

        <div className="flex-1" />

        <motion.div
          key={simulationDate.toISOString()}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-xl"
        >
          <span className="text-cyan-300 font-mono text-lg font-bold">
            {format(simulationDate, 'MMMM dd, yyyy')}
          </span>
        </motion.div>
      </div>

      {/* Slider Track */}
      <div className="relative mt-2">
        {/* Background Track */}
        <div className="absolute inset-0 h-3 bg-slate-700/50 rounded-full" />

        {/* Filled Track */}
        <motion.div
          className="absolute h-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
          style={{ width: `${percentage}%` }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3 }}
        />

        {/* Glow effect */}
        <motion.div
          className="absolute h-3 bg-gradient-to-r from-cyan-400/50 to-blue-400/50 rounded-full blur-md"
          style={{ width: `${percentage}%` }}
        />

        {/* Input */}
        <input
          type="range"
          min={0}
          max={totalDays}
          value={currentDay}
          onChange={handleChange}
          className="relative w-full h-3 appearance-none bg-transparent cursor-pointer z-10
            [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:w-6
            [&::-webkit-slider-thumb]:h-6
            [&::-webkit-slider-thumb]:rounded-full
            [&::-webkit-slider-thumb]:bg-gradient-to-br
            [&::-webkit-slider-thumb]:from-cyan-400
            [&::-webkit-slider-thumb]:to-blue-500
            [&::-webkit-slider-thumb]:border-2
            [&::-webkit-slider-thumb]:border-white
            [&::-webkit-slider-thumb]:shadow-[0_0_20px_rgba(0,240,255,0.5)]
            [&::-webkit-slider-thumb]:cursor-grab
            [&::-webkit-slider-thumb]:active:cursor-grabbing
            [&::-webkit-slider-thumb]:transition-shadow
            [&::-webkit-slider-thumb]:hover:shadow-[0_0_30px_rgba(0,240,255,0.8)]"
        />
      </div>

      {/* Month Labels */}
      <div className="flex justify-between mt-4 px-1">
        {months.map((month, i) => {
          const monthStart = new Date(2025, i + 2, 1); // March = 2
          const isActive = simulationDate >= monthStart;
          const isCurrent = simulationDate.getMonth() === i + 2;

          return (
            <span
              key={month}
              className={`text-xs font-medium transition-colors ${
                isCurrent
                  ? 'text-cyan-400'
                  : isActive
                  ? 'text-slate-300'
                  : 'text-slate-600'
              }`}
            >
              {month}
            </span>
          );
        })}
      </div>
    </motion.div>
  );
}
