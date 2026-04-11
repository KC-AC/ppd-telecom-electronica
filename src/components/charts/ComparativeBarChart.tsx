'use client';

import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

interface Props {
  data: { name: string; cpe?: number; cd?: number; base?: number; propio?: number; total?: number; diff?: number; pct?: number }[];
  cpeLabel?: string;
  cdLabel?: string;
}

export default function ComparativeBarChart({ data, cpeLabel = 'CPE', cdLabel = 'CD' }: Props) {
  const hasCPE = data.some(d => (d.cpe ?? 0) > 0);
  const hasCD = data.some(d => (d.cd ?? 0) > 0);

  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-35} textAnchor="end" height={80} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          formatter={(value: number, name: string) => {
            const label = name === 'cpe' ? cpeLabel : name === 'cd' ? cdLabel : name === 'base' ? 'C. Base' : name === 'propio' ? 'C. Propio' : name;
            return [`${value}h`, label];
          }}
        />
        <Legend formatter={(value: string) => (value === 'cpe' ? cpeLabel : value === 'cd' ? cdLabel : value === 'base' ? 'Currículo Base' : 'Currículo Propio')} />
        {hasCPE && <Bar dataKey="cpe" fill="#d97706" radius={[4, 4, 0, 0]} />}
        {hasCD && <Bar dataKey="cd" fill="#0ea5e9" radius={[4, 4, 0, 0]} />}
      </BarChart>
    </ResponsiveContainer>
  );
}
