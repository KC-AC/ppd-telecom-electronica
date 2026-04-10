'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Discipline, Subject, CurriculumType } from '@/types';
import { curriculumBase, curriculumPropio } from '@/data/ppd-data';
import { v4 as uuidv4 } from 'uuid';

interface PPDContextType {
  baseDisciplines: Discipline[];
  propioDisciplines: Discipline[];
  addDiscipline: (type: CurriculumType, discipline: Omit<Discipline, 'id' | 'subjects'>) => void;
  addSubject: (type: CurriculumType, disciplineId: string, subject: Omit<Subject, 'id'>) => void;
  updateSubject: (type: CurriculumType, disciplineId: string, subjectId: string, updates: Partial<Subject>) => void;
  deleteSubject: (type: CurriculumType, disciplineId: string, subjectId: string) => void;
  deleteDiscipline: (type: CurriculumType, disciplineId: string) => void;
  updateDiscipline: (type: CurriculumType, disciplineId: string, updates: Partial<Discipline>) => void;
  exportData: () => string;
  importData: (json: string) => boolean;
  resetData: () => void;
}

const PPDContext = createContext<PPDContextType | undefined>(undefined);

export function PPDProvider({ children }: { children: ReactNode }) {
  const [baseDisciplines, setBaseDisciplines] = useState<Discipline[]>(curriculumBase);
  const [propioDisciplines, setPropioDisciplines] = useState<Discipline[]>(curriculumPropio);

  const addDiscipline = useCallback((type: CurriculumType, discipline: Omit<Discipline, 'id' | 'subjects'>) => {
    const newDiscipline: Discipline = { ...discipline, id: uuidv4(), subjects: [] };
    if (type === 'base') {
      setBaseDisciplines(prev => [...prev, newDiscipline]);
    } else {
      setPropioDisciplines(prev => [...prev, newDiscipline]);
    }
  }, []);

  const addSubject = useCallback((type: CurriculumType, disciplineId: string, subject: Omit<Subject, 'id'>) => {
    const newSubject: Subject = { ...subject, id: uuidv4() };
    const updater = (prev: Discipline[]) =>
      prev.map(d => {
        if (d.id === disciplineId) {
          return {
            ...d,
            subjects: [...d.subjects, newSubject],
            totalHours: d.totalHours + subject.totalHours,
            laboralHours: d.laboralHours + subject.laboralHours,
          };
        }
        return d;
      });
    if (type === 'base') {
      setBaseDisciplines(updater);
    } else {
      setPropioDisciplines(updater);
    }
  }, []);

  const updateSubject = useCallback((type: CurriculumType, disciplineId: string, subjectId: string, updates: Partial<Subject>) => {
    const updater = (prev: Discipline[]) =>
      prev.map(d => {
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
      });
    if (type === 'base') {
      setBaseDisciplines(updater);
    } else {
      setPropioDisciplines(updater);
    }
  }, []);

  const deleteSubject = useCallback((type: CurriculumType, disciplineId: string, subjectId: string) => {
    const updater = (prev: Discipline[]) =>
      prev.map(d => {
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
      });
    if (type === 'base') {
      setBaseDisciplines(updater);
    } else {
      setPropioDisciplines(updater);
    }
  }, []);

  const deleteDiscipline = useCallback((type: CurriculumType, disciplineId: string) => {
    if (type === 'base') {
      setBaseDisciplines(prev => prev.filter(d => d.id !== disciplineId));
    } else {
      setPropioDisciplines(prev => prev.filter(d => d.id !== disciplineId));
    }
  }, []);

  const updateDiscipline = useCallback((type: CurriculumType, disciplineId: string, updates: Partial<Discipline>) => {
    const updater = (prev: Discipline[]) =>
      prev.map(d => (d.id === disciplineId ? { ...d, ...updates } : d));
    if (type === 'base') {
      setBaseDisciplines(updater);
    } else {
      setPropioDisciplines(updater);
    }
  }, []);

  const exportData = useCallback(() => {
    return JSON.stringify({ base: baseDisciplines, propio: propioDisciplines }, null, 2);
  }, [baseDisciplines, propioDisciplines]);

  const importData = useCallback((json: string): boolean => {
    try {
      const data = JSON.parse(json);
      if (data.base && Array.isArray(data.base) && data.propio && Array.isArray(data.propio)) {
        setBaseDisciplines(data.base);
        setPropioDisciplines(data.propio);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  }, []);

  const resetData = useCallback(() => {
    setBaseDisciplines(curriculumBase);
    setPropioDisciplines(curriculumPropio);
  }, []);

  return (
    <PPDContext.Provider
      value={{
        baseDisciplines,
        propioDisciplines,
        addDiscipline,
        addSubject,
        updateSubject,
        deleteSubject,
        deleteDiscipline,
        updateDiscipline,
        exportData,
        importData,
        resetData,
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
