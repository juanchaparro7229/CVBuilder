import React from 'react';
import type { CVData } from '../domain/models/cv';
import { Mail, Phone, MapPin, Globe, Code } from 'lucide-react';

export const CreativeMinimalTemplate: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experience, education, skillCategories, projects, languages, styleOptions } = data;
  const primaryColor = styleOptions.primaryColor || '#0d9488';
  const iconStyle = styleOptions.iconStyle || 'themed';
  const iconColor = iconStyle === 'none' ? 'transparent' : iconStyle === 'minimal' ? '#64748b' : primaryColor;

  return (
    <div
      className="cv-template creative-minimal-template"
      style={{
        fontFamily: styleOptions.fontFamily || 'Outfit, sans-serif',
        color: styleOptions.textColor || '#0f172a',
        backgroundColor: styleOptions.backgroundColor || '#ffffff',
        display: 'grid',
        gridTemplateColumns: '220px 1fr',
        minHeight: '297mm',
        boxSizing: 'border-box',
      }}
    >
      {/* Sidebar */}
      <aside
        style={{
          backgroundColor: '#f8fafc',
          padding: '36px 20px',
          borderRight: `2px solid ${primaryColor}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        {styleOptions.showPhoto !== false && personalInfo.photoUrl && (
          <div style={{ textAlign: 'center' }}>
            <img
              src={personalInfo.photoUrl}
              alt={personalInfo.fullName}
              style={{ width: '100px', height: '100px', borderRadius: '20px', objectFit: 'cover', border: `3px solid ${primaryColor}` }}
            />
          </div>
        )}

        <div>
          <h3 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: primaryColor, margin: '0 0 10px 0', fontWeight: 800 }}>
            Contacto
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '11px', color: '#475569', wordBreak: 'break-all' }}>
            {personalInfo.email && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {iconStyle !== 'none' && <Mail size={13} color={iconColor} />} {personalInfo.email}
              </div>
            )}
            {personalInfo.phone && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {iconStyle !== 'none' && <Phone size={13} color={iconColor} />} {personalInfo.phone}
              </div>
            )}
            {personalInfo.location && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {iconStyle !== 'none' && <MapPin size={13} color={iconColor} />} {personalInfo.location}
              </div>
            )}
            {personalInfo.website && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {iconStyle !== 'none' && <Globe size={13} color={iconColor} />} {personalInfo.website}
              </div>
            )}
            {personalInfo.linkedin && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {iconStyle !== 'none' && <Globe size={13} color={iconColor} />} LinkedIn
              </div>
            )}
            {personalInfo.github && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {iconStyle !== 'none' && <Code size={13} color={iconColor} />} GitHub
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skillCategories.length > 0 && (
          <div>
            <h3 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: primaryColor, margin: '0 0 10px 0', fontWeight: 800 }}>
              Habilidades
            </h3>
            {skillCategories.map((cat) => (
              <div key={cat.id} style={{ marginBottom: '12px' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#1e293b', marginBottom: '4px' }}>{cat.name}</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                  {cat.skills.map((skill, idx) => (
                    <span key={idx} style={{ background: '#ccfbf1', color: '#0f766e', fontSize: '10px', padding: '2px 6px', borderRadius: '12px', fontWeight: 600 }}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Languages */}
        {languages.length > 0 && (
          <div>
            <h3 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', color: primaryColor, margin: '0 0 10px 0', fontWeight: 800 }}>
              Idiomas
            </h3>
            <div style={{ fontSize: '11px', color: '#475569' }}>
              {languages.map((l) => (
                <div key={l.id} style={{ marginBottom: '4px' }}>
                  <strong>{l.language}:</strong> {l.proficiency}
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content Area */}
      <main style={{ padding: '36px 32px' }}>
        {/* Header */}
        <header style={{ marginBottom: '28px' }}>
          <h1 style={{ margin: '0 0 4px 0', fontSize: '30px', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.5px' }}>
            {personalInfo.fullName || 'Nombre Creativo'}
          </h1>
          <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: primaryColor, textTransform: 'uppercase', letterSpacing: '1px' }}>
            {personalInfo.jobTitle || 'Diseñador / Creador'}
          </h2>
        </header>

        {/* About */}
        {personalInfo.summary && (
          <section style={{ marginBottom: '28px', background: '#f0fdf4', padding: '16px', borderRadius: '12px', borderLeft: `4px solid ${primaryColor}` }}>
            <p style={{ margin: 0, fontSize: '13px', lineHeight: '1.6', color: '#166534' }}>
              {personalInfo.summary}
            </p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section style={{ marginBottom: '28px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: primaryColor, margin: '0 0 16px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Experiencia Relevante
            </h3>
            {experience.map((exp) => (
              <div key={exp.id} style={{ marginBottom: '20px', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                    {exp.position}
                  </h4>
                  <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>
                    {exp.startDate} - {exp.current ? 'Presente' : exp.endDate}
                  </span>
                </div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: primaryColor, margin: '2px 0 6px 0' }}>
                  {exp.company}
                </div>
                {exp.highlights && exp.highlights.length > 0 && (
                  <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: '#334155', lineHeight: '1.5' }}>
                    {exp.highlights.map((hl, idx) => (
                      <li key={idx} style={{ marginBottom: '3px' }}>{hl}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </section>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <section style={{ marginBottom: '28px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: primaryColor, margin: '0 0 16px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Proyectos Destacados
            </h3>
            {projects.map((p) => (
              <div key={p.id} style={{ marginBottom: '12px', padding: '12px', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 700, margin: '0 0 4px 0', color: '#0f172a' }}>
                  {p.name}
                </h4>
                <p style={{ fontSize: '12px', margin: 0, color: '#475569' }}>{p.description}</p>
              </div>
            ))}
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h3 style={{ fontSize: '15px', fontWeight: 800, color: primaryColor, margin: '0 0 14px 0', textTransform: 'uppercase', letterSpacing: '1px' }}>
              Educación & Formación
            </h3>
            {education.map((edu) => (
              <div key={edu.id} style={{ marginBottom: '12px' }}>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>{edu.degree}</div>
                <div style={{ fontSize: '12px', color: primaryColor, fontWeight: 600 }}>{edu.institution}</div>
                <div style={{ fontSize: '11px', color: '#64748b' }}>{edu.startDate} - {edu.endDate}</div>
              </div>
            ))}
          </section>
        )}
      </main>
    </div>
  );
};
