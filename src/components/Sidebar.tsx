'use client';

import React from 'react';
import { ViewType } from '@/types';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  BookOpen,
  BookMarked,
  BarChart3,
  Settings,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface SidebarProps {
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  collapsed: boolean;
  onToggle: () => void;
}

const navItems: { id: ViewType; label: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Panel Principal', icon: <LayoutDashboard className="h-5 w-5" /> },
  { id: 'base', label: 'Currículo Base', icon: <BookOpen className="h-5 w-5" /> },
  { id: 'propio', label: 'Currículo Propio', icon: <BookMarked className="h-5 w-5" /> },
  { id: 'analisis', label: 'Análisis Comparativo', icon: <BarChart3 className="h-5 w-5" /> },
  { id: 'gestion', label: 'Gestión', icon: <Settings className="h-5 w-5" /> },
];

export default function Sidebar({ activeView, onViewChange, collapsed, onToggle }: SidebarProps) {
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
                {activeView === item.id && !collapsed && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full bg-sky-400" />
                )}
              </button>
            </TooltipTrigger>
            {collapsed && <TooltipContent side="right">{item.label}</TooltipContent>}
          </Tooltip>
        ))}
      </nav>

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
