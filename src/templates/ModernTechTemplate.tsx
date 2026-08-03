import React from 'react';
import type { CVData } from '../domain/models/cv';
import { Mail, Phone, MapPin, Globe, Code, Briefcase, GraduationCap, Award, BookOpen } from 'lucide-react';

export const ModernTechTemplate: React.FC<{ data: CVData }> = ({ data }) => {
  const { personalInfo, experience, education, skillCategories, projects, certifications, languages, styleOptions } = data;
  const primaryColor = styleOptions.primaryColor || '#2563eb';
  const iconStyle = styleOptions.iconStyle || 'themed';
  const iconColor = iconStyle === 'none' ? 'transparent' : iconStyle === 'minimal' ? '#64748b' : primaryColor;

  return (
    <div
      className="cv-template modern-tech-template"
      style={{
        fontFamily: styleOptions.fontFamily || 'Inter, sans-serif',
        color: styleOptions.textColor || '#0f172a',
        backgroundColor: styleOptions.backgroundColor || '#ffffff',
        padding: styleOptions.spacing === 'compact' ? '28px 28px 48px 28px' : styleOptions.spacing === 'spacious' ? '48px 48px 64px 48px' : '36px 36px 56px 36px',
        minHeight: '297mm',
        boxSizing: 'border-box',
      }}
    >
      {/* Header Banner */}
      <header className="header-section flex-row" style={{ display: 'flex', gap: '20px', alignItems: 'center', borderBottom: `3px solid ${primaryColor}`, paddingBottom: '20px', marginBottom: '24px' }}>
        {styleOptions.showPhoto !== false && personalInfo.photoUrl && (
          <img
            src={personalInfo.photoUrl}
            alt={personalInfo.fullName}
            style={{ width: '90px', height: '90px', borderRadius: '50%', objectFit: 'cover', border: `2px solid ${primaryColor}` }}
          />
        )}
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: '0 0 4px 0', fontSize: '26px', fontWeight: 800, color: primaryColor, letterSpacing: '-0.5px' }}>
            {personalInfo.fullName || 'Tu Nombre Completo'}
          </h1>
          <h2 style={{ margin: '0 0 10px 0', fontSize: '15px', fontWeight: 600, color: '#475569', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            {personalInfo.jobTitle || 'Título Profesional'}
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '12px', color: '#475569' }}>
            {personalInfo.email && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {iconStyle !== 'none' && <Mail size={13} color={iconColor} />} {personalInfo.email}
              </span>
            )}
            {personalInfo.phone && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {iconStyle !== 'none' && <Phone size={13} color={iconColor} />} {personalInfo.phone}
              </span>
            )}
            {personalInfo.location && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {iconStyle !== 'none' && <MapPin size={13} color={iconColor} />} {personalInfo.location}
              </span>
            )}
            {personalInfo.website && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {iconStyle !== 'none' && <Globe size={13} color={iconColor} />} {personalInfo.website}
              </span>
            )}
            {personalInfo.linkedin && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {iconStyle !== 'none' && <Globe size={13} color={iconColor} />} LinkedIn
              </span>
            )}
            {personalInfo.github && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                {iconStyle !== 'none' && <Code size={13} color={iconColor} />} GitHub
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section style={{ marginBottom: '24px' }}>
          <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
            {iconStyle !== 'none' && <BookOpen size={15} color={iconColor} />} Perfil Profesional
          </h3>
          <p style={{ fontSize: '13px', lineHeight: '1.6', margin: 0, color: '#334155' }}>
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Main Grid: Experience vs Skills/Edu */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.8fr 1fr', gap: '24px' }}>
        {/* Left Column */}
        <div>
          {/* Experience */}
          {experience.length > 0 && (
            <section style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, margin: '0 0 14px 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {iconStyle !== 'none' && <Briefcase size={15} color={iconColor} />} Experiencia Laboral
              </h3>
              {experience.map((exp) => (
                <div key={exp.id} className="cv-item experience-item" style={{ marginBottom: '16px', breakInside: 'avoid', pageBreakInside: 'avoid' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h4 style={{ fontSize: '14px', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                      {exp.position}
                    </h4>
                    <span style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>
                      {exp.startDate} - {exp.current ? 'Presente' : exp.endDate}
                    </span>
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: primaryColor, marginBottom: '6px' }}>
                    {exp.company} {exp.location && `• ${exp.location}`}
                  </div>
                  {exp.description && (
                    <p style={{ fontSize: '12px', margin: '0 0 6px 0', color: '#475569', lineHeight: '1.4' }}>
                      {exp.description}
                    </p>
                  )}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: '#334155', lineHeight: '1.5' }}>
                      {exp.highlights.map((hl, i) => (
                        <li key={i} style={{ marginBottom: '3px' }}>{hl}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <section style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, margin: '0 0 14px 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px' }}>
                Proyectos Destacados
              </h3>
              {projects.map((proj) => (
                <div key={proj.id} style={{ marginBottom: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <h4 style={{ fontSize: '13px', fontWeight: 700, margin: 0, color: '#0f172a' }}>
                      {proj.name}
                    </h4>
                    {proj.role && <span style={{ fontSize: '11px', color: '#64748b' }}>{proj.role}</span>}
                  </div>
                  <p style={{ fontSize: '12px', margin: '4px 0', color: '#475569', lineHeight: '1.4' }}>
                    {proj.description}
                  </p>
                  {proj.technologies && proj.technologies.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '4px' }}>
                      {proj.technologies.map((tech, idx) => (
                        <span key={idx} style={{ background: '#eff6ff', color: primaryColor, fontSize: '10px', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </div>

        {/* Right Column */}
        <div>
          {/* Skill Categories */}
          {skillCategories.length > 0 && (
            <section style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, margin: '0 0 14px 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px' }}>
                Habilidades
              </h3>
              {skillCategories.map((cat) => (
                <div key={cat.id} style={{ marginBottom: '12px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#334155', marginBottom: '6px' }}>
                    {cat.name}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                    {cat.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        style={{
                          background: '#f1f5f9',
                          color: '#1e293b',
                          fontSize: '11px',
                          padding: '3px 8px',
                          borderRadius: '4px',
                          fontWeight: 500,
                          border: '1px solid #cbd5e1',
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section style={{ marginBottom: '24px' }}>
              <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, margin: '0 0 14px 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {iconStyle !== 'none' && <GraduationCap size={15} color={iconColor} />} Educación
              </h3>
              {education.map((edu) => (
                <div key={edu.id} className="cv-item education-item" style={{ marginBottom: '12px', breakInside: 'avoid', pageBreakInside: 'avoid' }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>
                    {edu.degree}
                  </div>
                  <div style={{ fontSize: '12px', color: primaryColor, fontWeight: 600 }}>
                    {edu.institution}
                  </div>
                  <div style={{ fontSize: '11px', color: '#64748b' }}>
                    {edu.startDate} - {edu.endDate} {edu.location && `| ${edu.location}`}
                  </div>
                  {edu.gpa && <div style={{ fontSize: '11px', color: '#475569', marginTop: '2px' }}>Promedio: {edu.gpa}</div>}
                </div>
              ))}
            </section>
          )}

          {/* Certifications */}
          {certifications.length > 0 && (
            <section style={{ marginBottom: '20px' }}>
              <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, margin: '0 0 10px 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                {iconStyle !== 'none' && <Award size={15} color={iconColor} />} Certificaciones
              </h3>
              {certifications.map((cert) => (
                <div key={cert.id} style={{ marginBottom: '8px', fontSize: '12px' }}>
                  <div style={{ fontWeight: 700, color: '#0f172a' }}>{cert.title}</div>
                  <div style={{ color: '#64748b', fontSize: '11px' }}>{cert.issuer} • {cert.date}</div>
                </div>
              ))}
            </section>
          )}

          {/* Languages */}
          {languages.length > 0 && (
            <section>
              <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: primaryColor, margin: '0 0 10px 0', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px' }}>
                Idiomas
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '12px' }}>
                {languages.map((lang) => (
                  <div key={lang.id} style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ fontWeight: 600 }}>{lang.language}</span>
                    <span style={{ color: '#64748b' }}>{lang.proficiency}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
