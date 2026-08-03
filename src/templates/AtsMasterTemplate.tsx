import React from 'react';
import type { CVData } from '../domain/models/cv';

export const AtsMasterTemplate: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experience, education, skillCategories, certifications, languages, styleOptions } = data;
  const headingColor = styleOptions.primaryColor || '#16a34a';

  return (
    <div
      className="cv-template ats-master-template"
      style={{
        fontFamily: styleOptions.fontFamily || 'Arial, Helvetica, sans-serif',
        color: '#000000',
        backgroundColor: '#ffffff',
        padding: '36px 44px 60px 44px',
        minHeight: '297mm',
        boxSizing: 'border-box',
        lineHeight: '1.4',
      }}
    >
      {/* Header */}
      <header style={{ textOverflow: 'ellipsis', marginBottom: '20px', textAlign: 'center' }}>
        <h1 style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: 'bold', textTransform: 'uppercase', color: '#000000' }}>
          {personalInfo.fullName || 'NOMBRE Y APELLIDOS'}
        </h1>
        <div style={{ fontSize: '13px', fontWeight: 'bold', color: headingColor, textTransform: 'uppercase', marginBottom: '6px' }}>
          {personalInfo.jobTitle || 'TÍTULO DEL PUESTO VACANTE'}
        </div>
        <div style={{ fontSize: '11px', color: '#333333' }}>
          {[
            personalInfo.location,
            personalInfo.phone,
            personalInfo.email,
            personalInfo.linkedin,
            personalInfo.github
          ].filter(Boolean).join(' | ')}
        </div>
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '13px', textTransform: 'uppercase', fontWeight: 'bold', borderBottom: `2px solid ${headingColor}`, color: headingColor, margin: '0 0 8px 0', paddingBottom: '2px' }}>
            RESUMEN PROFESIONAL
          </h2>
          <p style={{ fontSize: '12px', margin: 0, color: '#111111', textAlign: 'justify' }}>
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '13px', textTransform: 'uppercase', fontWeight: 'bold', borderBottom: `2px solid ${headingColor}`, color: headingColor, margin: '0 0 10px 0', paddingBottom: '2px' }}>
            EXPERIENCIA LABORAL
          </h2>
          {experience.map((exp) => (
            <div key={exp.id} style={{ marginBottom: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 'bold' }}>
                <span>{exp.position.toUpperCase()} - {exp.company.toUpperCase()}</span>
                <span>{exp.startDate} – {exp.current ? 'PRESENTE' : exp.endDate}</span>
              </div>
              {exp.location && (
                <div style={{ fontSize: '11px', fontStyle: 'italic', color: '#444444', marginBottom: '4px' }}>
                  {exp.location}
                </div>
              )}
              {exp.description && (
                <p style={{ fontSize: '12px', margin: '0 0 4px 0', color: '#222222' }}>
                  {exp.description}
                </p>
              )}
              {exp.highlights && exp.highlights.length > 0 && (
                <ul style={{ margin: '4px 0 0 0', paddingLeft: '20px', fontSize: '12px', color: '#111111' }}>
                  {exp.highlights.map((hl, idx) => (
                    <li key={idx} style={{ marginBottom: '2px' }}>{hl}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '13px', textTransform: 'uppercase', fontWeight: 'bold', borderBottom: `2px solid ${headingColor}`, color: headingColor, margin: '0 0 10px 0', paddingBottom: '2px' }}>
            EDUCACIÓN
          </h2>
          {education.map((edu) => (
            <div key={edu.id} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 'bold' }}>
                <span>{edu.degree.toUpperCase()}</span>
                <span>{edu.startDate} – {edu.endDate}</span>
              </div>
              <div style={{ fontSize: '11px', color: '#333333' }}>
                {edu.institution} {edu.location && `| ${edu.location}`}
              </div>
              {edu.gpa && <div style={{ fontSize: '11px', color: '#444444' }}>Promedio: {edu.gpa}</div>}
            </div>
          ))}
        </section>
      )}

      {/* Technical Skills */}
      {skillCategories.length > 0 && (
        <section style={{ marginBottom: '20px' }}>
          <h2 style={{ fontSize: '13px', textTransform: 'uppercase', fontWeight: 'bold', borderBottom: `2px solid ${headingColor}`, color: headingColor, margin: '0 0 8px 0', paddingBottom: '2px' }}>
            HABILIDADES TÉCNICAS Y COMPETENCIAS
          </h2>
          {skillCategories.map((cat) => (
            <div key={cat.id} style={{ fontSize: '12px', marginBottom: '4px' }}>
              <strong>{cat.name}: </strong>
              <span>{cat.skills.join(', ')}</span>
            </div>
          ))}
        </section>
      )}

      {/* Certifications & Languages */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {certifications.length > 0 && (
          <section>
            <h2 style={{ fontSize: '13px', textTransform: 'uppercase', fontWeight: 'bold', borderBottom: `2px solid ${headingColor}`, color: headingColor, margin: '0 0 8px 0', paddingBottom: '2px' }}>
              CERTIFICACIONES
            </h2>
            {certifications.map((cert) => (
              <div key={cert.id} style={{ fontSize: '11px', marginBottom: '4px' }}>
                <strong>{cert.title}</strong> - {cert.issuer} ({cert.date})
              </div>
            ))}
          </section>
        )}

        {languages.length > 0 && (
          <section>
            <h2 style={{ fontSize: '13px', textTransform: 'uppercase', fontWeight: 'bold', borderBottom: `2px solid ${headingColor}`, color: headingColor, margin: '0 0 8px 0', paddingBottom: '2px' }}>
              IDIOMAS
            </h2>
            <div style={{ fontSize: '11px' }}>
              {languages.map((l) => `${l.language}: ${l.proficiency}`).join(' | ')}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
