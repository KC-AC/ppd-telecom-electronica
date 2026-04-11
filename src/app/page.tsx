'use client';

import React, { useState } from 'react';
import { ViewType } from '@/types';
import { PPDProvider } from '@/context/PPDContext';
import Sidebar from '@/components/Sidebar';
import DashboardView from '@/components/DashboardView';
import CurriculumBaseView from '@/components/CurriculumBaseView';
import CurriculumPropioView from '@/components/CurriculumPropioView';
import AnalisisView from '@/components/AnalisisView';
import AnalisisCriticoView from '@/components/AnalisisCriticoView';
import GestionView from '@/components/GestionView';
import { cn } from '@/lib/utils';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';

function AppContent() {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleViewChange = (view: ViewType) => {
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'base':
        return <CurriculumBaseView />;
      case 'propio':
        return <CurriculumPropioView />;
      case 'analisis':
        return <AnalisisView />;
      case 'analisis-critico':
        return <AnalisisCriticoView />;
      case 'gestion':
        return <GestionView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <div className="fixed top-0 left-0 right-0 z-30 flex items-center gap-3 border-b bg-white px-4 py-3 md:hidden">
        <Button variant="ghost" size="sm" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          <Menu className="h-5 w-5" />
        </Button>
        <span className="text-sm font-semibold text-[#1e3a5f]">PPD — Telecomunicaciones</span>
      </div>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-40 md:block',
          mobileMenuOpen ? 'block' : 'hidden'
        )}
      >
        <Sidebar
          activeView={activeView}
          onViewChange={handleViewChange}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Main Content */}
      <main
        className={cn(
          'min-h-screen transition-all duration-300 pt-14 md:pt-0',
          sidebarCollapsed ? 'md:ml-[70px]' : 'md:ml-[260px]'
        )}
      >
        <div className="mx-auto max-w-[1400px] p-4 sm:p-6 lg:p-8">
          {renderView()}
        </div>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <PPDProvider>
      <AppContent />
    </PPDProvider>
  );
}
