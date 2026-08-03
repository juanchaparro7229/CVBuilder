import React from 'react';
import type { SkillCategory } from '../../domain/models/cv';
import { Cpu, Plus, Trash2, X } from 'lucide-react';

interface SkillsFormProps {
  categories: SkillCategory[];
  onChange: (updated: SkillCategory[]) => void;
}

export const SkillsForm: React.FC<SkillsFormProps> = ({ categories, onChange }) => {
  const [newSkillInput, setNewSkillInput] = React.useState<{ [catId: string]: string }>({});

  const handleAddCategory = () => {
    const newCat: SkillCategory = {
      id: `cat-${Date.now()}`,
      name: 'Nueva Categoría de Habilidades',
      skills: [],
    };
    onChange([...categories, newCat]);
  };

  const handleUpdateCategoryName = (catId: string, name: string) => {
    onChange(categories.map((c) => (c.id === catId ? { ...c, name } : c)));
  };

  const handleRemoveCategory = (catId: string) => {
    onChange(categories.filter((c) => c.id !== catId));
  };

  const handleAddSkill = (catId: string) => {
    const val = newSkillInput[catId]?.trim();
    if (!val) return;

    onChange(
      categories.map((c) => {
        if (c.id === catId && !c.skills.includes(val)) {
          return { ...c, skills: [...c.skills, val] };
        }
        return c;
      })
    );
    setNewSkillInput({ ...newSkillInput, [catId]: '' });
  };

  const handleRemoveSkill = (catId: string, skill: string) => {
    onChange(
      categories.map((c) => {
        if (c.id === catId) {
          return { ...c, skills: c.skills.filter((s) => s !== skill) };
        }
        return c;
      })
    );
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <h3 className="section-title">
          <Cpu size={18} /> Habilidades Técnicas y Competencias
        </h3>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleAddCategory}>
          <Plus size={14} /> Añadir Categoría
        </button>
      </div>

      {categories.map((cat) => (
        <div key={cat.id} className="card-item">
          <div className="card-item-header">
            <input
              type="text"
              value={cat.name}
              onChange={(e) => handleUpdateCategoryName(cat.id, e.target.value)}
              className="inline-input-header"
              placeholder="Nombre de la Categoría (Ej. Lenguajes & Frontend)"
            />
            <button
              type="button"
              className="btn-icon danger"
              onClick={() => handleRemoveCategory(cat.id)}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div className="skill-chips-container" style={{ margin: '12px 0' }}>
            {cat.skills.map((skill, idx) => (
              <span key={idx} className="chip">
                {skill}
                <button
                  type="button"
                  className="chip-remove"
                  onClick={() => handleRemoveSkill(cat.id, skill)}
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>

          <div className="flex-input-row">
            <input
              type="text"
              value={newSkillInput[cat.id] || ''}
              onChange={(e) => setNewSkillInput({ ...newSkillInput, [cat.id]: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddSkill(cat.id);
                }
              }}
              placeholder="Escribe una habilidad (ej. TypeScript, AWS, Docker) y presiona Enter"
            />
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handleAddSkill(cat.id)}
            >
              Añadir Habilidad
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};
