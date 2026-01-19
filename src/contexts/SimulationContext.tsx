'use client';

import { createContext, useContext, useState, ReactNode, useCallback, SetStateAction } from 'react';
import { formatDateForAPI } from '@/lib/utils';

interface SimulationContextType {
  simulationDate: Date;
  setSimulationDate: (value: SetStateAction<Date>) => void;
  minDate: Date;
  maxDate: Date;
  dateString: string;
  formatForAPI: (date: Date) => string;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

const MIN_DATE = new Date('2025-06-01');
const MAX_DATE = new Date('2025-12-31');
const DEFAULT_DATE = new Date('2025-09-01');

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [simulationDate, setSimulationDateState] = useState(DEFAULT_DATE);

  const setSimulationDate = useCallback((value: SetStateAction<Date>) => {
    setSimulationDateState((prev) => {
      const date = typeof value === 'function' ? value(prev) : value;
      // Clamp date to valid range
      if (date < MIN_DATE) return MIN_DATE;
      if (date > MAX_DATE) return MAX_DATE;
      return date;
    });
  }, []);

  const dateString = formatDateForAPI(simulationDate);

  return (
    <SimulationContext.Provider
      value={{
        simulationDate,
        setSimulationDate,
        minDate: MIN_DATE,
        maxDate: MAX_DATE,
        dateString,
        formatForAPI: formatDateForAPI,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within SimulationProvider');
  }
  return context;
}
