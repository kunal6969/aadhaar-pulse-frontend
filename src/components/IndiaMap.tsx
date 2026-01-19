'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { HeatmapPoint } from '@/lib/api';

// Dynamic import to avoid SSR issues with Leaflet
const MapContainerDynamic = dynamic(
  () => import('react-leaflet').then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayerDynamic = dynamic(
  () => import('react-leaflet').then((mod) => mod.TileLayer),
  { ssr: false }
);

const CircleMarkerDynamic = dynamic(
  () => import('react-leaflet').then((mod) => mod.CircleMarker),
  { ssr: false }
);

const TooltipDynamic = dynamic(
  () => import('react-leaflet').then((mod) => mod.Tooltip),
  { ssr: false }
);

interface IndiaMapProps {
  data: HeatmapPoint[];
  dataType: string;
}

function getColor(intensity: number): string {
  if (intensity > 80) return '#ef4444'; // Red
  if (intensity > 60) return '#f59e0b'; // Amber
  if (intensity > 40) return '#10b981'; // Emerald
  if (intensity > 20) return '#06b6d4'; // Cyan
  return '#3b82f6'; // Blue
}

function getRadius(intensity: number): number {
  return Math.max(5, Math.min(25, intensity / 4));
}

export function IndiaMap({ data, dataType }: IndiaMapProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="h-[600px] bg-slate-800/50 rounded-2xl animate-pulse flex items-center justify-center">
        <span className="text-slate-500">Loading map...</span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-[600px] rounded-2xl overflow-hidden border border-slate-700/50"
    >
      <MapContainerDynamic
        center={[20.5937, 78.9629]}
        zoom={5}
        className="h-full w-full"
        style={{ background: '#0f172a' }}
        scrollWheelZoom={true}
      >
        <TileLayerDynamic
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {data.map((point, idx) => (
          <CircleMarkerDynamic
            key={`${point.name}-${idx}`}
            center={[point.lat, point.lng]}
            radius={getRadius(point.intensity)}
            fillColor={getColor(point.intensity)}
            fillOpacity={0.7}
            stroke={true}
            color={getColor(point.intensity)}
            weight={1}
            opacity={0.9}
          >
            <TooltipDynamic
              direction="top"
              offset={[0, -10]}
              className="custom-tooltip"
            >
              <div className="bg-slate-800 text-white p-2 rounded-lg border border-slate-700 shadow-xl">
                <p className="font-semibold">{point.name}</p>
                {point.state && <p className="text-slate-400 text-sm">{point.state}</p>}
                <p className="text-cyan-400 font-mono mt-1">
                  {point.value.toLocaleString()} {dataType}
                </p>
              </div>
            </TooltipDynamic>
          </CircleMarkerDynamic>
        ))}
      </MapContainerDynamic>
    </motion.div>
  );
}
