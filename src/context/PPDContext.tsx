'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Discipline, Subject, CurriculumType, CursoTipo, OptativaElectivo } from '@/types';
import { curriculumBase as cpeBase, curriculumPropio as cpePropio, headerInfo as cpeHeader } from '@/data/ppd-data';
import { cdCurriculumBase, cdCurriculumPropio, cdOptativasElectivos, cdHeaderInfo } from '@/data/cd-data';
import { v4 as uuidv4 } from 'uuid';

interface CursoData {
  headerInfo: typeof cpeHeader;
  baseDisciplines: Discipline[];
  propioDisciplines: Discipline[];
  optativasElectivos: OptativaElectivo[];
}

interface PPDContextType {
  cursoTipo: CursoTipo;
  setCursoTipo: (tipo: CursoTipo) => void;
  cpeData: CursoData;
  cdData: CursoData;
  activeData: CursoData;
  addDiscipline: (tipo: CursoTipo, type: CurriculumType, discipline: Omit<Discipline, 'id' | 'subjects'>) => void;
  addSubject: (tipo: CursoTipo, type: CurriculumType, disciplineId: string, subject: Omit<Subject, 'id'>) => void;
  updateSubject: (tipo: CursoTipo, type: CurriculumType, disciplineId: string, subjectId: string, updates: Partial<Subject>) => void;
  deleteSubject: (tipo: CursoTipo, type: CurriculumType, disciplineId: string, subjectId: string) => void;
  deleteDiscipline: (tipo: CursoTipo, type: CurriculumType, disciplineId: string) => void;
  updateDiscipline: (tipo: CursoTipo, type: CurriculumType, disciplineId: string, updates: Partial<Discipline>) => void;
  exportData: (tipo: CursoTipo) => string;
  importData: (tipo: CursoTipo, json: string) => boolean;
  resetData: (tipo: CursoTipo) => void;
  resetAllData: () => void;
}

const PPDContext = createContext<PPDContextType | undefined>(undefined);

function createInitialCursoData(tipo: CursoTipo): CursoData {
  if (tipo === 'CPE') {
    return {
      headerInfo: cpeHeader,
      baseDisciplines: JSON.parse(JSON.stringify(cpeBase)),
      propioDisciplines: JSON.parse(JSON.stringify(cpePropio)),
      optativasElectivos: [],
    };
  }
  return {
    headerInfo: cdHeaderInfo,
    baseDisciplines: JSON.parse(JSON.stringify(cdCurriculumBase)),
    propioDisciplines: JSON.parse(JSON.stringify(cdCurriculumPropio)),
    optativasElectivos: JSON.parse(JSON.stringify(cdOptativasElectivos)),
  };
}

