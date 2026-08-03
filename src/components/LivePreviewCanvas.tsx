import React from 'react';
import type { CVData } from '../domain/models/cv';
import { getTemplateById } from '../templates/TemplateRegistry';
import { ZoomIn, ZoomOut, Maximize2, FileCheck } from 'lucide-react';

interface LivePreviewCanvasProps {
  cvData: CVData;
}

export const LivePreviewCanvas: React.FC<LivePreviewCanvasProps> = ({ cvData }) => {
  const [zoomLevel, setZoomLevel] = React.useState<number>(85); // % percentage

  const selectedTemplate = getTemplateById(cvData.selectedTemplateId);
  const TemplateComponent = selectedTemplate.component;

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(130, prev + 10));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(50, prev - 10));
  const handleResetZoom = () => setZoomLevel(85);

  const pageSize = cvData.styleOptions.pageSize || 'continuous';
  const frameMinHeight = pageSize === 'legal' ? '356mm' : pageSize === 'a4' ? '297mm' : 'auto';

  return (
    <div className="preview-canvas-wrapper">
      {/* Canvas Toolbar */}
      <div className="canvas-toolbar">
        <div className="template-info-pill">
          <FileCheck size={14} />
          <span>Plantilla activa: <strong>{selectedTemplate.name}</strong> ({pageSize.toUpperCase()})</span>
        </div>

        <div className="zoom-controls">
          <button className="btn-icon-sm" onClick={handleZoomOut} title="Reducir zoom">
            <ZoomOut size={14} />
          </button>
          <span className="zoom-value">{zoomLevel}%</span>
          <button className="btn-icon-sm" onClick={handleZoomIn} title="Aumentar zoom">
            <ZoomIn size={14} />
          </button>
          <button className="btn-icon-sm" onClick={handleResetZoom} title="Restablecer tamaño">
            <Maximize2 size={14} />
          </button>
        </div>
      </div>

      {/* Scaled Paper Container */}
      <div className="canvas-scroll-area">
        <div
          className="a4-page-frame"
          style={{
            transform: `scale(${zoomLevel / 100})`,
            transformOrigin: 'top center',
            minHeight: frameMinHeight,
            height: pageSize === 'continuous' ? 'auto' : undefined,
          }}
        >
          {/* Target Element ID for html2pdf export */}
          <div id="cv-print-canvas" className="cv-print-area">
            <TemplateComponent data={cvData} />
          </div>
        </div>
      </div>
    </div>
  );
};
