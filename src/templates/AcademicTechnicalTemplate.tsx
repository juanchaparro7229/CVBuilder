import React from 'react';
import type { CVData } from '../domain/models/cv';

export const AcademicTechnicalTemplate: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experience, education, skillCategories, projects, certifications, styleOptions } = data;
  const primaryColor = styleOptions.primaryColor || '#475569';

  return (
    <div
      className="cv-template academic-tech-template"
      style={{
        fontFamily: styleOptions.fontFamily || 'Roboto, Times New Roman, serif',
        color: styleOptions.textColor || '#0f172a',
        backgroundColor: styleOptions.backgroundColor || '#ffffff',
        padding: '40px 48px',
        minHeight: '297mm',
        boxSizing: 'border-box',
      }}
    >
      {/* Header */}
      <header style={{ borderBottom: `1px solid ${primaryColor}`, paddingBottom: '16px', marginBottom: '24px' }}>
        <h1 style={{ margin: '0 0 4px 0', fontSize: '26px', fontWeight: 700, color: '#0f172a' }}>
          {personalInfo.fullName || 'Dr. Nombre Apellido'}
        </h1>
        <div style={{ fontSize: '14px', fontWeight: 600, color: primaryColor, textTransform: 'uppercase', marginBottom: '8px' }}>
          {personalInfo.jobTitle || 'Investigador / Académico'}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '11px', color: '#475569' }}>
          {personalInfo.email && <span>Email: {personalInfo.email}</span>}
          {personalInfo.phone && <span>Tel: {personalInfo.phone}</span>}
          {personalInfo.location && <span>Ubicación: {personalInfo.location}</span>}
          {personalInfo.website && <span>Sitio: {personalInfo.website}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, borderBottom: '1px dotted #cbd5e1', paddingBottom: '4px', marginBottom: '8px' }}>
            Perfil de Investigación & Enfoque Académico
          </h3>
          <p style={{ fontSize: '12px', lineHeight: '1.6', margin: 0, color: '#334155' }}>
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Education First for Academic CV */}
      {education.length > 0 && (
        <section style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, borderBottom: '1px dotted #cbd5e1', paddingBottom: '4px', marginBottom: '12px' }}>
            Formación Académica & Grados
          </h3>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>{edu.degree}</span>
                <span style={{ fontSize: '11px', color: '#64748b' }}>{edu.startDate} – {edu.endDate}</span>
              </div>
              <div style={{ fontSize: '12px', color: primaryColor, fontWeight: 600 }}>{edu.institution}</div>
              {edu.achievements && edu.achievements.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px', fontSize: '11px', color: '#475569' }}>
                  {edu.achievements.map((ach, i) => <li key={i}>{ach}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, borderBottom: '1px dotted #cbd5e1', paddingBottom: '4px', marginBottom: '12px' }}>
            Experiencia Profesional & Docencia
          </h3>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <strong style={{ fontSize: '13px', color: '#0f172a' }}>{exp.position}</strong>
                <span style={{ fontSize: '11px', color: '#64748b' }}>{exp.startDate} – {exp.current ? 'Presente' : exp.endDate}</span>
              </div>
              <div style={{ fontSize: '12px', color: primaryColor, marginBottom: '4px' }}>{exp.company}</div>
              {exp.highlights && (
                <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '11px', color: '#334155', lineHeight: '1.5' }}>
                  {exp.highlights.map((hl, i) => <li key={i}>{hl}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Projects / Publications */}
      {projects.length > 0 && (
        <section style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, borderBottom: '1px dotted #cbd5e1', paddingBottom: '4px', marginBottom: '12px' }}>
            Publicaciones & Proyectos Científicos
          </h3>
          {projects.map((p) => (
            <div key={p.id} style={{ marginBottom: '10px', fontSize: '12px' }}>
              <div style={{ fontWeight: 700, color: '#0f172a' }}>{p.name}</div>
              <p style={{ margin: '2px 0', color: '#475569', fontSize: '11px' }}>{p.description}</p>
            </div>
          ))}
        </section>
      )}

      {/* Skills & Certifications */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {skillCategories.length > 0 && (
          <section>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, borderBottom: '1px dotted #cbd5e1', paddingBottom: '4px', marginBottom: '8px' }}>
              Especialidades Técnicas
            </h3>
            {skillCategories.map((cat) => (
              <div key={cat.id} style={{ fontSize: '11px', marginBottom: '6px' }}>
                <strong>{cat.name}:</strong> {cat.skills.join(', ')}
              </div>
            ))}
          </section>
        )}

        {certifications.length > 0 && (
          <section>
            <h3 style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, borderBottom: '1px dotted #cbd5e1', paddingBottom: '4px', marginBottom: '8px' }}>
              Acreditaciones
            </h3>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ fontSize: '11px', marginBottom: '4px' }}>
                {cert.title} – {cert.issuer} ({cert.date})
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};