export function PPDProvider({ children }: { children: ReactNode }) {
  const [cursoTipo, setCursoTipo] = useState<CursoTipo>('CPE');
  const [cpeData, setCPEData] = useState<CursoData>(createInitialCursoData('CPE'));
  const [cdDataState, setCDData] = useState<CursoData>(createInitialCursoData('CD'));

  const activeData = cursoTipo === 'CPE' ? cpeData : cdDataState;

  const getUpdater = useCallback((tipo: CursoTipo) => {
    if (tipo === 'CPE') return setCPEData;
    return setCDData;
  }, []);

  const getCursoData = useCallback((tipo: CursoTipo) => {
    if (tipo === 'CPE') return cpeData;
    return cdDataState;
  }, [cpeData, cdDataState]);

  const addDiscipline = useCallback((tipo: CursoTipo, type: CurriculumType, discipline: Omit<Discipline, 'id' | 'subjects'>) => {
    const newDiscipline: Discipline = { ...discipline, id: uuidv4(), subjects: [] };
    const setter = getUpdater(tipo);
    setter(prev => ({
      ...prev,
      [type === 'base' ? 'baseDisciplines' : 'propioDisciplines']: [...prev[type === 'base' ? 'baseDisciplines' : 'propioDisciplines'], newDiscipline],
    }));
  }, [getUpdater]);

  const addSubject = useCallback((tipo: CursoTipo, type: CurriculumType, disciplineId: string, subject: Omit<Subject, 'id'>) => {
    const newSubject: Subject = { ...subject, id: uuidv4() };
    const key = type === 'base' ? 'baseDisciplines' : 'propioDisciplines' as const;
    const setter = getUpdater(tipo);
    setter(prev => ({
      ...prev,
      [key]: prev[key].map(d => {
        if (d.id === disciplineId) {
          return {
            ...d,
            subjects: [...d.subjects, newSubject],
            totalHours: d.totalHours + subject.totalHours,
            laboralHours: d.laboralHours + subject.laboralHours,
          };
        }
        return d;
      }),
    }));
  }, [getUpdater]);

  const updateSubject = useCallback((tipo: CursoTipo, type: CurriculumType, disciplineId: string, subjectId: string, updates: Partial<Subject>) => {
    const key = type === 'base' ? 'baseDisciplines' : 'propioDisciplines' as const;
    const setter = getUpdater(tipo);
    setter(prev => ({
      ...prev,
      [key]: prev[key].map(d => {
        if (d.id === disciplineId) {
          const oldSubject = d.subjects.find(s => s.id === subjectId);
          const newSubjects = d.subjects.map(s => (s.id === subjectId ? { ...s, ...updates } : s));
          let totalHours = d.totalHours;
          let laboralHours = d.laboralHours;
          if (oldSubject && updates.totalHours !== undefined) {
            totalHours = totalHours - oldSubject.totalHours + updates.totalHours;
          }
          if (oldSubject && updates.laboralHours !== undefined) {
            laboralHours = laboralHours - oldSubject.laboralHours + updates.laboralHours;
          }
          return { ...d, subjects: newSubjects, totalHours, laboralHours };
        }
        return d;
      }),
    }));
  }, [getUpdater]);

  const deleteSubject = useCallback((tipo: CursoTipo, type: CurriculumType, disciplineId: string, subjectId: string) => {
    const key = type === 'base' ? 'baseDisciplines' : 'propioDisciplines' as const;
    const setter = getUpdater(tipo);
    setter(prev => ({
      ...prev,
      [key]: prev[key].map(d => {
        if (d.id === disciplineId) {
          const subject = d.subjects.find(s => s.id === subjectId);
          return {
            ...d,
            subjects: d.subjects.filter(s => s.id !== subjectId),
            totalHours: subject ? d.totalHours - subject.totalHours : d.totalHours,
            laboralHours: subject ? d.laboralHours - subject.laboralHours : d.laboralHours,
          };
        }
        return d;
      }),
    }));
  }, [getUpdater]);

  const deleteDiscipline = useCallback((tipo: CursoTipo, type: CurriculumType, disciplineId: string) => {
    const key = type === 'base' ? 'baseDisciplines' : 'propioDisciplines' as const;
    const setter = getUpdater(tipo);
    setter(prev => ({
      ...prev,
      [key]: prev[key].filter(d => d.id !== disciplineId),
    }));
  }, [getUpdater]);

  const updateDiscipline = useCallback((tipo: CursoTipo, type: CurriculumType, disciplineId: string, updates: Partial<Discipline>) => {
    const key = type === 'base' ? 'baseDisciplines' : 'propioDisciplines' as const;
    const setter = getUpdater(tipo);
    setter(prev => ({
      ...prev,
      [key]: prev[key].map(d => (d.id === disciplineId ? { ...d, ...updates } : d)),
    }));
  }, [getUpdater]);

  const exportData = useCallback((tipo: CursoTipo) => {
    const data = getCursoData(tipo);
    return JSON.stringify({ tipo, base: data.baseDisciplines, propio: data.propioDisciplines, optativas: data.optativasElectivos }, null, 2);
  }, [getCursoData]);

  const importData = useCallback((tipo: CursoTipo, json: string): boolean => {
    try {
      const data = JSON.parse(json);
      if (data.base && Array.isArray(data.base) && data.propio && Array.isArray(data.propio)) {
        const setter = getUpdater(tipo);
        setter(prev => ({
          ...prev,
          baseDisciplines: data.base,
          propioDisciplines: data.propio,
          optativasElectivos: data.optativas || prev.optativasElectivos,
        }));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, [getUpdater]);

  const resetData = useCallback((tipo: CursoTipo) => {
    const initial = createInitialCursoData(tipo);
    const setter = getUpdater(tipo);
    setter(initial);
  }, [getUpdater]);

  const resetAllData = useCallback(() => {
    setCPEData(createInitialCursoData('CPE'));
    setCDData(createInitialCursoData('CD'));
  }, []);

  return (
    <PPDContext.Provider
      value={{
        cursoTipo,
        setCursoTipo,
        cpeData,
        cdData: cdDataState,
        activeData,
        addDiscipline,
        addSubject,
        updateSubject,
        deleteSubject,
        deleteDiscipline,
        updateDiscipline,
        exportData,
        importData,
        resetData,
        resetAllData,
      }}
    >
      {children}
    </PPDContext.Provider>
  );
}

export function usePPD() {
  const context = useContext(PPDContext);
  if (!context) {
    throw new Error('usePPD must be used within a PPDProvider');
  }
  return context;
}
