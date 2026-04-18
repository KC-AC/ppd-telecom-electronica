'use client';

import React from 'react';
import { usePPD } from '@/context/PPDContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, BookOpen, BookMarked, Clock, BarChart3, Sun, MoonStar, Sparkles } from 'lucide-react';
import HoursByYearChart from '@/components/charts/HoursByYearChart';
import DisciplineDonutChart from '@/components/charts/DisciplineDonutChart';
import { usePrint } from '@/hooks/usePrint';
import PrintActions from '@/components/PrintActions';

export default function DashboardView() {
  const { contentRef, isGenerating, handlePrint, handleDownloadPDF } = usePrint({
    title: 'Panel Principal — Plan del Proceso Docente',
    filename: 'ppd-dashboard',
  });
  const { activeData, cursoTipo } = usePPD();

  const { baseDisciplines, propioDisciplines, optativasElectivos, headerInfo } = activeData;

  const totalBaseHours = baseDisciplines.reduce((sum, d) => sum + d.totalHours, 0);
  const totalPropioHours = propioDisciplines.reduce((sum, d) => sum + d.totalHours, 0);
  const totalOptativas = optativasElectivos.reduce((sum, o) => sum + o.totalHours, 0);
  const totalGeneral = totalBaseHours + totalPropioHours + totalOptativas;
  const totalSubjects =
    baseDisciplines.reduce((sum, d) => sum + d.subjects.length, 0) +
    propioDisciplines.reduce((sum, d) => sum + d.subjects.length, 0);
  const totalBaseLab = baseDisciplines.reduce((sum, d) => sum + d.laboralHours, 0);

  const isCD = cursoTipo === 'CD';
  const accentFrom = isCD ? 'from-sky-500' : 'from-amber-500';
  const accentTo = isCD ? 'to-cyan-500' : 'to-orange-500';
  const accentBg = isCD ? 'bg-sky-500/10 text-sky-200' : 'bg-amber-500/10 text-amber-200';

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
      subtitle: `${propioDisciplines.reduce((s, d) => s + d.laboralHours, 0)}h laborales`,
      icon: <BookMarked className="h-6 w-6" />,
      gradient: 'from-teal-600 to-emerald-500',
      badge: `${propioDisciplines.length} asignaturas`,
    },
    {
      title: 'Total General',
      value: totalGeneral,
      subtitle: `${totalBaseLab + propioDisciplines.reduce((s, d) => s + d.laboralHours, 0)}h laborales`,
      icon: <Clock className="h-6 w-6" />,
      gradient: 'from-violet-600 to-purple-500',
      badge: headerInfo.duracion,
    },
    {
      title: 'Total Asignaturas',
      value: totalSubjects,
      subtitle: `${baseDisciplines.length + propioDisciplines.length} disciplinas`,
      icon: <BarChart3 className="h-6 w-6" />,
      gradient: 'from-amber-500 to-orange-500',
      badge: cursoTipo,
    },
  ];

  // Hours per year data
  const yearCount = isCD ? 5 : 6;
  const yearLabelsArr = isCD
    ? ['1er Año', '2do Año', '3er Año', '4to Año', '5to Año']
    : ['1er Año', '2do Año', '3er Año', '4to Año', '5to Año', 'Transición'];
  const yearKeys = ['year1', 'year2', 'year3', 'year4', 'year5', 'year6'] as const;

  const yearData = yearLabelsArr.map((label, i) => {
    const key = yearKeys[i];
    const baseH = baseDisciplines.reduce((sum, d) => sum + d.subjects.reduce((s, sub) => s + (sub[key] || 0), 0), 0);
    const propioH = propioDisciplines.reduce((sum, d) => sum + d.subjects.reduce((s, sub) => s + (sub[key] || 0), 0), 0);
    return { name: label, base: baseH, propio: propioH, total: baseH + propioH };
  });

  // Discipline distribution for donut chart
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
    <div ref={contentRef} className="space-y-6">
      {/* Print Header - hidden on screen */}
      <div className="hidden" data-print-header>
        <h1 className="text-lg font-bold text-[#1e3a5f]">Panel Principal — Plan del Proceso Docente</h1>
        <p className="text-xs text-gray-500">{headerInfo.universidad} — {headerInfo.carrera}</p>
        <p className="text-[10px] text-gray-400">Generado: {new Date().toLocaleDateString('es-CU')}</p>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2" data-print-hide>
        <PrintActions onPrint={handlePrint} onDownloadPDF={handleDownloadPDF} isGenerating={isGenerating} />
      </div>

      {/* Hero Banner */}
      <div className={cn(
        'relative overflow-hidden rounded-2xl p-6 text-white shadow-lg sm:p-8',
        isCD
          ? 'bg-gradient-to-r from-[#0369a1] via-[#0284c7] to-[#0ea5e9]'
          : 'bg-gradient-to-r from-[#1e3a5f] via-[#1a4a7a] to-[#0ea5e9]'
      )}>
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-sky-400/10 blur-2xl" />
        <div className="relative z-10 flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
            <GraduationCap className="h-8 w-8 text-sky-200" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="secondary" className={cn('border-white/20 bg-white/10 text-xs text-white backdrop-blur-sm flex items-center gap-1')}>
                {isCD ? <Sun className="h-3 w-3" /> : <MoonStar className="h-3 w-3" />}
                {headerInfo.tipoCurso}
              </Badge>
              <Badge variant="secondary" className="border-white/20 bg-white/10 text-xs text-white backdrop-blur-sm">
                {headerInfo.plan}
              </Badge>
              <Badge variant="secondary" className="border-white/20 bg-white/10 text-xs text-white backdrop-blur-sm">
                {headerInfo.duracion}
              </Badge>
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{headerInfo.universidad}</h1>
            <h2 className="mt-1 text-base font-medium text-sky-100 sm:text-lg">{headerInfo.carrera}</h2>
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
              <Badge variant="secondary" className={cn('ml-auto text-[10px]', accentBg)}>
                {cursoTipo}
              </Badge>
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

      {/* Optativas (only for CD) */}
      {isCD && optativasElectivos.length > 0 && (
        <Card className="border shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="h-5 w-5 text-amber-500" />
              Bloque Optativo / Electivo
              <Badge variant="secondary" className="bg-amber-50 text-amber-700 text-xs">
                {totalOptativas}h
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto rounded-lg border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/50">
                    <th className="px-4 py-2.5 text-left text-xs font-semibold">Código</th>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold">Asignatura</th>
                    <th className="px-4 py-2.5 text-center text-xs font-semibold">Horas</th>
                    <th className="px-4 py-2.5 text-center text-xs font-semibold">Año</th>
                  </tr>
                </thead>
                <tbody>
                  {optativasElectivos.map((oe) => {
                    const yearMap = [
                      oe.year1 > 0 ? '1er' : '',
                      oe.year2 > 0 ? '2do' : '',
                      oe.year3 > 0 ? '3er' : '',
                      oe.year4 > 0 ? '4to' : '',
                      oe.year5 > 0 ? '5to' : '',
                    ].filter(Boolean).join(', ');
                    return (
                      <tr key={oe.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{oe.code}</td>
                        <td className="px-4 py-2.5 text-xs">{oe.name}</td>
                        <td className="px-4 py-2.5 text-center font-semibold">{oe.totalHours}h</td>
                        <td className="px-4 py-2.5 text-center">
                          {yearMap && (
                            <Badge variant="secondary" className="bg-sky-50 text-sky-700 text-[10px]">{yearMap}</Badge>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}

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
                  <td className="px-4 py-3 text-center text-[#0ea5e9]">{totalBaseHours + totalPropioHours}h</td>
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

function cn(...inputs: (string | undefined | false)[]) {
  return inputs.filter(Boolean).join(' ');
}
