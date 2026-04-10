'use client';

import React, { useState } from 'react';
import DisciplineTable from './DisciplineTable';
import { usePPD } from '@/context/PPDContext';

export default function CurriculumBaseView() {
  const { baseDisciplines } = usePPD();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Currículo Base</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Plan de Estudio aprobado para la carrera de Ingeniería en Telecomunicaciones y Electrónica
        </p>
      </div>
      <DisciplineTable
        disciplines={baseDisciplines}
        type="base"
        title="Disciplinas del Currículo Base"
      />
    </div>
  );
}
