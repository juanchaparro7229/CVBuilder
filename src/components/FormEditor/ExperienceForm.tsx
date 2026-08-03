import React from 'react';
import type { ExperienceItem } from '../../domain/models/cv';
import { Briefcase, Plus, Trash2, PlusCircle } from 'lucide-react';

interface ExperienceFormProps {
  items: ExperienceItem[];
  onChange: (updated: ExperienceItem[]) => void;
}

export const ExperienceForm: React.FC<ExperienceFormProps> = ({ items, onChange }) => {
  const handleAdd = () => {
    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      highlights: [''],
    };
    onChange([newItem, ...items]);
  };

  const handleUpdate = (id: string, field: keyof ExperienceItem, value: any) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    onChange(updated);
  };

  const handleHighlightChange = (id: string, index: number, value: string) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        const newHighlights = [...item.highlights];
        newHighlights[index] = value;
        return { ...item, highlights: newHighlights };
      }
      return item;
    });
    onChange(updated);
  };

  const handleAddHighlight = (id: string) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        return { ...item, highlights: [...item.highlights, ''] };
      }
      return item;
    });
    onChange(updated);
  };

  const handleRemoveHighlight = (id: string, index: number) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        const newHighlights = item.highlights.filter((_, i) => i !== index);
        return { ...item, highlights: newHighlights };
      }
      return item;
    });
    onChange(updated);
  };

  const handleRemove = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <h3 className="section-title">
          <Briefcase size={18} /> Experiencia Laboral
        </h3>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleAdd}>
          <Plus size={14} /> Añadir Empleo
        </button>
      </div>

      {items.length === 0 && (
        <div className="empty-state">
          No has registrado empleos todavía. Haz clic en "Añadir Empleo" para empezar.
        </div>
      )}

      {items.map((item) => (
        <div key={item.id} className="card-item">
          <div className="card-item-header">
            <h4 className="card-item-title">
              {item.position || 'Nueva Posición'} {item.company && `en ${item.company}`}
            </h4>
            <button
              type="button"
              className="btn-icon danger"
              onClick={() => handleRemove(item.id)}
              title="Eliminar experiencia"
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Cargo / Posición *</label>
              <input
                type="text"
                value={item.position}
                onChange={(e) => handleUpdate(item.id, 'position', e.target.value)}
                placeholder="Ej. Lead Frontend Architect"
              />
            </div>

            <div className="form-group">
              <label>Empresa *</label>
              <input
                type="text"
                value={item.company}
                onChange={(e) => handleUpdate(item.id, 'company', e.target.value)}
                placeholder="Ej. TechScale Global"
              />
            </div>

            <div className="form-group">
              <label>Ubicación</label>
              <input
                type="text"
                value={item.location}
                onChange={(e) => handleUpdate(item.id, 'location', e.target.value)}
                placeholder="Ej. Ciudad de México / Remoto"
              />
            </div>

            <div className="form-group">
              <label>Fecha Inicio</label>
              <input
                type="month"
                value={item.startDate}
                onChange={(e) => handleUpdate(item.id, 'startDate', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Fecha Fin</label>
              <input
                type="month"
                disabled={item.current}
                value={item.endDate}
                onChange={(e) => handleUpdate(item.id, 'endDate', e.target.value)}
              />
              <label className="checkbox-label" style={{ marginTop: '6px' }}>
                <input
                  type="checkbox"
                  checked={item.current}
                  onChange={(e) => handleUpdate(item.id, 'current', e.target.checked)}
                />
                Trabajo aquí actualmente
              </label>
            </div>

            <div className="form-group full-width">
              <label>Descripción General de la Posición</label>
              <input
                type="text"
                value={item.description}
                onChange={(e) => handleUpdate(item.id, 'description', e.target.value)}
                placeholder="Liderazgo del equipo de ingeniería..."
              />
            </div>

            <div className="form-group full-width">
              <label>Logros Clave con Métricas Numéricas (Recomendado para ATS)</label>
              {item.highlights.map((hl, index) => (
                <div key={index} className="flex-input-row" style={{ marginBottom: '8px' }}>
                  <input
                    type="text"
                    value={hl}
                    onChange={(e) => handleHighlightChange(item.id, index, e.target.value)}
                    placeholder="Ej. Reduje los tiempos de carga en 64% migrando a Next.js..."
                  />
                  <button
                    type="button"
                    className="btn-icon danger"
                    onClick={() => handleRemoveHighlight(item.id, index)}
                    disabled={item.highlights.length <= 1}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ marginTop: '4px' }}
                onClick={() => handleAddHighlight(item.id)}
              >
                <PlusCircle size={14} /> Añadir logro cuantitativo
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
