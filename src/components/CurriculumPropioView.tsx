'use client';

import React from 'react';
import DisciplineTable from './DisciplineTable';
import { usePPD } from '@/context/PPDContext';

export default function CurriculumPropioView() {
  const { propioDisciplines } = usePPD();

  const totalPropio = propioDisciplines.reduce((s, d) => s + d.totalHours, 0);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Currículo Propio</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Cursos propios del Centro de Estudios Superiores (CES) — Total: {totalPropio} horas
        </p>
      </div>
      <DisciplineTable
        disciplines={propioDisciplines}
        type="propio"
        title="Disciplinas del Currículo Propio"
      />
    </div>
  );
}
