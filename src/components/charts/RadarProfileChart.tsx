'use client';

import React from 'react';
import {
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer, Tooltip,
} from 'recharts';

interface Props {
  data: { name: string; cpe?: number; cd?: number; base?: number; propio?: number }[];
  cpeLabel?: string;
  cdLabel?: string;
}

export default function RadarProfileChart({ data, cpeLabel = 'CPE', cdLabel = 'CD' }: Props) {
  const hasCPE = data.some(d => (d.cpe ?? 0) > 0);
  const hasCD = data.some(d => (d.cd ?? 0) > 0);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
        <PolarGrid stroke="#e5e7eb" />
        <PolarAngleAxis dataKey="name" tick={{ fontSize: 10 }} />
        <PolarRadiusAxis tick={{ fontSize: 11 }} />
        {hasCPE && (
          <Radar name={cpeLabel} dataKey="cpe" stroke="#d97706" fill="#d97706" fillOpacity={0.2} />
        )}
        {hasCD && (
          <Radar name={cdLabel} dataKey="cd" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.2} />
        )}
        <Legend />
        <Tooltip
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          formatter={(value: number, name: string) => {
            const label = name === 'cpe' ? cpeLabel : name === 'cd' ? cdLabel : name === 'base' ? 'C. Base' : 'C. Propio';
            return [`${value}h`, label];
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
