'use client';

import React from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

interface RadarProfileChartProps {
  data: { name: string; base: number; propio: number }[];
}

export default function RadarProfileChart({ data }: RadarProfileChartProps) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis dataKey="name" tick={{ fontSize: 10 }} />
        <PolarRadiusAxis tick={{ fontSize: 11 }} />
        <Radar
          name="Currículo Base"
          dataKey="base"
          stroke="#1e3a5f"
          fill="#1e3a5f"
          fillOpacity={0.3}
        />
        <Radar
          name="Currículo Propio"
          dataKey="propio"
          stroke="#0ea5e9"
          fill="#0ea5e9"
          fillOpacity={0.3}
        />
        <Legend />
        <Tooltip
          contentStyle={{
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          }}
          formatter={(value: number, name: string) => {
            const label = name === 'base' ? 'C. Base' : 'C. Propio';
            return [`${value}h`, label];
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
