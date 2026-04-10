'use client';

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface HoursByYearChartProps {
  data: { name: string; base: number; propio: number; total: number }[];
}

export default function HoursByYearChart({ data }: HoursByYearChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="name" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip
          contentStyle={{
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          }}
          formatter={(value: number, name: string) => {
            const label = name === 'base' ? 'C. Base' : name === 'propio' ? 'C. Propio' : name;
            return [`${value}h`, label];
          }}
        />
        <Legend
          formatter={(value: string) => (value === 'base' ? 'Currículo Base' : value === 'propio' ? 'Currículo Propio' : value)}
        />
        <Bar dataKey="base" stackId="a" fill="#1e3a5f" radius={[0, 0, 0, 0]} />
        <Bar dataKey="propio" stackId="a" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
