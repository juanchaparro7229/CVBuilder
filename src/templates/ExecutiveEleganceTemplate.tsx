import React from 'react';
import type { CVData } from '../domain/models/cv';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export const ExecutiveEleganceTemplate: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experience, education, skillCategories, languages, styleOptions } = data;
  const primaryColor = styleOptions.primaryColor || '#1e3a8a';
  const iconStyle = styleOptions.iconStyle || 'themed';
  const iconColor = iconStyle === 'none' ? 'transparent' : iconStyle === 'minimal' ? '#64748b' : primaryColor;

  return (
    <div
      className="cv-template executive-elegance-template"
      style={{
        fontFamily: styleOptions.fontFamily || 'Georgia, Merriweather, serif',
        color: styleOptions.textColor || '#0f172a',
        backgroundColor: styleOptions.backgroundColor || '#ffffff',
        padding: '40px 48px 60px 48px',
        minHeight: '297mm',
        boxSizing: 'border-box',
      }}
    >
      {/* Header */}
      <header style={{ textAlign: 'center', borderBottom: `2px solid ${primaryColor}`, paddingBottom: '20px', marginBottom: '24px' }}>
        <h1 style={{ margin: '0 0 6px 0', fontSize: '28px', fontWeight: 700, color: primaryColor, letterSpacing: '1px', textTransform: 'uppercase' }}>
          {personalInfo.fullName || 'Nombre Ejecutivo'}
        </h1>
        <div style={{ fontSize: '14px', fontWeight: 600, color: '#475569', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>
          {personalInfo.jobTitle || 'Puesto Directivo'}
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '16px', fontSize: '11px', color: '#475569', fontFamily: 'sans-serif' }}>
          {personalInfo.email && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              {iconStyle !== 'none' && <Mail size={12} color={iconColor} />} {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              {iconStyle !== 'none' && <Phone size={12} color={iconColor} />} {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              {iconStyle !== 'none' && <MapPin size={12} color={iconColor} />} {personalInfo.location}
            </span>
          )}
          {personalInfo.linkedin && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              {iconStyle !== 'none' && <Globe size={12} color={iconColor} />} LinkedIn
            </span>
          )}
        </div>
      </header>

      {/* Executive Summary */}
      {personalInfo.summary && (
        <section style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700, color: primaryColor, borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '10px' }}>
            Perfil Ejecutivo
          </h3>
          <p style={{ fontSize: '13px', lineHeight: '1.7', margin: 0, textAlign: 'justify', color: '#1e293b' }}>
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section style={{ marginBottom: '28px' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700, color: primaryColor, borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '16px' }}>
            Trayectoria Profesional
          </h3>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <h4 style={{ fontSize: '15px', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                  {exp.position}
                </h4>
                <span style={{ fontSize: '12px', color: '#64748b', fontStyle: 'italic' }}>
                  {exp.startDate} – {exp.current ? 'Presente' : exp.endDate}
                </span>
              </div>
              <div style={{ fontSize: '13px', fontWeight: 600, color: primaryColor, marginBottom: '8px' }}>
                {exp.company} {exp.location && `| ${exp.location}`}
              </div>
              {exp.description && (
                <p style={{ fontSize: '12px', margin: '0 0 6px 0', color: '#334155', lineHeight: '1.5' }}>
                  {exp.description}
                </p>
              )}
              {exp.highlights && exp.highlights.length > 0 && (
                <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', color: '#334155', lineHeight: '1.6' }}>
                  {exp.highlights.map((hl, i) => (
                    <li key={i} style={{ marginBottom: '4px' }}>{hl}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education & Core Competencies Split */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        {/* Education */}
        {education.length > 0 && (
          <section>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700, color: primaryColor, borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '12px' }}>
              Formación Académica
            </h3>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '14px' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>
                  {edu.degree}
                </div>
                <div style={{ fontSize: '12px', color: primaryColor, fontStyle: 'italic' }}>
                  {edu.institution}
                </div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>
                  {edu.startDate} – {edu.endDate} {edu.location && `| ${edu.location}`}
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Competencies & Languages */}
        <div>
          {skillCategories.length > 0 && (
            <section style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700, color: primaryColor, borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '12px' }}>
                Competencias Clave
              </h3>
              {skillCategories.map((cat) => (
                <div key={cat.id} style={{ marginBottom: '8px', fontSize: '12px' }}>
                  <strong style={{ color: '#0f172a' }}>{cat.name}: </strong>
                  <span style={{ color: '#334155' }}>{cat.skills.join(', ')}</span>
                </div>
              ))}
            </section>
          )}

          {languages.length > 0 && (
            <section>
              <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 700, color: primaryColor, borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '8px' }}>
                Idiomas
              </h3>
              <div style={{ fontSize: '12px', color: '#334155' }}>
                {languages.map((l) => `${l.language} (${l.proficiency})`).join(' • ')}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
