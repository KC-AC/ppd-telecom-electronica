'use client';

import React, { useMemo } from 'react';
import { usePPD } from '@/context/PPDContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Activity } from 'lucide-react';
import ComparativeBarChart from '@/components/charts/ComparativeBarChart';
import RadarProfileChart from '@/components/charts/RadarProfileChart';

export default function AnalisisView() {
  const { baseDisciplines, propioDisciplines } = usePPD();

  const comparativeData = useMemo(() => {
    const disciplineMap = new Map<string, { name: string; base: number; propio: number }>();

    for (const d of baseDisciplines) {
      disciplineMap.set(d.code, { name: d.name, base: d.totalHours, propio: 0 });
    }
    for (const d of propioDisciplines) {
      const existing = disciplineMap.get(d.code);
      if (existing) {
        existing.propio += d.totalHours;
      } else {
        disciplineMap.set(d.code, { name: d.name, base: 0, propio: d.totalHours });
      }
    }

    return Array.from(disciplineMap.values()).sort((a, b) => (b.base + b.propio) - (a.base + a.propio));
  }, [baseDisciplines, propioDisciplines]);

  const totals = useMemo(() => {
    const totalBase = baseDisciplines.reduce((s, d) => s + d.totalHours, 0);
    const totalPropio = propioDisciplines.reduce((s, d) => s + d.totalHours, 0);
    const totalLabBase = baseDisciplines.reduce((s, d) => s + d.laboralHours, 0);
    const totalLabPropio = propioDisciplines.reduce((s, d) => s + d.laboralHours, 0);
    const totalSubjectsBase = baseDisciplines.reduce((s, d) => s + d.subjects.length, 0);
    const totalSubjectsPropio = propioDisciplines.reduce((s, d) => s + d.subjects.length, 0);
    return {
      totalBase,
      totalPropio,
      totalLabBase,
      totalLabPropio,
      totalSubjectsBase,
      totalSubjectsPropio,
      totalGeneral: totalBase + totalPropio,
    };
  }, [baseDisciplines, propioDisciplines]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Análisis Comparativo</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Comparación detallada entre el Currículo Base y el Currículo Propio
        </p>
      </div>

      {/* Summary comparison cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card className="border shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Total Horas</p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#1e3a5f]">{totals.totalBase}h</span>
              <span className="text-lg text-muted-foreground">vs</span>
              <span className="text-2xl font-bold text-sky-500">{totals.totalPropio}h</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {((totals.totalPropio / totals.totalBase) * 100).toFixed(1)}% del currículo base
            </p>
          </CardContent>
        </Card>
        <Card className="border shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Horas Laborales</p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#1e3a5f]">{totals.totalLabBase}h</span>
              <span className="text-lg text-muted-foreground">vs</span>
              <span className="text-2xl font-bold text-sky-500">{totals.totalLabPropio}h</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {((totals.totalLabPropio / totals.totalLabBase) * 100).toFixed(1)}% del currículo base
            </p>
          </CardContent>
        </Card>
        <Card className="border shadow-sm">
          <CardContent className="p-5">
            <p className="text-sm font-medium text-muted-foreground">Cantidad de Asignaturas</p>
            <div className="mt-2 flex items-baseline gap-3">
              <span className="text-2xl font-bold text-[#1e3a5f]">{totals.totalSubjectsBase}</span>
              <span className="text-lg text-muted-foreground">vs</span>
              <span className="text-2xl font-bold text-sky-500">{totals.totalSubjectsPropio}</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {totals.totalSubjectsBase + totals.totalSubjectsPropio} asignaturas en total
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Comparative Bar Chart */}
      <Card className="border shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <BarChart3 className="h-5 w-5 text-[#1e3a5f]" />
            Horas por Disciplina: Base vs Propio
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ComparativeBarChart data={comparativeData} />
        </CardContent>
      </Card>

      {/* Radar Chart */}
      <Card className="border shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Activity className="h-5 w-5 text-[#1e3a5f]" />
            Perfil de Distribución de Horas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RadarProfileChart data={comparativeData} />
        </CardContent>
      </Card>

      {/* Detailed Table */}
      <Card className="border shadow-sm">
        <CardHeader>
          <CardTitle className="text-lg">Tabla Comparativa Detallada</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Disciplina</TableHead>
                  <TableHead className="text-center">C. Base</TableHead>
                  <TableHead className="text-center">C. Propio</TableHead>
                  <TableHead className="text-center">Total</TableHead>
                  <TableHead className="text-center">%</TableHead>
                  <TableHead className="text-center">Diferencia</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparativeData.map((row, i) => {
                  const total = row.base + row.propio;
                  const diff = row.propio - row.base;
                  const pct = totals.totalGeneral > 0 ? ((total / totals.totalGeneral) * 100).toFixed(1) : '0';
                  return (
                    <TableRow key={i} className="hover:bg-muted/30 transition-colors">
                      <TableCell className="font-medium">{row.name}</TableCell>
                      <TableCell className="text-center">
                        {row.base > 0 ? (
                          <Badge variant="secondary" className="bg-[#1e3a5f]/10 text-[#1e3a5f]">
                            {row.base}h
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-center">
                        {row.propio > 0 ? (
                          <Badge variant="secondary" className="bg-sky-50 text-sky-600">
                            {row.propio}h
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </TableCell>
                      <TableCell className="text-center font-bold">{total}h</TableCell>
                      <TableCell className="text-center">{pct}%</TableCell>
                      <TableCell className="text-center">
                        {diff !== 0 ? (
                          <span className={diff > 0 ? 'text-emerald-600' : 'text-rose-600'}>
                            {diff > 0 ? '+' : ''}{diff}h
                          </span>
                        ) : (
                          <span className="text-muted-foreground">0h</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
                <TableRow className="bg-muted/30 font-bold">
                  <TableCell>TOTAL</TableCell>
                  <TableCell className="text-center">{totals.totalBase}h</TableCell>
                  <TableCell className="text-center">{totals.totalPropio}h</TableCell>
                  <TableCell className="text-center text-[#0ea5e9]">{totals.totalGeneral}h</TableCell>
                  <TableCell className="text-center">100%</TableCell>
                  <TableCell className="text-center text-emerald-600">
                    +{totals.totalPropio}h
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
