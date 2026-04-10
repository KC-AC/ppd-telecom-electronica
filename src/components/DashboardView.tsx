'use client';

import React from 'react';
import { usePPD } from '@/context/PPDContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, BookOpen, BookMarked, Clock, BarChart3 } from 'lucide-react';
import { headerInfo } from '@/data/ppd-data';
import HoursByYearChart from '@/components/charts/HoursByYearChart';
import DisciplineDonutChart from '@/components/charts/DisciplineDonutChart';

export default function DashboardView() {
  const { baseDisciplines, propioDisciplines } = usePPD();

  const totalBaseHours = baseDisciplines.reduce((sum, d) => sum + d.totalHours, 0);
  const totalPropioHours = propioDisciplines.reduce((sum, d) => sum + d.totalHours, 0);
  const totalGeneral = totalBaseHours + totalPropioHours;
  const totalSubjects =
    baseDisciplines.reduce((sum, d) => sum + d.subjects.length, 0) +
    propioDisciplines.reduce((sum, d) => sum + d.subjects.length, 0);
  const totalBaseLab = baseDisciplines.reduce((sum, d) => sum + d.laboralHours, 0);
  const totalPropioLab = propioDisciplines.reduce((sum, d) => sum + d.laboralHours, 0);

  const summaryCards = [
    {
      title: 'Horas Currículo Base',
      value: totalBaseHours,
      subtitle: `${totalBaseLab}h laborales`,
      icon: <BookOpen className="h-6 w-6" />,
      gradient: 'from-[#1e3a5f] to-[#0ea5e9]',
      badge: `${baseDisciplines.length} disciplinas`,
    },
    {
      title: 'Horas Currículo Propio',
      value: totalPropioHours,
      subtitle: `${totalPropioLab}h laborales`,
      icon: <BookMarked className="h-6 w-6" />,
      gradient: 'from-teal-600 to-emerald-500',
      badge: `${propioDisciplines.length} asignaturas`,
    },
    {
      title: 'Total General',
      value: totalGeneral,
      subtitle: `${totalBaseLab + totalPropioLab}h laborales`,
      icon: <Clock className="h-6 w-6" />,
      gradient: 'from-violet-600 to-purple-500',
      badge: 'Plan "E"',
    },
    {
      title: 'Total Asignaturas',
      value: totalSubjects,
      subtitle: `${baseDisciplines.length + propioDisciplines.length} disciplinas`,
      icon: <BarChart3 className="h-6 w-6" />,
      gradient: 'from-amber-500 to-orange-500',
      badge: 'CPE',
    },
  ];

  // Hours per year data
  const years = [0, 1, 2, 3, 4, 5];
  const yearLabels = ['1er Año', '2do Año', '3er Año', '4to Año', '5to Año', 'Transición'];
  const yearKeys = ['year1', 'year2', 'year3', 'year4', 'year5', 'year6'] as const;

  const yearData = yearLabels.map((label, i) => {
    const key = yearKeys[i];
    const baseH = baseDisciplines.reduce((sum, d) => sum + d.subjects.reduce((s, sub) => s + (sub[key] || 0), 0), 0);
    const propioH = propioDisciplines.reduce((sum, d) => sum + d.subjects.reduce((s, sub) => s + (sub[key] || 0), 0), 0);
    return { name: label, base: baseH, propio: propioH, total: baseH + propioH };
  });

  // Discipline distribution for donut chart
  const allDisciplines = [
    ...baseDisciplines.map(d => ({ ...d, type: 'Base' as const })),
    ...propioDisciplines.map(d => ({ ...d, type: 'Propio' as const })),
  ];

  // Group propio disciplines with base by name for donut chart
  const disciplineMap = new Map<string, { name: string; hours: number }>();
  for (const d of baseDisciplines) {
    disciplineMap.set(d.name, { name: d.name, hours: d.totalHours });
  }
  for (const d of propioDisciplines) {
    const existing = disciplineMap.get(d.name);
    if (existing) {
      existing.hours += d.totalHours;
    } else {
      disciplineMap.set(d.name, { name: d.name, hours: d.totalHours });
    }
  }
  const disciplineData = Array.from(disciplineMap.values())
    .sort((a, b) => b.hours - a.hours);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#1a4a7a] to-[#0ea5e9] p-6 text-white shadow-lg sm:p-8">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-sky-400/10 blur-2xl" />
        <div className="relative z-10 flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
            <GraduationCap className="h-8 w-8 text-sky-200" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{headerInfo.universidad}</h1>
            <h2 className="mt-1 text-base font-medium text-sky-100 sm:text-lg">{headerInfo.carrera}</h2>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="border-white/20 bg-white/10 text-xs text-white backdrop-blur-sm">
                {headerInfo.plan}
              </Badge>
              <Badge variant="secondary" className="border-white/20 bg-white/10 text-xs text-white backdrop-blur-sm">
                {headerInfo.tipoCurso}
              </Badge>
              <Badge variant="secondary" className="border-white/20 bg-white/10 text-xs text-white backdrop-blur-sm">
                {headerInfo.duracion}
              </Badge>
              <Badge variant="secondary" className="border-white/20 bg-white/10 text-xs text-white backdrop-blur-sm">
                {headerInfo.calificacion}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card, i) => (
          <Card
            key={i}
            className="group relative overflow-hidden border-0 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-90`} />
            <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10 blur-xl transition-transform duration-500 group-hover:scale-150" />
            <CardContent className="relative z-10 p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-white/70">{card.title}</p>
                  <p className="mt-2 text-3xl font-bold text-white">{card.value.toLocaleString()}</p>
                  <p className="mt-1 text-xs text-white/60">{card.subtitle}</p>
                </div>
                <div className="rounded-lg bg-white/15 p-2.5 backdrop-blur-sm">
                  {card.icon}
                </div>
              </div>
              <div className="mt-3">
                <Badge variant="secondary" className="border-white/20 bg-white/10 text-[10px] text-white/90">
                  {card.badge}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <BarChart3 className="h-5 w-5 text-[#1e3a5f]" />
              Horas por Año Académico
            </CardTitle>
          </CardHeader>
          <CardContent>
            <HoursByYearChart data={yearData} />
          </CardContent>
        </Card>
        <Card className="border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <GraduationCap className="h-5 w-5 text-[#1e3a5f]" />
              Distribución por Disciplina
            </CardTitle>
          </CardHeader>
          <CardContent>
            <DisciplineDonutChart data={disciplineData} />
          </CardContent>
        </Card>
      </div>

      {/* Summary Table */}
      <Card className="border shadow-sm">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Resumen de Horas por Año Académico</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="px-4 py-3 text-left font-semibold">Período</th>
                  <th className="px-4 py-3 text-center font-semibold">C. Base</th>
                  <th className="px-4 py-3 text-center font-semibold">C. Propio</th>
                  <th className="px-4 py-3 text-center font-semibold">Total</th>
                  <th className="px-4 py-3 text-center font-semibold">Distribución</th>
                </tr>
              </thead>
              <tbody>
                {yearData.map((row, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                    <td className="px-4 py-3 font-medium">{row.name}</td>
                    <td className="px-4 py-3 text-center">{row.base}h</td>
                    <td className="px-4 py-3 text-center">{row.propio}h</td>
                    <td className="px-4 py-3 text-center font-bold">{row.total}h</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#1e3a5f] to-[#0ea5e9] transition-all duration-700"
                            style={{ width: `${totalGeneral > 0 ? (row.total / totalGeneral) * 100 : 0}%` }}
                          />
                        </div>
                        <span className="min-w-[3rem] text-right text-xs text-muted-foreground">
                          {totalGeneral > 0 ? ((row.total / totalGeneral) * 100).toFixed(1) : 0}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
                <tr className="bg-muted/30 font-bold">
                  <td className="px-4 py-3">Total</td>
                  <td className="px-4 py-3 text-center">{totalBaseHours}h</td>
                  <td className="px-4 py-3 text-center">{totalPropioHours}h</td>
                  <td className="px-4 py-3 text-center text-[#0ea5e9]">{totalGeneral}h</td>
                  <td className="px-4 py-3 text-center">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
