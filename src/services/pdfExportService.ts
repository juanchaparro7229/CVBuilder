// @ts-ignore
import html2pdf from 'html2pdf.js';

export class PdfExportService {
  public static exportToPdf(elementId: string, fileName: string, pageSize: string = 'a4'): Promise<void> {
    const element = document.getElementById(elementId);
    if (!element) {
      alert('No se encontró la vista previa para exportar a PDF.');
      return Promise.reject('Element not found');
    }

    const format = pageSize === 'legal' ? 'legal' : 'a4';

    const opt = {
      margin:       [10, 10, 14, 10] as [number, number, number, number],
      filename:     `${fileName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true, logging: false },
      jsPDF:        { unit: 'mm', format: format, orientation: 'portrait' as const },
      pagebreak:    { mode: ['css', 'legacy'] }
    };

    return html2pdf().set(opt).from(element).save();
  }

  public static printPage(): void {
    window.print();
  }
}
