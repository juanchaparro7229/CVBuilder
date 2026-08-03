import React from 'react';
import type { ProjectItem } from '../../domain/models/cv';
import { FolderGit2, Plus, Trash2 } from 'lucide-react';

interface ProjectsFormProps {
  items: ProjectItem[];
  onChange: (updated: ProjectItem[]) => void;
}

export const ProjectsForm: React.FC<ProjectsFormProps> = ({ items, onChange }) => {
  const handleAdd = () => {
    const newItem: ProjectItem = {
      id: `proj-${Date.now()}`,
      name: '',
      description: '',
      technologies: [],
      link: '',
      role: '',
    };
    onChange([newItem, ...items]);
  };

  const handleUpdate = (id: string, field: keyof ProjectItem, value: any) => {
    onChange(
      items.map((item) => {
        if (item.id === id) {
          return { ...item, [field]: value };
        }
        return item;
      })
    );
  };

  const handleRemove = (id: string) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <h3 className="section-title">
          <FolderGit2 size={18} /> Proyectos Destacados y Portafolio
        </h3>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleAdd}>
          <Plus size={14} /> Añadir Proyecto
        </button>
      </div>

      {items.map((item) => (
        <div key={item.id} className="card-item">
          <div className="card-item-header">
            <h4 className="card-item-title">{item.name || 'Nuevo Proyecto'}</h4>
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
              <label>Nombre del Proyecto *</label>
              <input
                type="text"
                value={item.name}
                onChange={(e) => handleUpdate(item.id, 'name', e.target.value)}
                placeholder="Ej. CloudCV Builder ATS Engine"
              />
            </div>

            <div className="form-group">
              <label>Rol o Responsabilidad</label>
              <input
                type="text"
                value={item.role || ''}
                onChange={(e) => handleUpdate(item.id, 'role', e.target.value)}
                placeholder="Ej. Creador y Lead Frontend Architect"
              />
            </div>

            <div className="form-group full-width">
              <label>Enlace del Proyecto / Repositorio (URL)</label>
              <input
                type="url"
                value={item.link || ''}
                onChange={(e) => handleUpdate(item.id, 'link', e.target.value)}
                placeholder="https://github.com/..."
              />
            </div>

            <div className="form-group full-width">
              <label>Descripción y Resultados</label>
              <textarea
                rows={3}
                value={item.description}
                onChange={(e) => handleUpdate(item.id, 'description', e.target.value)}
                placeholder="Plataforma de generación de CVs interactiva y optimizada para ATS..."
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
