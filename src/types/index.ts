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

export type CurriculumType = 'base' | 'propio';

export type ViewType = 'dashboard' | 'base' | 'propio' | 'analisis' | 'gestion';
