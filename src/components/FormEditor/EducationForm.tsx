import React from 'react';
import type { EducationItem } from '../../domain/models/cv';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';

interface EducationFormProps {
  items: EducationItem[];
  onChange: (updated: EducationItem[]) => void;
}

export const EducationForm: React.FC<EducationFormProps> = ({ items, onChange }) => {
  const handleAdd = () => {
    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      fieldOfStudy: '',
      location: '',
      startDate: '',
      endDate: '',
      gpa: '',
      achievements: [],
    };
    onChange([newItem, ...items]);
  };

  const handleUpdate = (id: string, field: keyof EducationItem, value: any) => {
    const updated = items.map((item) => {
      if (item.id === id) {
        return { ...item, [field]: value };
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
          <GraduationCap size={18} /> Educación y Formación Académica
        </h3>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleAdd}>
          <Plus size={14} /> Añadir Educación
        </button>
      </div>

      {items.map((item) => (
        <div key={item.id} className="card-item">
          <div className="card-item-header">
            <h4 className="card-item-title">
              {item.degree || 'Título Universitario / Grado'}
            </h4>
            <button
              type="button"
              className="btn-icon danger"
              onClick={() => handleRemove(item.id)}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Título / Grado Académico *</label>
              <input
                type="text"
                value={item.degree}
                onChange={(e) => handleUpdate(item.id, 'degree', e.target.value)}
                placeholder="Ej. Licenciatura en Ingeniería en Sistemas"
              />
            </div>

            <div className="form-group">
              <label>Institución Universitaria *</label>
              <input
                type="text"
                value={item.institution}
                onChange={(e) => handleUpdate(item.id, 'institution', e.target.value)}
                placeholder="Ej. ITESM / Universidad Nacional"
              />
            </div>

            <div className="form-group">
              <label>Campo de Estudio</label>
              <input
                type="text"
                value={item.fieldOfStudy}
                onChange={(e) => handleUpdate(item.id, 'fieldOfStudy', e.target.value)}
                placeholder="Ej. Ciencias de la Computación"
              />
            </div>

            <div className="form-group">
              <label>Ubicación</label>
              <input
                type="text"
                value={item.location}
                onChange={(e) => handleUpdate(item.id, 'location', e.target.value)}
                placeholder="Ej. Monterrey, México"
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
              <label>Fecha Fin (o esperada)</label>
              <input
                type="month"
                value={item.endDate}
                onChange={(e) => handleUpdate(item.id, 'endDate', e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Promedio / GPA (Opcional)</label>
              <input
                type="text"
                value={item.gpa || ''}
                onChange={(e) => handleUpdate(item.id, 'gpa', e.target.value)}
                placeholder="Ej. 9.4 / 10.0"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
