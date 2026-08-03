import React from 'react';
import type { PersonalInfo } from '../../domain/models/cv';
import { User, Mail, Phone, MapPin, Globe, Code, FileText, Image } from 'lucide-react';

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onChange: (updated: PersonalInfo) => void;
}

export const PersonalInfoForm: React.FC<PersonalInfoFormProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof PersonalInfo, value: string) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="form-section">
      <h3 className="section-title">
        <User size={18} /> Información Personal y de Contacto
      </h3>

      <div className="form-grid">
        <div className="form-group">
          <label><User size={14} /> Nombre Completo *</label>
          <input
            type="text"
            value={data.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            placeholder="Ej. Carlos Mendoza Alarcón"
          />
        </div>

        <div className="form-group">
          <label><FileText size={14} /> Título Profesional *</label>
          <input
            type="text"
            value={data.jobTitle}
            onChange={(e) => handleChange('jobTitle', e.target.value)}
            placeholder="Ej. Senior Full-Stack Engineer"
          />
        </div>

        <div className="form-group">
          <label><Mail size={14} /> Correo Electrónico *</label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="carlos.mendoza@devstudio.io"
          />
        </div>

        <div className="form-group">
          <label><Phone size={14} /> Teléfono</label>
          <input
            type="text"
            value={data.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+52 55 8492 1029"
          />
        </div>

        <div className="form-group">
          <label><MapPin size={14} /> Ciudad, País</label>
          <input
            type="text"
            value={data.location}
            onChange={(e) => handleChange('location', e.target.value)}
            placeholder="Ciudad de México, México (Remoto)"
          />
        </div>

        <div className="form-group">
          <label><Globe size={14} /> Sitio Web / Portafolio</label>
          <input
            type="url"
            value={data.website}
            onChange={(e) => handleChange('website', e.target.value)}
            placeholder="https://carlosmendoza.dev"
          />
        </div>

        <div className="form-group">
          <label><Globe size={14} /> LinkedIn URL</label>
          <input
            type="url"
            value={data.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            placeholder="https://linkedin.com/in/carlos-mendoza"
          />
        </div>

        <div className="form-group">
          <label><Code size={14} /> GitHub / Portfolio URL</label>
          <input
            type="url"
            value={data.github}
            onChange={(e) => handleChange('github', e.target.value)}
            placeholder="https://github.com/carlos-mendoza"
          />
        </div>

        <div className="form-group full-width">
          <label><Image size={14} /> Foto de Perfil (Subir archivo o pegar URL / Base64)</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input
              type="text"
              style={{ flex: 1 }}
              value={data.photoUrl || ''}
              onChange={(e) => handleChange('photoUrl', e.target.value)}
              placeholder="Ej. /mi_foto.jpg o data:image/png;base64,..."
            />
            <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer', margin: 0 }}>
              📁 Subir Imagen
              <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const base64Str = event.target?.result as string;
                      if (base64Str) {
                        handleChange('photoUrl', base64Str);
                      }
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />
            </label>
          </div>
          <small className="help-text">💡 Puedes subir un archivo local desde tu PC (se convertirá a Base64) o guardarlo en la carpeta public/ de tu proyecto.</small>
        </div>

        <div className="form-group full-width">
          <label><FileText size={14} /> Resumen Profesional / Perfil (ATS Score alto)</label>
          <textarea
            rows={4}
            value={data.summary}
            onChange={(e) => handleChange('summary', e.target.value)}
            placeholder="Ingeniero de Software Senior con más de 7 años de experiencia diseñando e implementando arquitecturas distribuidas microservicios..."
          />
          <small className="help-text">💡 Recomendación ATS: Entre 40 y 80 palabras incluyendo palabras clave de la oferta.</small>
        </div>
      </div>
    </div>
  );
};
