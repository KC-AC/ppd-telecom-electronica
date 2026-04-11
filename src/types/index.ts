export interface Subject {
  id: string;
  code: string;
  name: string;
  totalHours: number;
  laboralHours: number;
  practInvestHours: number;
  year1: number;
  year2: number;
  year3: number;
  year4: number;
  year5: number;
  year6: number;
}

export interface Discipline {
  id: string;
  code: string;
  name: string;
  totalHours: number;
  laboralHours: number;
  subjects: Subject[];
}

export interface OptativaElectivo {
  id: string;
  code: string;
  name: string;
  totalHours: number;
  year1: number;
  year2: number;
  year3: number;
  year4: number;
  year5: number;
}

export type CurriculumType = 'base' | 'propio';
export type CursoTipo = 'CPE' | 'CD';
export type ViewType = 'dashboard' | 'base' | 'propio' | 'analisis' | 'analisis-critico' | 'gestion';

export interface PPDData {
  headerInfo: {
    universidad: string;
    carrera: string;
    calificacion: string;
    tipoCurso: CursoTipo;
    duracion: string;
    plan: string;
    aprobadoPor: string;
  };
  curriculumBase: Discipline[];
  curriculumPropio: Discipline[];
  optativasElectivos?: OptativaElectivo[];
  totalHorasBase: number;
  totalHorasPropio: number;
  totalHorasOptativas?: number;
}
