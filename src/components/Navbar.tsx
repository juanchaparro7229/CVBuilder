import React from 'react';
import type { CVData } from '../domain/models/cv';
import { 
  FileText, 
  Download, 
  Upload, 
  Layout, 
  Sparkles, 
  CheckCircle2,
  Code2,
  RefreshCw
} from 'lucide-react';

interface NavbarProps {
  currentCV: CVData;
  presets: CVData[];
  onSelectPreset: (preset: CVData) => void;
  onReloadPreset: () => void;
  onExportJson: () => void;
  onImportJson: (jsonString: string) => void;
  onExportPdf: () => void;
  onOpenTemplates: () => void;
  onOpenJsonEditor: () => void;
  atsScore: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCV,
  presets,
  onSelectPreset,
  onReloadPreset,
  onExportJson,
  onImportJson,
  onExportPdf,
  onOpenTemplates,
  onOpenJsonEditor,
  atsScore,
}) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        onImportJson(content);
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getScoreBadgeColor = (score: number) => {
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <header className="app-navbar">
      <div className="navbar-left">
        <div className="brand-logo">
          <FileText className="brand-icon" />
          <span className="brand-title">CV ATS Pro</span>
          <span className="brand-badge">Layered Architect</span>
        </div>

        {/* Preset Selector Dropdown */}
        <div className="preset-selector">
          <label htmlFor="preset-select">JSON Presets:</label>
          <select
            id="preset-select"
            value={currentCV.id}
            onChange={(e) => {
              const selected = presets.find((p) => p.id === e.target.value);
              if (selected) onSelectPreset(selected);
            }}
          >
            {presets.map((p) => (
              <option key={p.id} value={p.id}>
                📁 {p.title}
              </option>
            ))}
          </select>

          <button
            className="btn-icon-sm"
            onClick={onReloadPreset}
            title="Recargar datos del archivo JSON en disco"
            style={{ marginLeft: '4px' }}
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      <div className="navbar-right">
        {/* ATS Score Indicator */}
        <div className="ats-mini-score" style={{ borderColor: getScoreBadgeColor(atsScore) }}>
          <Sparkles size={16} color={getScoreBadgeColor(atsScore)} />
          <span>ATS Match: <strong>{atsScore}%</strong></span>
        </div>

        {/* Template Gallery Button */}
        <button className="btn btn-secondary" onClick={onOpenTemplates}>
          <Layout size={16} />
          <span>Plantillas ({currentCV.selectedTemplateId})</span>
        </button>

        {/* Raw JSON Inspector / Editor */}
        <button className="btn btn-secondary" onClick={onOpenJsonEditor}>
          <Code2 size={16} />
          <span>Ver / Editar JSON</span>
        </button>

        {/* Import JSON file */}
        <button className="btn btn-secondary" onClick={() => fileInputRef.current?.click()}>
          <Upload size={16} />
          <span>Cargar JSON</span>
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          accept=".json"
          style={{ display: 'none' }}
        />

        {/* Save/Export JSON */}
        <button className="btn btn-secondary" onClick={onExportJson} title="Guardar JSON en el proyecto / descargas">
          <Download size={16} />
          <span>Guardar JSON</span>
        </button>

        {/* Export PDF */}
        <button className="btn btn-primary" onClick={onExportPdf}>
          <CheckCircle2 size={16} />
          <span>Exportar a PDF</span>
        </button>
      </div>
    </header>
  );
};
