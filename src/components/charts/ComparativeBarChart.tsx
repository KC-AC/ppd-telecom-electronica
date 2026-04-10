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

interface ComparativeBarChartProps {
  data: { name: string; base: number; propio: number }[];
}

export default function ComparativeBarChart({ data }: ComparativeBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 60 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 10 }}
          angle={-35}
          textAnchor="end"
          height={80}
        />
        <YAxis tick={{ fontSize: 12 }} />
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
        <Legend
          formatter={(value: string) => (value === 'base' ? 'Currículo Base' : 'Currículo Propio')}
        />
        <Bar dataKey="base" fill="#1e3a5f" radius={[4, 4, 0, 0]} />
        <Bar dataKey="propio" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
