'use client';

import React, { useMemo } from 'react';
import { usePPD } from '@/context/PPDContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Activity, TrendingUp, TrendingDown, Scale } from 'lucide-react';
import ComparativeBarChart from '@/components/charts/ComparativeBarChart';
import RadarProfileChart from '@/components/charts/RadarProfileChart';
import { usePrint } from '@/hooks/usePrint';
import PrintActions from '@/components/PrintActions';

export default function AnalisisView() {
  const { contentRef, isGenerating, handlePrint, handleDownloadPDF } = usePrint({
    title: 'Análisis Comparativo CPE vs CD — Plan del Proceso Docente',
    filename: 'ppd-analisis-comparativo',
    orientation: 'landscape',
  });
  const { cpeData, cdData } = usePPD();

  const cpeTotals = useMemo(() => ({
    base: cpeData.baseDisciplines.reduce((s, d) => s + d.totalHours, 0),
    propio: cpeData.propioDisciplines.reduce((s, d) => s + d.totalHours, 0),
    lab: cpeData.baseDisciplines.reduce((s, d) => s + d.laboralHours, 0),
    subjects: cpeData.baseDisciplines.reduce((s, d) => s + d.subjects.length, 0) + cpeData.propioDisciplines.reduce((s, d) => s + d.subjects.length, 0),
  }), [cpeData]);

  const cdTotals = useMemo(() => ({
    base: cdData.baseDisciplines.reduce((s, d) => s + d.totalHours, 0),
    propio: cdData.propioDisciplines.reduce((s, d) => s + d.totalHours, 0),
    lab: cdData.baseDisciplines.reduce((s, d) => s + d.laboralHours, 0),
    subjects: cdData.baseDisciplines.reduce((s, d) => s + d.subjects.length, 0) + cdData.propioDisciplines.reduce((s, d) => s + d.subjects.length, 0),
    optativas: cdData.optativasElectivos.reduce((s, o) => s + o.totalHours, 0),
  }), [cdData]);

  const cpeTotal = cpeTotals.base + cpeTotals.propio;
  const cdTotal = cdTotals.base + cdTotals.propio + cdTotals.optativas;

  // Per-year comparison
  const yearKeys = ['year1', 'year2', 'year3', 'year4', 'year5'] as const;
  const yearLabels = ['1er Año', '2do Año', '3er Año', '4to Año', '5to Año'];

  const yearComparison = yearLabels.map((label, i) => {
    const key = yearKeys[i];
    const cpeH = cpeData.baseDisciplines.reduce((s, d) => s + d.subjects.reduce((ss, sub) => ss + (sub[key] || 0), 0), 0)
      + cpeData.propioDisciplines.reduce((s, d) => s + d.subjects.reduce((ss, sub) => ss + (sub[key] || 0), 0), 0);
    const cdH = cdData.baseDisciplines.reduce((s, d) => s + d.subjects.reduce((ss, sub) => ss + (sub[key] || 0), 0), 0)
      + cdData.propioDisciplines.reduce((s, d) => s + d.subjects.reduce((ss, sub) => ss + (sub[key] || 0), 0), 0);
    const diff = cdH - cpeH;
    const pct = cpeH > 0 ? ((diff / cpeH) * 100).toFixed(0) : '0';
    return { name: label, cpe: cpeH, cd: cdH, diff, pct: Number(pct) };
  });

  // Radar data: hours by discipline area
  const areaData = useMemo(() => {
    const areas = [
      { name: 'Ciencias Sociales', cpe: 0, cd: 0 },
      { name: 'Matemática', cpe: 0, cd: 0 },
      { name: 'Física', cpe: 0, cd: 0 },
      { name: 'Programación', cpe: 0, cd: 0 },
      { name: 'Electrónica', cpe: 0, cd: 0 },
      { name: 'Telecomunicaciones', cpe: 0, cd: 0 },
      { name: 'Proyectos', cpe: 0, cd: 0 },
      { name: 'Otros', cpe: 0, cd: 0 },
    ];
    const cpeMap: Record<string, number> = {
      'Marxismo Leninismo': 0, 'Historia de Cuba': 0, 'Preparación para la Defensa': 0, 'Educación Física': 0,
    };
    const cdMap: Record<string, number> = {
      'Marxismo Leninismo': 0, 'Historia de Cuba': 0, 'Preparación para la Defensa': 0, 'Educación Física': 0,
    };
    for (const d of cpeData.baseDisciplines) {
      if (d.name === 'Marxismo Leninismo' || d.name === 'Historia de Cuba' || d.name === 'Preparación para la Defensa') areas[0].cpe += d.totalHours;
      else if (d.name === 'Matemática Superior') areas[1].cpe += d.totalHours;
      else if (d.name === 'Física General') areas[2].cpe += d.totalHours;
      else if (d.name === 'Programación') areas[3].cpe += d.totalHours;
      else if (d.name === 'Electrónica' || d.name === 'Circuitos Eléctricos') areas[4].cpe += d.totalHours;
      else if (d.name.includes('Comunicaciones') || d.name.includes('Redes') || d.name.includes('Radio')) areas[5].cpe += d.totalHours;
      else areas[7].cpe += d.totalHours;
    }
    for (const d of cdData.baseDisciplines) {
      if (d.name === 'Marxismo Leninismo' || d.name === 'Historia de Cuba' || d.name === 'Preparación para la Defensa') areas[0].cd += d.totalHours;
      else if (d.name === 'Educación Física') areas[7].cd += d.totalHours;
      else if (d.name === 'Matemática Superior') areas[1].cd += d.totalHours;
      else if (d.name === 'Física General') areas[2].cd += d.totalHours;
      else if (d.name === 'Programación') areas[3].cd += d.totalHours;
      else if (d.name === 'Electrónica' || d.name === 'Circuitos Eléctricos') areas[4].cd += d.totalHours;
      else if (d.name.includes('Comunicaciones') || d.name.includes('Redes') || d.name.includes('Radio')) areas[5].cd += d.totalHours;
      else if (d.name === 'Telecomunicaciones y Electrónica') areas[6].cd += d.totalHours;
      else areas[7].cd += d.totalHours;
    }
    // Add propio hours
    for (const d of cpeData.propioDisciplines) {
      if (d.name === 'Programación') areas[3].cpe += d.totalHours;
      else if (d.name === 'Electrónica') areas[4].cpe += d.totalHours;
      else if (d.name.includes('Comunicaciones') || d.name.includes('Radio')) areas[5].cpe += d.totalHours;
      else areas[7].cpe += d.totalHours;
    }
    for (const d of cdData.propioDisciplines) {
      if (d.name === 'Programación') areas[3].cd += d.totalHours;
      else if (d.name === 'Electrónica') areas[4].cd += d.totalHours;
      else if (d.name.includes('Radio')) areas[5].cd += d.totalHours;
      else areas[7].cd += d.totalHours;
    }
    return areas;
  }, [cpeData, cdData]);

  const radarData = areaData.map(a => ({ name: a.name, cpe: a.cpe, cd: a.cd }));

  return (
    <div ref={contentRef} className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Análisis Comparativo CPE vs CD</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Comparación entre Curso para Trabajadores (CPE) y Curso Diurno (CD) — Plan &quot;E&quot;
          </p>
        </div>
        <PrintActions onPrint={handlePrint} onDownloadPDF={handleDownloadPDF} isGenerating={isGenerating} />
      </div>

      {/* Summary comparison cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Total Horas</p>
            <div className="mt-2 flex items-baseline gap-2">
              <Badge variant="secondary" className="bg-amber-50 text-amber-700">CPE</Badge>
              <span className="text-xl font-bold text-[#1e3a5f]">{cpeTotal.toLocaleString()}h</span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <Badge variant="secondary" className="bg-sky-50 text-sky-700">CD</Badge>
              <span className="text-xl font-bold text-sky-600">{cdTotal.toLocaleString()}h</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              {cdTotal > cpeTotal ? '+' : ''}{((cdTotal - cpeTotal) / cpeTotal * 100).toFixed(1)}% diferencia
            </p>
          </CardContent>
        </Card>
        <Card className="border shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Horas Laborales</p>
            <div className="mt-2 flex items-baseline gap-2">
              <Badge variant="secondary" className="bg-amber-50 text-amber-700">CPE</Badge>
              <span className="text-xl font-bold text-[#1e3a5f]">{cpeTotals.lab.toLocaleString()}h</span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <Badge variant="secondary" className="bg-sky-50 text-sky-700">CD</Badge>
              <span className="text-xl font-bold text-sky-600">{cdTotals.lab.toLocaleString()}h</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Asignaturas</p>
            <div className="mt-2 flex items-baseline gap-2">
              <Badge variant="secondary" className="bg-amber-50 text-amber-700">CPE</Badge>
              <span className="text-xl font-bold text-[#1e3a5f]">{cpeTotals.subjects}</span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <Badge variant="secondary" className="bg-sky-50 text-sky-700">CD</Badge>
              <span className="text-xl font-bold text-sky-600">{cdTotals.subjects}</span>
            </div>
          </CardContent>
        </Card>
        <Card className="border shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Duración</p>
            <div className="mt-2 flex items-baseline gap-2">
              <Badge variant="secondary" className="bg-amber-50 text-amber-700">CPE</Badge>
              <span className="text-xl font-bold text-[#1e3a5f]">5.5</span>
            </div>
            <div className="mt-1 flex items-baseline gap-2">
              <Badge variant="secondary" className="bg-sky-50 text-sky-700">CD</Badge>
              <span className="text-xl font-bold text-sky-600">5</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">CD incluye optativas (240h)</p>
          </CardContent>
        </Card>
      </div>

      {/* Per-Year Comparison */}
      <Card className="border shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Scale className="h-5 w-5 text-[#1e3a5f]" />
            Distribución de Horas por Año: CPE vs CD
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ComparativeBarChart data={yearComparison.map(y => ({ name: y.name, cpe: y.cpe, cd: y.cd }))} cpeLabel="CPE" cdLabel="CD" />
        </CardContent>
      </Card>

      {/* Radar Chart */}
      <Card className="border shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Activity className="h-5 w-5 text-[#1e3a5f]" />
            Perfil por Área de Conocimiento
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadarProfileChart data={radarData} cpeLabel="CPE" cdLabel="CD" />
        </CardContent>
      </Card>

      {/* Detailed Year Table */}
      <Card className="border shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Tabla Comparativa por Año Académico</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Período</TableHead>
                  <TableHead className="text-center">CPE</TableHead>
                  <TableHead className="text-center">CD</TableHead>
                  <TableHead className="text-center">Diferencia</TableHead>
                  <TableHead className="text-center">%</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {yearComparison.map((row, i) => (
                  <TableRow key={i} className="hover:bg-muted/30 transition-colors">
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary" className="bg-amber-50 text-amber-700">{row.cpe}h</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary" className="bg-sky-50 text-sky-700">{row.cd}h</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className={`inline-flex items-center gap-1 text-sm font-medium ${row.diff > 0 ? 'text-emerald-600' : row.diff < 0 ? 'text-rose-600' : 'text-muted-foreground'}`}>
                        {row.diff > 0 ? <TrendingUp className="h-3.5 w-3.5" /> : row.diff < 0 ? <TrendingDown className="h-3.5 w-3.5" /> : null}
                        {row.diff > 0 ? '+' : ''}{row.diff}h
                      </span>
                    </TableCell>
                    <TableCell className="text-center text-sm">{row.pct}%</TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-muted/30 font-bold">
                  <TableCell>Total (sin transición CPE)</TableCell>
                  <TableCell className="text-center text-amber-600">{cpeTotal}h</TableCell>
                  <TableCell className="text-center text-sky-600">{cdTotal}h</TableCell>
                  <TableCell className="text-center text-emerald-600">+{cdTotal - cpeTotal}h</TableCell>
                  <TableCell className="text-center">—</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
