import React from 'react';
import type { CVData } from '../domain/models/cv';
import { TEMPLATES_REGISTRY } from '../templates/TemplateRegistry';
import { X, Check, Palette, Type, Sliders } from 'lucide-react';

interface TemplateGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  cvData: CVData;
  onUpdateCV: (updated: CVData) => void;
}

const PALETTES = [
  { name: 'Azul Real', primary: '#2563eb', secondary: '#1e293b' },
  { name: 'Verde Esmeralda', primary: '#16a34a', secondary: '#334155' },
  { name: 'Teal Creativo', primary: '#0d9488', secondary: '#0f766e' },
  { name: 'Azul Ejecutivo', primary: '#1e3a8a', secondary: '#475569' },
  { name: 'Púrpura Moderno', primary: '#7c3aed', secondary: '#334155' },
  { name: 'Grafito Minimal', primary: '#334155', secondary: '#64748b' },
];

const FONTS = [
  { label: 'Inter (Modern Sans)', value: 'Inter, sans-serif' },
  { label: 'Merriweather (Classic Serif)', value: 'Merriweather, Georgia, serif' },
  { label: 'Outfit (Creative)', value: 'Outfit, sans-serif' },
  { label: 'Roboto (Clean ATS)', value: 'Roboto, sans-serif' },
];

export const TemplateGalleryModal: React.FC<TemplateGalleryModalProps> = ({
  isOpen,
  onClose,
  cvData,
  onUpdateCV,
}) => {
  if (!isOpen) return null;

  const handleSelectTemplate = (templateId: string) => {
    onUpdateCV({
      ...cvData,
      selectedTemplateId: templateId,
    });
  };

  const handleUpdateStyle = (styleKey: string, value: any) => {
    onUpdateCV({
      ...cvData,
      styleOptions: {
        ...cvData.styleOptions,
        [styleKey]: value,
      },
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content template-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Galería de Plantillas y Estilos de CV</h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="template-modal-body">
          {/* Customization Options Bar */}
          <div className="style-customize-bar">
            {/* Palette Colors */}
            <div className="style-option-group">
              <label><Palette size={14} /> Color de Acento:</label>
              <div className="color-swatches">
                {PALETTES.map((p) => (
                  <button
                    key={p.primary}
                    className={`color-swatch ${cvData.styleOptions.primaryColor === p.primary ? 'active' : ''}`}
                    style={{ backgroundColor: p.primary }}
                    title={p.name}
                    onClick={() => {
                      onUpdateCV({
                        ...cvData,
                        styleOptions: {
                          ...cvData.styleOptions,
                          primaryColor: p.primary,
                          secondaryColor: p.secondary,
                        },
                      });
                    }}
                  >
                    {cvData.styleOptions.primaryColor === p.primary && <Check size={12} color="#fff" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Typography */}
            <div className="style-option-group">
              <label><Type size={14} /> Fuente:</label>
              <select
                value={cvData.styleOptions.fontFamily}
                onChange={(e) => handleUpdateStyle('fontFamily', e.target.value)}
              >
                {FONTS.map((f) => (
                  <option key={f.value} value={f.value}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Icon Style Option */}
            <div className="style-option-group">
              <label><Sliders size={14} /> Estilo de Iconos:</label>
              <select
                value={cvData.styleOptions.iconStyle || 'themed'}
                onChange={(e) => handleUpdateStyle('iconStyle', e.target.value)}
              >
                <option value="themed">🎨 Iconos Tematizados (Color Acento)</option>
                <option value="minimal">🖤 Iconos Monocromáticos (Gris)</option>
                <option value="none">🚫 Sin Iconos (Solo Texto)</option>
              </select>
            </div>

            {/* Page Height / Size Option */}
            <div className="style-option-group">
              <label><Sliders size={14} /> Largo de Hoja:</label>
              <select
                value={cvData.styleOptions.pageSize || 'continuous'}
                onChange={(e) => handleUpdateStyle('pageSize', e.target.value)}
              >
                <option value="continuous">♾️ Lienzo Dinámico (Auto-Largo según contenido)</option>
                <option value="legal">📜 Hoja Larga Oficio/Legal (210 x 356 mm)</option>
                <option value="a4">📄 Hoja Estándar A4 (210 x 297 mm)</option>
              </select>
            </div>

            {/* Photo Toggle */}
            <div className="style-option-group">
              <label><Sliders size={14} /> Layout:</label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={cvData.styleOptions.showPhoto}
                  onChange={(e) => handleUpdateStyle('showPhoto', e.target.checked)}
                />
                Mostrar Foto de Perfil
              </label>
            </div>
          </div>

          {/* Template Gallery Cards */}
          <div className="template-grid">
            {TEMPLATES_REGISTRY.map((template) => {
              const isSelected = cvData.selectedTemplateId === template.id;
              return (
                <div
                  key={template.id}
                  className={`template-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelectTemplate(template.id)}
                >
                  <div className="template-card-header">
                    <span className="template-badge" style={{ backgroundColor: template.accentColor }}>
                      {template.thumbnailBadge}
                    </span>
                    <span className="ats-badge">ATS Score ~{template.atsScore}%</span>
                  </div>

                  <h3 className="template-name">{template.name}</h3>
                  <p className="template-desc">{template.description}</p>

                  <div className="template-features">
                    {template.features.map((feat, i) => (
                      <span key={i} className="feature-tag">
                        ✓ {feat}
                      </span>
                    ))}
                  </div>

                  <button className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'} btn-full`}>
                    {isSelected ? 'Plantilla Seleccionada' : 'Usar esta Plantilla'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
