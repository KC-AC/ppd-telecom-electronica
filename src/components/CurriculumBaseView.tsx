'use client';

import React, { useState } from 'react';
import DisciplineTable from './DisciplineTable';
import { usePPD } from '@/context/PPDContext';
import { Badge } from '@/components/ui/badge';

export default function CurriculumBaseView() {
  const { activeData, cursoTipo } = usePPD();
  const { baseDisciplines, headerInfo } = activeData;
  const totalHours = baseDisciplines.reduce((s, d) => s + d.totalHours, 0);
  const totalSubjects = baseDisciplines.reduce((s, d) => s + d.subjects.length, 0);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Currículo Base</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Plan de Estudio aprobado — {headerInfo.universidad}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className={cursoTipo === 'CD' ? 'bg-sky-50 text-sky-700' : 'bg-amber-50 text-amber-700'}>
            {cursoTipo}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {totalHours}h · {totalSubjects} asignaturas · {baseDisciplines.length} disciplinas
          </Badge>
        </div>
      </div>
      <DisciplineTable
        disciplines={baseDisciplines}
        type="base"
        title="Disciplinas del Currículo Base"
        showYear6={cursoTipo === 'CPE'}
      />
    </div>
  );
}
