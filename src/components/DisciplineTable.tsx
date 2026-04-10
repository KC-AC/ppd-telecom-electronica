'use client';

import React, { useState, useMemo } from 'react';
import { Discipline, Subject, CurriculumType } from '@/types';
import { usePPD } from '@/context/PPDContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { ChevronDown, ChevronRight, Search, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DisciplineTableProps {
  disciplines: Discipline[];
  type: CurriculumType;
  title: string;
}

export default function DisciplineTable({ disciplines, type, title }: DisciplineTableProps) {
  const { deleteSubject, deleteDiscipline } = usePPD();
  const [search, setSearch] = useState('');
  const [yearFilter, setYearFilter] = useState<string>('all');
  const [expandedDisciplines, setExpandedDisciplines] = useState<Set<string>>(new Set());

  const toggleDiscipline = (id: string) => {
    setExpandedDisciplines(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    setExpandedDisciplines(new Set(disciplines.map(d => d.id)));
  };

  const collapseAll = () => {
    setExpandedDisciplines(new Set());
  };

  const filteredDisciplines = useMemo(() => {
    return disciplines.map(d => {
      let filteredSubjects = d.subjects;

      if (search) {
        const q = search.toLowerCase();
        filteredSubjects = filteredSubjects.filter(s =>
          s.name.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
        );
      }

      if (yearFilter !== 'all') {
        const yearKey = `year${yearFilter}` as keyof Subject;
        filteredSubjects = filteredSubjects.filter(s => (s[yearKey] as number) > 0);
      }

      return { ...d, subjects: filteredSubjects };
    }).filter(d => d.subjects.length > 0);
  }, [disciplines, search, yearFilter]);

  const totals = useMemo(() => {
    const totalHours = filteredDisciplines.reduce((s, d) => s + d.totalHours, 0);
    const totalLab = filteredDisciplines.reduce((s, d) => s + d.laboralHours, 0);
    const totalSubjects = filteredDisciplines.reduce((s, d) => s + d.subjects.length, 0);
    const yearTotals = [0, 0, 0, 0, 0, 0];
    filteredDisciplines.forEach(d => {
      d.subjects.forEach(s => {
        yearTotals[0] += s.year1;
        yearTotals[1] += s.year2;
        yearTotals[2] += s.year3;
        yearTotals[3] += s.year4;
        yearTotals[4] += s.year5;
        yearTotals[5] += s.year6;
      });
    });
    return { totalHours, totalLab, totalSubjects, yearTotals };
  }, [filteredDisciplines]);

  return (
    <Card className="border shadow-sm">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        {/* Search & Filter */}
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar asignatura..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por año" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los años</SelectItem>
                <SelectItem value="1">1er Año</SelectItem>
                <SelectItem value="2">2do Año</SelectItem>
                <SelectItem value="3">3er Año</SelectItem>
                <SelectItem value="4">4to Año</SelectItem>
                <SelectItem value="5">5to Año</SelectItem>
                <SelectItem value="6">Transición</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" onClick={expandAll}>
              Expandir
            </Button>
            <Button variant="outline" size="sm" onClick={collapseAll}>
              Colapsar
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-[40px]" />
                <TableHead className="min-w-[60px]">Código</TableHead>
                <TableHead className="min-w-[250px]">Nombre</TableHead>
                <TableHead className="text-center">Total H.</TableHead>
                <TableHead className="text-center">H. Laboral</TableHead>
                <TableHead className="text-center">1er Año</TableHead>
                <TableHead className="text-center">2do Año</TableHead>
                <TableHead className="text-center">3er Año</TableHead>
                <TableHead className="text-center">4to Año</TableHead>
                <TableHead className="text-center">5to Año</TableHead>
                <TableHead className="text-center">Transición</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDisciplines.map(discipline => (
                <Collapsible
                  key={discipline.id}
                  open={expandedDisciplines.has(discipline.id)}
                  onOpenChange={() => toggleDiscipline(discipline.id)}
                >
                  {/* Discipline Row */}
                  <TableRow className="bg-gradient-to-r from-muted/30 to-transparent hover:from-muted/50 font-medium">
                    <TableCell className="p-0">
                      <CollapsibleTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-full w-full p-2">
                          {expandedDisciplines.has(discipline.id) ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </Button>
                      </CollapsibleTrigger>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono text-xs">
                        {discipline.code}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold">{discipline.name}</TableCell>
                    <TableCell className="text-center font-bold">{discipline.totalHours}</TableCell>
                    <TableCell className="text-center">{discipline.laboralHours}</TableCell>
                    <TableCell colSpan={6} />
                  </TableRow>
                  {/* Subjects */}
                  <CollapsibleContent>
                    {discipline.subjects.map(subject => (
                      <TableRow key={subject.id} className="bg-muted/10 hover:bg-muted/30">
                        <TableCell />
                        <TableCell className="font-mono text-xs text-muted-foreground">
                          {subject.code}
                        </TableCell>
                        <TableCell className="pl-6">{subject.name}</TableCell>
                        <TableCell className="text-center">{subject.totalHours}</TableCell>
                        <TableCell className="text-center">{subject.laboralHours}</TableCell>
                        <TableCell className="text-center">
                          {subject.year1 > 0 && (
                            <Badge variant="secondary" className="bg-sky-100 text-sky-800 text-xs">
                              {subject.year1}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {subject.year2 > 0 && (
                            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 text-xs">
                              {subject.year2}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {subject.year3 > 0 && (
                            <Badge variant="secondary" className="bg-amber-100 text-amber-800 text-xs">
                              {subject.year3}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {subject.year4 > 0 && (
                            <Badge variant="secondary" className="bg-violet-100 text-violet-800 text-xs">
                              {subject.year4}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {subject.year5 > 0 && (
                            <Badge variant="secondary" className="bg-rose-100 text-rose-800 text-xs">
                              {subject.year5}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center">
                          {subject.year6 > 0 && (
                            <Badge variant="secondary" className="bg-orange-100 text-orange-800 text-xs">
                              {subject.year6}
                            </Badge>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </CollapsibleContent>
                </Collapsible>
              ))}
              {/* Totals Row */}
              <TableRow className="bg-gradient-to-r from-[#1e3a5f]/10 to-[#0ea5e9]/5 font-bold">
                <TableCell />
                <TableCell />
                <TableCell>TOTAL ({totals.totalSubjects} asignaturas)</TableCell>
                <TableCell className="text-center text-[#1e3a5f]">{totals.totalHours}</TableCell>
                <TableCell className="text-center">{totals.totalLab}</TableCell>
                {totals.yearTotals.map((h, i) => (
                  <TableCell key={i} className="text-center">{h}</TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
