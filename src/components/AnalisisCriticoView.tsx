'use client';

import React, { useState, useMemo } from 'react';
import { usePPD } from '@/context/PPDContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { BrainCircuit, Loader2, Sparkles, AlertTriangle, CheckCircle2, Lightbulb, RefreshCw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { usePrint } from '@/hooks/usePrint';
import PrintActions from '@/components/PrintActions';

interface AnalysisResult {
  success: boolean;
  analysis?: string;
  error?: string;
}

type AnalysisFocus = 'general' | 'carga' | 'equilibrio' | 'coherencia' | 'comparativo';

const focusOptions: { value: AnalysisFocus; label: string; desc: string }[] = [
  { value: 'general', label: 'Análisis General', desc: 'Evaluación integral del PPD' },
  { value: 'carga', label: 'Distribución de Carga', desc: 'Análisis de carga horaria por disciplina y año' },
  { value: 'equilibrio', label: 'Equilibrio Curricular', desc: 'Ciencias básicas vs profesionales' },
  { value: 'coherencia', label: 'Coherencia Interna', desc: 'Secuencia lógica y prerequisitos' },
  { value: 'comparativo', label: 'Comparativo CPE vs CD', desc: 'Equivalencia y diferencias entre modalidades' },
];

export default function AnalisisCriticoView() {
  const { cpeData, cdData } = usePPD();
  const { contentRef, isGenerating, handlePrint, handleDownloadPDF } = usePrint({
    title: 'Análisis Crítico con IA — Plan del Proceso Docente',
    filename: 'ppd-analisis-critico',
  });
  const [focus, setFocus] = useState<AnalysisFocus>('general');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  const summaries = useMemo(() => {
    const buildSummary = (data: typeof cpeData, tipo: string) => {
      const base = data.baseDisciplines;
      const propio = data.propioDisciplines;
      const totalBase = base.reduce((s, d) => s + d.totalHours, 0);
      const totalPropio = propio.reduce((s, d) => s + d.totalHours, 0);
      const totalLab = base.reduce((s, d) => s + d.laboralHours, 0);

      const discList = base.map(d => `  - ${d.name}: ${d.totalHours}h (${d.subjects.length} asignaturas)`).join('\n');
      const propioList = propio.map(d => `  - ${d.name}: ${d.totalHours}h (${d.subjects.length} asignaturas)`).join('\n');

      const yearKeys = ['year1', 'year2', 'year3', 'year4', 'year5'] as const;
      const yearLabels = ['1er Año', '2do Año', '3er Año', '4to Año', '5to Año'];
      const yearDistribution = yearLabels.map((label, i) => {
        const h = base.reduce((s, d) => s + d.subjects.reduce((ss, sub) => ss + (sub[yearKeys[i]] || 0), 0), 0);
        return `${label}: ${h}h`;
      }).join(', ');

      return `${tipo} — Total Base: ${totalBase}h, Total Propio: ${totalPropio}h, Laborales: ${totalLab}h\nDisciplinas Base:\n${discList}\nDisciplinas Propio:\n${propioList}\nDistribución por año: ${yearDistribution}`;
    };

    return {
      cpe: buildSummary(cpeData, 'CPE (Curso para Trabajadores, 5.5 años)'),
      cd: buildSummary(cdData, 'CD (Curso Diurno, 5 años)'),
    };
  }, [cpeData, cdData]);

  const chartSummary = useMemo(() => {
    const yearKeys = ['year1', 'year2', 'year3', 'year4', 'year5'] as const;
    const yearLabels = ['1er Año', '2do Año', '3er Año', '4to Año', '5to Año'];
    const lines = ['Comparación por año:'];
    yearLabels.forEach((label, i) => {
      const cpeH = cpeData.baseDisciplines.reduce((s, d) => s + d.subjects.reduce((ss, sub) => ss + (sub[yearKeys[i]] || 0), 0), 0);
      const cdH = cdData.baseDisciplines.reduce((s, d) => s + d.subjects.reduce((ss, sub) => ss + (sub[yearKeys[i]] || 0), 0), 0);
      lines.push(`  ${label}: CPE=${cpeH}h, CD=${cdH}h, Diff=${cdH - cpeH}h`);
    });
    return lines.join('\n');
  }, [cpeData, cdData]);

  const handleAnalyze = async () => {
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const focusDesc = focusOptions.find(f => f.value === focus)?.desc || '';
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cpeSummary: summaries.cpe,
          cdSummary: summaries.cd,
          chartData: chartSummary,
          focus,
          focusDescription: focusDesc,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Error al generar el análisis');
      }
    } catch (err) {
      setError('Error de conexión con el servidor de análisis');
    } finally {
      setLoading(false);
    }
  };

  const selectedFocus = focusOptions.find(f => f.value === focus)!;

  return (
    <div ref={contentRef} className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <BrainCircuit className="h-7 w-7 text-violet-500" />
            Análisis Crítico con IA
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Analiza críticamente la correspondencia y coherencia del Plan de Estudios con la ayuda de inteligencia artificial
          </p>
        </div>
        <PrintActions onPrint={handlePrint} onDownloadPDF={handleDownloadPDF} isGenerating={isGenerating} />
      </div>

      {/* Configuration */}
      <Card className="border shadow-sm bg-gradient-to-r from-violet-50/50 to-fuchsia-50/50">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-5 w-5 text-violet-500" />
            Configuración del Análisis
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-2">
              <label className="text-sm font-medium">Enfoque del análisis</label>
              <Select value={focus} onValueChange={(v) => setFocus(v as AnalysisFocus)}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {focusOptions.map(opt => (
                    <SelectItem key={opt.value} value={opt.value}>
                      <div>
                        <span className="font-medium">{opt.label}</span>
                        <span className="ml-2 text-xs text-muted-foreground">— {opt.desc}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={handleAnalyze}
              disabled={loading}
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 text-white min-w-[200px]"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analizando...
                </>
              ) : (
                <>
                  <BrainCircuit className="mr-2 h-4 w-4" />
                  Generar Análisis
                </>
              )}
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
              CPE: {(cpeData.baseDisciplines.reduce((s, d) => s + d.totalHours, 0) + cpeData.propioDisciplines.reduce((s, d) => s + d.totalHours, 0)).toLocaleString()}h
            </Badge>
            <Badge variant="outline" className="bg-sky-50 text-sky-700 border-sky-200">
              CD: {(
                cdData.baseDisciplines.reduce((s, d) => s + d.totalHours, 0) +
                cdData.propioDisciplines.reduce((s, d) => s + d.totalHours, 0) +
                cdData.optativasElectivos.reduce((s, o) => s + o.totalHours, 0)
              ).toLocaleString()}h
            </Badge>
            <Badge variant="outline" className="bg-violet-50 text-violet-700 border-violet-200">
              {selectedFocus.label}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Error */}
      {error && (
        <Card className="border-destructive/50 bg-destructive/5">
          <CardContent className="flex items-start gap-3 pt-6">
            <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-destructive">Error en el análisis</p>
              <p className="mt-1 text-sm text-muted-foreground">{error}</p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Result */}
      {result?.analysis && (
        <Card className="border shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-base">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                Resultado del Análisis
              </CardTitle>
              <Button variant="outline" size="sm" onClick={handleAnalyze} disabled={loading}>
                <RefreshCw className={`mr-1 h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
                Regenerar
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none prose-headings:text-[#1e3a5f] prose-headings:font-bold prose-p:text-gray-700 prose-strong:text-gray-900 prose-li:text-gray-700">
              <ReactMarkdown>{result.analysis}</ReactMarkdown>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty state */}
      {!result && !error && !loading && (
        <Card className="border-dashed border-2 border-muted">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="rounded-full bg-violet-100 p-4 mb-4">
              <BrainCircuit className="h-8 w-8 text-violet-500" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Análisis IA Listo</h3>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              Seleccione un enfoque de análisis y haga clic en &quot;Generar Análisis&quot; para obtener una evaluación crítica
              del Plan del Proceso Docente basada en inteligencia artificial.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 max-w-lg">
              {[
                { icon: <CheckCircle2 className="h-4 w-4" />, text: 'Distribución de carga' },
                { icon: <Lightbulb className="h-4 w-4" />, text: 'Recomendaciones' },
                { icon: <Sparkles className="h-4 w-4" />, text: 'Coherencia curricular' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                  {item.icon}
                  {item.text}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
