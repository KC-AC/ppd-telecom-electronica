'use client';

import { useCallback, useRef, useState } from 'react';

interface UsePrintOptions {
  /** Título del documento PDF */
  title?: string;
  /** Nombre del archivo PDF (sin extensión) */
  filename?: string;
  /** Orientación del PDF */
  orientation?: 'portrait' | 'landscape';
  /** Escala de captura (mayor = mejor calidad, más lento) */
  scale?: number;
}

export function usePrint(options: UsePrintOptions = {}) {
  const {
    title = 'PPD - Ingeniería en Telecomunicaciones y Electrónica',
    filename = 'ppd-informe',
    orientation = 'portrait',
    scale = 2,
  } = options;

  const [isGenerating, setIsGenerating] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handlePrint = useCallback(() => {
    if (!contentRef.current) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const content = contentRef.current.cloneNode(true) as HTMLElement;
    // Remove print-action buttons from cloned content
    content.querySelectorAll('[data-print-hide]').forEach(el => el.remove());

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <title>${title}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            color: #1a1a1a;
            line-height: 1.6;
            padding: 20px;
          }
          .print-header {
            text-align: center;
            margin-bottom: 24px;
            padding-bottom: 16px;
            border-bottom: 2px solid #1e3a5f;
          }
          .print-header h1 {
            font-size: 18px;
            color: #1e3a5f;
            margin-bottom: 4px;
          }
          .print-header p {
            font-size: 12px;
            color: #666;
          }
          .print-header .date {
            font-size: 10px;
            color: #999;
            margin-top: 4px;
          }
          table { width: 100%; border-collapse: collapse; }
          th, td { 
            border: 1px solid #ddd; 
            padding: 6px 10px; 
            text-align: left; 
            font-size: 11px; 
          }
          th { 
            background-color: #f5f5f5; 
            font-weight: 600; 
            text-align: center;
          }
          tr:nth-child(even) { background-color: #fafafa; }
          h2 { font-size: 15px; color: #1e3a5f; margin: 16px 0 8px; }
          h3 { font-size: 13px; color: #333; margin: 12px 0 6px; }
          .badge { 
            display: inline-block; 
            padding: 2px 8px; 
            border-radius: 10px; 
            font-size: 10px; 
            background: #e8f4f8; 
            color: #1e3a5f; 
          }
          .card { 
            border: 1px solid #e5e7eb; 
            border-radius: 8px; 
            padding: 12px; 
            margin-bottom: 12px;
            page-break-inside: avoid;
          }
          .grid { display: grid; gap: 12px; }
          .grid-2 { grid-template-columns: 1fr 1fr; }
          .grid-4 { grid-template-columns: repeat(4, 1fr); }
          .stat-card {
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 12px;
            text-align: center;
          }
          .stat-card .value { font-size: 22px; font-weight: 700; color: #1e3a5f; }
          .stat-card .label { font-size: 10px; color: #666; }
          .prose { font-size: 12px; line-height: 1.7; }
          .prose h3 { font-size: 13px; margin: 10px 0 4px; }
          .prose ul, .prose ol { padding-left: 20px; }
          .prose li { margin: 3px 0; }
          .prose p { margin: 6px 0; }
          svg { max-width: 100%; }
          .recharts-wrapper { max-width: 100%; }
          @media print {
            body { padding: 0; }
            .no-print { display: none !important; }
          }
        </style>
      </head>
      <body>
        <div class="print-header">
          <h1>${title}</h1>
          <p>Universidad de Oriente &mdash; Ingeniería en Telecomunicaciones y Electrónica</p>
          <p class="date">Generado: ${new Date().toLocaleDateString('es-CU', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
        </div>
        <div id="print-content"></div>
      </body>
      </html>
    `);

    const printContent = printWindow.document.getElementById('print-content');
    if (printContent) {
      printContent.innerHTML = content.innerHTML;
    }

    printWindow.document.close();

    // Wait for images and charts to render
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  }, [title]);

  const handleDownloadPDF = useCallback(async () => {
    if (!contentRef.current) return;
    setIsGenerating(true);

    try {
      const html2canvas = (await import('html2canvas-pro')).default;
      const { jsPDF } = await import('jspdf');

      // Clone content to remove action buttons
      const clone = contentRef.current.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('[data-print-hide]').forEach(el => el.remove());

      // Create off-screen container with white background
      const container = document.createElement('div');
      container.style.position = 'fixed';
      container.style.left = '-9999px';
      container.style.top = '0';
      container.style.width = contentRef.current.offsetWidth + 'px';
      container.style.background = 'white';
      container.style.padding = '20px';
      container.appendChild(clone);
      document.body.appendChild(container);

      // Add header
      const header = document.createElement('div');
      header.style.cssText = 'text-align:center;margin-bottom:20px;padding-bottom:12px;border-bottom:2px solid #1e3a5f;';
      header.innerHTML = `
        <div style="font-size:16px;font-weight:700;color:#1e3a5f;">${title}</div>
        <div style="font-size:11px;color:#666;margin-top:2px;">Universidad de Oriente — Ingeniería en Telecomunicaciones y Electrónica</div>
        <div style="font-size:9px;color:#999;margin-top:4px;">Generado: ${new Date().toLocaleDateString('es-CU', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</div>
      `;
      container.insertBefore(header, clone);

      const canvas = await html2canvas(container, {
        scale,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        windowWidth: container.scrollWidth,
      });

      document.body.removeChild(container);

      const imgData = canvas.toDataURL('image/png');
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      // Determine PDF dimensions
      const isLandscape = orientation === 'landscape';
      const pdfWidth = isLandscape ? 297 : 210;
      const pdfHeight = isLandscape ? 210 : 297;
      const margin = 10;
      const contentWidth = pdfWidth - (margin * 2);
      const contentHeight = pdfHeight - (margin * 2);

      const pdf = new jsPDF({
        orientation,
        unit: 'mm',
        format: 'a4',
      });

      // Scale image to fit page width
      const scaledWidth = contentWidth;
      const scaledHeight = (imgHeight * scaledWidth) / imgWidth;

      let heightLeft = scaledHeight;
      let position = margin;
      let page = 0;

      // Add first page
      pdf.addImage(imgData, 'PNG', margin, position, scaledWidth, scaledHeight);
      heightLeft -= contentHeight;

      // Add additional pages if needed
      while (heightLeft > 0) {
        page++;
        position = -(page * contentHeight);
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', margin, position, scaledWidth, scaledHeight);
        heightLeft -= contentHeight;
      }

      pdf.save(`${filename}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
    } finally {
      setIsGenerating(false);
    }
  }, [title, filename, orientation, scale]);

  return {
    contentRef,
    isGenerating,
    handlePrint,
    handleDownloadPDF,
  };
}
