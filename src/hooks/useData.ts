'use client';

import { useQuery } from '@tanstack/react-query';
import { api, KPIResponse, TrendsResponse, HeatmapResponse, AnomalyResponse, ForecastResponse, DistrictResponse, StatesResponse, DistrictsResponse } from '@/lib/api';
import { useSimulation } from '@/contexts/SimulationContext';

export function useKPIs() {
  const { dateString } = useSimulation();

  return useQuery<KPIResponse>({
    queryKey: ['kpis', dateString],
    queryFn: () => api.get('/api/analytics/kpis', { simulation_date: dateString }),
  });
}

export function useEnrollmentTrends(options?: {
  state?: string;
  district?: string;
  viewMode?: string;
  ageGroup?: string;
}) {
  const { dateString } = useSimulation();

  return useQuery<TrendsResponse>({
    queryKey: ['enrollment-trends', dateString, options],
    queryFn: () =>
      api.get('/api/enrollment/trends', {
        simulation_date: dateString,
        view_mode: options?.viewMode || 'daily',
        state: options?.state,
        district: options?.district,
        age_group: options?.ageGroup,
      }),
  });
}

export function useDemographicTrends(options?: {
  state?: string;
  viewMode?: string;
}) {
  const { dateString } = useSimulation();

  return useQuery<TrendsResponse>({
    queryKey: ['demographic-trends', dateString, options],
    queryFn: () =>
      api.get('/api/demographic/trends', {
        simulation_date: dateString,
        view_mode: options?.viewMode || 'daily',
        state: options?.state,
      }),
  });
}

export function useBiometricTrends(options?: {
  state?: string;
  viewMode?: string;
}) {
  const { dateString } = useSimulation();

  return useQuery<TrendsResponse>({
    queryKey: ['biometric-trends', dateString, options],
    queryFn: () =>
      api.get('/api/biometric/trends', {
        simulation_date: dateString,
        view_mode: options?.viewMode || 'daily',
        state: options?.state,
      }),
  });
}

export function useHeatmap(dataType: 'enrollment' | 'demographic' | 'biometric') {
  const { dateString } = useSimulation();

  return useQuery<HeatmapResponse>({
    queryKey: ['heatmap', dataType, dateString],
    queryFn: () =>
      api.get(`/api/geospatial/heatmap/${dataType}`, {
        simulation_date: dateString,
        level: 'district',
      }),
  });
}

export function useAnomalies(options?: {
  dataType?: string;
  severity?: string;
  state?: string;
}) {
  const { dateString } = useSimulation();

  return useQuery<AnomalyResponse>({
    queryKey: ['anomalies', dateString, options],
    queryFn: () =>
      api.get('/api/anomaly/detect', {
        simulation_date: dateString,
        data_type: options?.dataType,
        severity: options?.severity,
        state: options?.state,
      }),
  });
}

export function useForecast(district: string, horizonDays: number = 90) {
  const { dateString } = useSimulation();

  return useQuery<ForecastResponse>({
    queryKey: ['forecast', district, dateString, horizonDays],
    queryFn: () =>
      api.post('/api/forecast/mbu', {
        district,
        forecast_from: dateString,
        horizon_days: horizonDays,
      }),
    enabled: !!district,
  });
}

export function useEnrollmentByDistrict(state?: string) {
  const { dateString } = useSimulation();

  return useQuery<DistrictResponse>({
    queryKey: ['enrollment-districts', dateString, state],
    queryFn: () =>
      api.get('/api/enrollment/by-district', {
        simulation_date: dateString,
        state,
        limit: 50,
      }),
  });
}

export function useStates() {
  return useQuery<StatesResponse>({
    queryKey: ['states'],
    queryFn: () => api.get('/api/enrollment/states'),
    staleTime: Infinity, // States don't change
  });
}

export function useDistricts(state: string) {
  return useQuery<DistrictsResponse>({
    queryKey: ['districts', state],
    queryFn: () => api.get('/api/enrollment/districts', { state }),
    enabled: !!state,
    staleTime: Infinity,
  });
}
