'use client';

import React from 'react';
import { ViewType, CursoTipo } from '@/types';
import { usePPD } from '@/context/PPDContext';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  BookOpen,
  BookMarked,
  BarChart3,
  Settings,
  GraduationCap,
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  Sun,
  MoonStar,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Badge } from '@/components/ui/badge';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  collapsed: boolean;
  onToggle: () => void;
}

export default function Sidebar({ activeView, onViewChange, collapsed, onToggle }: SidebarProps) {
  const { cursoTipo, setCursoTipo } = usePPD();

  const navItems: { id: ViewType; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Panel Principal', icon: <LayoutDashboard className="h-5 w-5" /> },
    { id: 'base', label: 'Currículo Base', icon: <BookOpen className="h-5 w-5" /> },
    { id: 'propio', label: 'Currículo Propio', icon: <BookMarked className="h-5 w-5" /> },
    { id: 'analisis', label: 'Análisis Comparativo', icon: <BarChart3 className="h-5 w-5" /> },
    { id: 'analisis-critico', label: 'Análisis Crítico IA', icon: <BrainCircuit className="h-5 w-5" /> },
    { id: 'gestion', label: 'Gestión', icon: <Settings className="h-5 w-5" /> },
  ];

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-[#1e3a5f]/20 bg-gradient-to-b from-[#0f2744] to-[#1a3550] text-white transition-all duration-300',
        collapsed ? 'w-[70px]' : 'w-[260px]'
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-sky-400 to-cyan-500">
          <GraduationCap className="h-6 w-6 text-white" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold leading-tight">PPD</h1>
            <p className="truncate text-[10px] text-sky-300">Telecomunicaciones</p>
          </div>
        )}
      </div>

      {/* Course Type Switcher */}
      <div className="border-b border-white/10 px-3 py-3">
        {!collapsed ? (
          <div className="flex gap-1 rounded-lg bg-white/5 p-1">
            <button
              onClick={() => setCursoTipo('CPE')}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition-all duration-200',
                cursoTipo === 'CPE'
                  ? 'bg-gradient-to-r from-amber-500/20 to-orange-500/10 text-amber-200 shadow-sm'
                  : 'text-white/50 hover:text-white'
              )}
            >
              <MoonStar className="h-3.5 w-3.5" />
              CPE
            </button>
            <button
              onClick={() => setCursoTipo('CD')}
              className={cn(
                'flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-2 text-xs font-medium transition-all duration-200',
                cursoTipo === 'CD'
                  ? 'bg-gradient-to-r from-sky-500/20 to-cyan-500/10 text-sky-200 shadow-sm'
                  : 'text-white/50 hover:text-white'
              )}
            >
              <Sun className="h-3.5 w-3.5" />
              CD
            </button>
          </div>
        ) : (
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <button
                onClick={() => setCursoTipo(cursoTipo === 'CPE' ? 'CD' : 'CPE')}
                className="flex w-full items-center justify-center rounded-md bg-white/5 py-2 text-xs font-bold transition-colors hover:bg-white/10"
              >
                {cursoTipo}
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">
              {cursoTipo === 'CPE' ? 'Curso para Trabajadores' : 'Curso Diurno'} — Click para cambiar
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => (
          <Tooltip key={item.id} delayDuration={0}>
            <TooltipTrigger asChild>
              <button
                onClick={() => onViewChange(item.id)}
                className={cn(
                  'group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  activeView === item.id
                    ? 'bg-gradient-to-r from-sky-500/20 to-cyan-500/10 text-sky-200 shadow-sm shadow-sky-500/10'
                    : 'text-white/60 hover:bg-white/5 hover:text-white'
                )}
              >
                <span
                  className={cn(
                    'shrink-0 transition-colors duration-200',
                    activeView === item.id ? 'text-sky-300' : 'text-white/50 group-hover:text-white/80'
                  )}
                >
                  {item.icon}
                </span>
                {!collapsed && <span className="truncate">{item.label}</span>}
                {activeView === item.id && !collapsed && item.id === 'analisis-critico' && (
                  <Badge variant="secondary" className="ml-auto bg-gradient-to-r from-violet-500 to-fuchsia-500 text-[9px] text-white border-0">
                    IA
                  </Badge>
                )}
                {activeView === item.id && !collapsed && item.id !== 'analisis-critico' && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full bg-sky-400" />
                )}
              </button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">{item.label}</TooltipContent>}
          </Tooltip>
        ))}
      </nav>

      {/* Footer info */}
      {!collapsed && (
        <div className="border-t border-white/10 px-4 py-3">
          <div className="rounded-lg bg-white/5 p-2.5">
            <p className="text-[10px] font-medium text-white/40 uppercase tracking-wider">Plan &quot;E&quot;</p>
            <p className="mt-0.5 text-[10px] text-white/60">Universidad de Oriente</p>
            <div className="mt-1.5 flex items-center gap-1.5">
              <div className={cn(
                'h-2 w-2 rounded-full',
                cursoTipo === 'CPE' ? 'bg-amber-400' : 'bg-sky-400'
              )} />
              <span className="text-[10px] text-white/70">
                {cursoTipo === 'CPE' ? 'Curso para Trabajadores' : 'Curso Diurno'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <div className="border-t border-white/10 p-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="w-full justify-center text-white/50 hover:bg-white/5 hover:text-white"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>
    </aside>
  );
}
