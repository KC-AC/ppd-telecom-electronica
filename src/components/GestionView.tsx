'use client';

import React, { useState } from 'react';
import { Subject, Discipline, CurriculumType } from '@/types';
import { usePPD } from '@/context/PPDContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Plus,
  Pencil,
  Trash2,
  Download,
  Upload,
  RotateCcw,
  FolderPlus,
  FilePlus,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface SubjectFormProps {
  mode: 'add' | 'edit';
  type: CurriculumType;
  disciplineId?: string;
  subject?: Subject;
  onClose: () => void;
}

function SubjectForm({ mode, type, disciplineId: propDisciplineId, subject, onClose }: SubjectFormProps) {
  const { addSubject, updateSubject, addDiscipline, baseDisciplines, propioDisciplines } = usePPD();
  const { toast } = useToast();

  const disciplines = type === 'base' ? baseDisciplines : propioDisciplines;

  const [formData, setFormData] = useState({
    disciplineId: propDisciplineId || (disciplines.length > 0 ? disciplines[0].id : ''),
    code: subject?.code || '',
    name: subject?.name || '',
    totalHours: subject?.totalHours || 0,
    laboralHours: subject?.laboralHours || 0,
    practInvestHours: subject?.practInvestHours || 0,
    year1: subject?.year1 || 0,
    year2: subject?.year2 || 0,
    year3: subject?.year3 || 0,
    year4: subject?.year4 || 0,
    year5: subject?.year5 || 0,
    year6: subject?.year6 || 0,
  });

  const handleNumberChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: parseInt(value) || 0 }));
  };

  const handleSubmit = () => {
    if (!formData.disciplineId || !formData.name.trim()) {
      toast({ title: 'Error', description: 'Complete los campos requeridos', variant: 'destructive' });
      return;
    }

    if (mode === 'add') {
      addSubject(type, formData.disciplineId, {
        code: formData.code,
        name: formData.name,
        totalHours: formData.totalHours,
        laboralHours: formData.laboralHours,
        practInvestHours: formData.practInvestHours,
        year1: formData.year1,
        year2: formData.year2,
        year3: formData.year3,
        year4: formData.year4,
        year5: formData.year5,
        year6: formData.year6,
      });
      toast({ title: 'Asignatura añadida', description: `"${formData.name}" se añadió correctamente` });
    } else if (subject) {
      updateSubject(type, formData.disciplineId, subject.id, {
        code: formData.code,
        name: formData.name,
        totalHours: formData.totalHours,
        laboralHours: formData.laboralHours,
        practInvestHours: formData.practInvestHours,
        year1: formData.year1,
        year2: formData.year2,
        year3: formData.year3,
        year4: formData.year4,
        year5: formData.year5,
        year6: formData.year6,
      });
      toast({ title: 'Asignatura actualizada', description: `"${formData.name}" se actualizó correctamente` });
    }
    onClose();
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Disciplina</Label>
          <Select value={formData.disciplineId} onValueChange={v => setFormData(p => ({ ...p, disciplineId: v }))}>
            <SelectTrigger>
              <SelectValue placeholder="Seleccionar disciplina" />
            </SelectTrigger>
            <SelectContent>
              {disciplines.map(d => (
                <SelectItem key={d.id} value={d.id}>{d.code}. {d.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label>Código</Label>
          <Input value={formData.code} onChange={e => setFormData(p => ({ ...p, code: e.target.value }))} placeholder="Ej: 1.1" />
        </div>
      </div>
      <div className="space-y-2">
        <Label>Nombre *</Label>
        <Input value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} placeholder="Nombre de la asignatura" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="space-y-2">
          <Label>Total H.</Label>
          <Input type="number" value={formData.totalHours} onChange={e => handleNumberChange('totalHours', e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>H. Laboral</Label>
          <Input type="number" value={formData.laboralHours} onChange={e => handleNumberChange('laboralHours', e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>H. Práct/Invest</Label>
          <Input type="number" value={formData.practInvestHours} onChange={e => handleNumberChange('practInvestHours', e.target.value)} />
        </div>
      </div>
      <div>
        <Label className="text-sm font-medium">Distribución por Año</Label>
        <div className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {(['year1', 'year2', 'year3', 'year4', 'year5', 'year6'] as const).map((key, i) => (
            <div key={key} className="space-y-1">
              <Label className="text-xs text-muted-foreground">
                {['1er', '2do', '3er', '4to', '5to', 'Trans'][i]}
              </Label>
              <Input
                type="number"
                value={formData[key]}
                onChange={e => handleNumberChange(key, e.target.value)}
                className="text-center"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit} className="bg-[#1e3a5f] hover:bg-[#163050]">
          {mode === 'add' ? 'Añadir Asignatura' : 'Guardar Cambios'}
        </Button>
      </div>
    </div>
  );
}

interface AddDisciplineFormProps {
  type: CurriculumType;
  onClose: () => void;
}

function AddDisciplineForm({ type, onClose }: AddDisciplineFormProps) {
  const { addDiscipline } = usePPD();
  const { toast } = useToast();
  const [code, setCode] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = () => {
    if (!code.trim() || !name.trim()) {
      toast({ title: 'Error', description: 'Complete todos los campos', variant: 'destructive' });
      return;
    }
    addDiscipline(type, { code: code.trim(), name: name.trim(), totalHours: 0, laboralHours: 0 });
    toast({ title: 'Disciplina creada', description: `"${name}" se creó correctamente` });
    onClose();
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Código</Label>
        <Input value={code} onChange={e => setCode(e.target.value)} placeholder="Ej: 13" />
      </div>
      <div className="space-y-2">
        <Label>Nombre *</Label>
        <Input value={name} onChange={e => setName(e.target.value)} placeholder="Nombre de la disciplina" />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="outline" onClick={onClose}>Cancelar</Button>
        <Button onClick={handleSubmit} className="bg-[#1e3a5f] hover:bg-[#163050]">
          Crear Disciplina
        </Button>
      </div>
    </div>
  );
}

export default function GestionView() {
  const { baseDisciplines, propioDisciplines, deleteSubject, deleteDiscipline, exportData, importData, resetData } = usePPD();
  const { toast } = useToast();

  const [activeType, setActiveType] = useState<CurriculumType>('base');
  const [addSubjectOpen, setAddSubjectOpen] = useState(false);
  const [addDisciplineOpen, setAddDisciplineOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState<{ subject: Subject; type: CurriculumType; disciplineId: string } | null>(null);
  const [deletingItem, setDeletingItem] = useState<{ type: 'subject' | 'discipline'; id: string; disciplineId?: string; name: string; curriculumType: CurriculumType } | null>(null);

  const disciplines = activeType === 'base' ? baseDisciplines : propioDisciplines;

  const handleExport = () => {
    const json = exportData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ppd-data.json';
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: 'Exportación exitosa', description: 'Datos exportados como ppd-data.json' });
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const success = importData(text);
        if (success) {
          toast({ title: 'Importación exitosa', description: 'Datos importados correctamente' });
        } else {
          toast({ title: 'Error', description: 'Formato de archivo inválido', variant: 'destructive' });
        }
      } catch {
        toast({ title: 'Error', description: 'No se pudo leer el archivo', variant: 'destructive' });
      }
    };
    input.click();
  };

  const handleReset = () => {
    resetData();
    toast({ title: 'Datos restablecidos', description: 'Se han restaurado los datos originales' });
  };

  const handleDelete = () => {
    if (!deletingItem) return;
    if (deletingItem.type === 'subject' && deletingItem.disciplineId) {
      deleteSubject(deletingItem.curriculumType, deletingItem.disciplineId, deletingItem.id);
      toast({ title: 'Asignatura eliminada', description: `"${deletingItem.name}" se eliminó correctamente` });
    } else if (deletingItem.type === 'discipline') {
      deleteDiscipline(deletingItem.curriculumType, deletingItem.id);
      toast({ title: 'Disciplina eliminada', description: `"${deletingItem.name}" se eliminó correctamente` });
    }
    setDeletingItem(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Gestión del PPD</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Añadir, editar y eliminar disciplinas y asignaturas
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="mr-1 h-4 w-4" /> Exportar JSON
          </Button>
          <Button variant="outline" size="sm" onClick={handleImport}>
            <Upload className="mr-1 h-4 w-4" /> Importar JSON
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="mr-1 h-4 w-4" /> Restaurar
          </Button>
        </div>
      </div>

      {/* Type Selector */}
      <div className="flex gap-2">
        <Button
          variant={activeType === 'base' ? 'default' : 'outline'}
          onClick={() => setActiveType('base')}
          className={activeType === 'base' ? 'bg-[#1e3a5f] hover:bg-[#163050]' : ''}
        >
          Currículo Base
        </Button>
        <Button
          variant={activeType === 'propio' ? 'default' : 'outline'}
          onClick={() => setActiveType('propio')}
          className={activeType === 'propio' ? 'bg-[#0ea5e9] hover:bg-[#0891b2]' : ''}
        >
          Currículo Propio
        </Button>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Dialog open={addSubjectOpen} onOpenChange={setAddSubjectOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#1e3a5f] hover:bg-[#163050]">
              <FilePlus className="mr-2 h-4 w-4" /> Añadir Asignatura
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>Añadir Asignatura</DialogTitle>
              <DialogDescription>
                Añada una nueva asignatura al {activeType === 'base' ? 'Currículo Base' : 'Currículo Propio'}
              </DialogDescription>
            </DialogHeader>
            <SubjectForm mode="add" type={activeType} onClose={() => setAddSubjectOpen(false)} />
          </DialogContent>
        </Dialog>

        <Dialog open={addDisciplineOpen} onOpenChange={setAddDisciplineOpen}>
          <DialogTrigger asChild>
            <Button variant="outline">
              <FolderPlus className="mr-2 h-4 w-4" /> Añadir Disciplina
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Crear Disciplina</DialogTitle>
              <DialogDescription>
                Cree una nueva disciplina en el {activeType === 'base' ? 'Currículo Base' : 'Currículo Propio'}
              </DialogDescription>
            </DialogHeader>
            <AddDisciplineForm type={activeType} onClose={() => setAddDisciplineOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Disciplines and Subjects List */}
      <div className="space-y-4">
        {disciplines.map(discipline => (
          <Card key={discipline.id} className="border shadow-sm transition-shadow hover:shadow-md">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="border-[#1e3a5f] font-mono text-sm text-[#1e3a5f]">
                    {discipline.code}
                  </Badge>
                  <CardTitle className="text-base">{discipline.name}</CardTitle>
                  <span className="text-sm text-muted-foreground">
                    ({discipline.totalHours}h total, {discipline.laboralHours}h laboral)
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  onClick={() => setDeletingItem({
                    type: 'discipline',
                    id: discipline.id,
                    name: discipline.name,
                    curriculumType: activeType,
                  })}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {discipline.subjects.length === 0 ? (
                <p className="py-4 text-center text-sm text-muted-foreground">
                  No hay asignaturas en esta disciplina
                </p>
              ) : (
                <div className="space-y-2">
                  {discipline.subjects.map(subject => (
                    <div
                      key={subject.id}
                      className="flex items-center justify-between rounded-lg border p-3 transition-colors hover:bg-muted/30"
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant="secondary" className="font-mono text-xs">
                          {subject.code}
                        </Badge>
                        <div>
                          <p className="text-sm font-medium">{subject.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {subject.totalHours}h total · {subject.laboralHours}h laboral · {subject.practInvestHours}h práct/inv
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingSubject({ subject, type: activeType, disciplineId: discipline.id })}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => setDeletingItem({
                            type: 'subject',
                            id: subject.id,
                            disciplineId: discipline.id,
                            name: subject.name,
                            curriculumType: activeType,
                          })}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Subject Dialog */}
      <Dialog open={!!editingSubject} onOpenChange={() => setEditingSubject(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Asignatura</DialogTitle>
            <DialogDescription>Modifique los datos de la asignatura</DialogDescription>
          </DialogHeader>
          {editingSubject && (
            <SubjectForm
              mode="edit"
              type={editingSubject.type}
              disciplineId={editingSubject.disciplineId}
              subject={editingSubject.subject}
              onClose={() => setEditingSubject(null)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deletingItem} onOpenChange={() => setDeletingItem(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Está seguro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción eliminará {deletingItem?.type === 'discipline' ? 'la disciplina' : 'la asignatura'}{' '}
              <strong>&ldquo;{deletingItem?.name}&rdquo;</strong> y no se puede deshacer.
              {deletingItem?.type === 'discipline' && ' También se eliminarán todas sus asignaturas.'}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
