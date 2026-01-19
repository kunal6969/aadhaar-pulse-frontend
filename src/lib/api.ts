/**
 * API Client for Aadhaar Pulse Backend
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://aadhaar-pulse-backend.onrender.com';

interface FetchOptions {
  retries?: number;
  retryDelay?: number;
}

async function fetchWithRetry<T>(
  url: string,
  options: FetchOptions = {}
): Promise<T> {
  const { retries = 3, retryDelay = 2000 } = options;

  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      
      if (response.ok) {
        return response.json();
      }
      
      // Render cold start - retry on 503
      if (response.status === 503 && i < retries - 1) {
        await new Promise(r => setTimeout(r, retryDelay));
        continue;
      }
      
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    } catch (error) {
      if (i === retries - 1) throw error;
      await new Promise(r => setTimeout(r, retryDelay));
    }
  }
  
  throw new Error('Failed after retries');
}

export const api = {
  baseURL: API_BASE_URL,

  async get<T>(endpoint: string, params?: Record<string, unknown>): Promise<T> {
    const url = new URL(`${API_BASE_URL}${endpoint}`);
    
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }
    
    return fetchWithRetry<T>(url.toString());
  },

  async post<T>(endpoint: string, body: unknown): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }
    
    return response.json();
  }
};

// API Response Types
export interface TopState {
  state: string;
  enrollment_count: number;
  demographic_count: number;
  biometric_count: number;
  total_activity: number;
}

export interface KPIResponse {
  simulation_date: string;
  total_enrollments_30d: number;
  total_enrollments_7d: number;
  total_enrollments_today: number;
  enrollment_growth_rate: number;
  total_demo_updates_30d: number;
  total_demo_updates_7d: number;
  total_demo_updates_today: number;
  demo_growth_rate: number;
  total_bio_updates_30d: number;
  total_bio_updates_7d: number;
  total_bio_updates_today: number;
  bio_growth_rate: number;
  active_districts: number;
  active_states: number;
  pending_mbu_count: number;
  mbu_completion_percentage: number;
  top_5_states: TopState[];
}

export interface TrendDataPoint {
  date: string;
  total: number;
  age_0_5?: number;
  age_5_17?: number;
  age_18_plus?: number;
}

export interface TrendsResponse {
  data: TrendDataPoint[];
  total_records: number;
  aggregation_level: string;
  requested_date: string;
  actual_date_range: { start: string; end: string };
}

export interface HeatmapPoint {
  lat: number;
  lng: number;
  intensity: number;
  name: string;
  value: number;
  state?: string;
}

export interface HeatmapResponse {
  locations: HeatmapPoint[];
  total_locations: number;
  data_type: string;
  aggregation_level: string;
  simulation_date: string;
}

export interface Anomaly {
  id: string;
  date: string;
  state: string;
  district: string;
  data_type: string;
  severity: 'MEDIUM' | 'HIGH' | 'CRITICAL';
  deviation_ratio: number;
  description: string;
  count: number;
  expected_count: number;
}

export interface AnomalyResponse {
  anomalies: Anomaly[];
  total_anomalies: number;
  simulation_date: string;
}

export interface ForecastPoint {
  date: string;
  predicted: number;
  lower_bound: number;
  upper_bound: number;
}

export interface HistoricalPoint {
  date: string;
  total: number;
}

export interface ForecastResponse {
  district: string;
  forecast_from: string;
  historical: HistoricalPoint[];
  forecast: ForecastPoint[];
  risk_assessment: {
    risk_level: string;
    mbu_percentage: number;
    daily_update_rate: number;
  };
}

export interface DistrictData {
  district: string;
  state: string;
  total: number;
  age_0_5: number;
  age_5_17: number;
  age_18_plus: number;
  daily_average: number;
}

export interface DistrictResponse {
  data: DistrictData[];
  total_districts: number;
  simulation_date: string;
}

export interface StatesResponse {
  states: string[];
}

export interface DistrictsResponse {
  districts: string[];
  state: string;
}
