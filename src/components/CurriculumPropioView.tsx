'use client';

import React from 'react';
import DisciplineTable from './DisciplineTable';
import { usePPD } from '@/context/PPDContext';
import { Badge } from '@/components/ui/badge';
import { usePrint } from '@/hooks/usePrint';
import PrintActions from '@/components/PrintActions';

export default function CurriculumPropioView() {
  const { activeData, cursoTipo } = usePPD();
  const { contentRef, isGenerating, handlePrint, handleDownloadPDF } = usePrint({
    title: `Currículo Propio — ${cursoTipo} — Plan del Proceso Docente`,
    filename: `ppd-curriculo-propio-${cursoTipo.toLowerCase()}`,
    orientation: 'landscape',
  });
  const { propioDisciplines, headerInfo } = activeData;
  const totalHours = propioDisciplines.reduce((s, d) => s + d.totalHours, 0);
  const totalSubjects = propioDisciplines.reduce((s, d) => s + d.subjects.length, 0);

  return (
    <div ref={contentRef} className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Currículo Propio</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Cursos propios del CES — {headerInfo.universidad}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <PrintActions onPrint={handlePrint} onDownloadPDF={handleDownloadPDF} isGenerating={isGenerating} />
          <Badge variant="secondary" className={cursoTipo === 'CD' ? 'bg-sky-50 text-sky-700' : 'bg-amber-50 text-amber-700'}>
            {cursoTipo}
          </Badge>
          <Badge variant="outline" className="text-xs">
            {totalHours}h · {totalSubjects} asignaturas
          </Badge>
        </div>
      </div>
      <DisciplineTable
        disciplines={propioDisciplines}
        type="propio"
        title="Disciplinas del Currículo Propio"
        showYear6={cursoTipo === 'CPE'}
      />
    </div>
  );
}
