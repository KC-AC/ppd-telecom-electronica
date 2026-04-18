'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { Printer, FileDown, Loader2 } from 'lucide-react';

interface PrintActionsProps {
  onPrint: () => void;
  onDownloadPDF: () => void;
  isGenerating?: boolean;
  /** Alineación de los botones */
  align?: 'left' | 'right';
}

export default function PrintActions({ onPrint, onDownloadPDF, isGenerating = false, align = 'right' }: PrintActionsProps) {
  return (
    <TooltipProvider delayDuration={300}>
      <div
        data-print-hide
        className={`flex items-center gap-1.5 ${align === 'right' ? 'ml-auto' : ''}`}
      >
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              onClick={onPrint}
              className="gap-1.5 text-xs border-dashed hover:border-solid"
            >
              <Printer className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Imprimir</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Imprimir vista actual</p>
          </TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              onClick={onDownloadPDF}
              disabled={isGenerating}
              className="gap-1.5 text-xs border-dashed hover:border-solid"
            >
              {isGenerating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <FileDown className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {isGenerating ? 'Generando...' : 'Descargar PDF'}
              </span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Descargar como PDF</p>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}
