'use client';

import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DisciplineDonutChartProps {
  data: { name: string; hours: number }[];
}

const COLORS = [
  '#1e3a5f',
  '#0ea5e9',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
  '#f97316',
  '#6366f1',
  '#84cc16',
  '#06b6d4',
];

export default function DisciplineDonutChart({ data }: DisciplineDonutChartProps) {
  // Top 8, rest grouped
  const top8 = data.slice(0, 8);
  const otherHours = data.slice(8).reduce((s, d) => s + d.hours, 0);
  const chartData = otherHours > 0
    ? [...top8, { name: 'Otras', hours: otherHours }]
    : top8;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          innerRadius={65}
          outerRadius={110}
          paddingAngle={2}
          dataKey="hours"
        >
          {chartData.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            borderRadius: '8px',
            border: '1px solid #e5e7eb',
            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
          }}
          formatter={(value: number) => [`${value}h`, 'Horas']}
        />
        <Legend
          layout="vertical"
          align="right"
          verticalAlign="middle"
          iconSize={10}
          iconType="circle"
          wrapperStyle={{ fontSize: '11px', maxWidth: '45%' }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
