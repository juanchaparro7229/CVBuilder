import React from 'react';
import { Target, Sparkles, CheckCircle, AlertTriangle, Plus, X } from 'lucide-react';

interface AtsKeywordsFormProps {
  keywords: string[];
  foundKeywords: string[];
  missingKeywords: string[];
  onChange: (updated: string[]) => void;
}

export const AtsKeywordsForm: React.FC<AtsKeywordsFormProps> = ({
  keywords,
  foundKeywords,
  missingKeywords,
  onChange,
}) => {
  const [newKeyword, setNewKeyword] = React.useState('');
  const [pastedJobDescription, setPastedJobDescription] = React.useState('');

  const handleAdd = () => {
    const trimmed = newKeyword.trim();
    if (!trimmed) return;
    if (!keywords.includes(trimmed)) {
      onChange([...keywords, trimmed]);
    }
    setNewKeyword('');
  };

  const handleRemove = (kw: string) => {
    onChange(keywords.filter((k) => k !== kw));
  };

  const handleExtractFromJobDescription = () => {
    if (!pastedJobDescription.trim()) return;

    // Common technical and domain terms extraction logic
    const words = pastedJobDescription
      .replace(/[^a-zA-Z0-9#+.]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2);

    // Filter unique capitalization or significant tech terms
    const uniqueTerms = Array.from(new Set(words)).filter((word) => {
      return (
        /^[A-Z]/.test(word) ||
        ['react', 'typescript', 'javascript', 'node', 'aws', 'python', 'sql', 'docker', 'scrum', 'agile', 'rest', 'api', 'graphql', 'devops', 'ci/cd', 'figma'].includes(word.toLowerCase())
      );
    });

    const combined = Array.from(new Set([...keywords, ...uniqueTerms.slice(0, 15)]));
    onChange(combined);
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <h3 className="section-title">
          <Target size={18} /> Palabras Clave y Análisis de la Vacante (ATS Matcher)
        </h3>
      </div>

      <p className="section-subtitle">
        Añade las palabras clave requeridas por la empresa o pega la oferta laboral para comparar tu CV en tiempo real.
      </p>

      {/* Job Description Extractor */}
      <div className="job-extractor-box" style={{ background: '#f8fafc', padding: '16px', borderRadius: '8px', border: '1px solid #cbd5e1', marginBottom: '16px' }}>
        <label style={{ fontSize: '12px', fontWeight: 700, color: '#334155', display: 'flex', alignItems: 'center', gap: '4px', marginBottom: '6px' }}>
          <Sparkles size={14} /> Pegar Oferta de Empleo / Descripción de Trabajo:
        </label>
        <textarea
          rows={3}
          value={pastedJobDescription}
          onChange={(e) => setPastedJobDescription(e.target.value)}
          placeholder="Pega aquí el texto de la vacante (ej. Buscamos desarrollador React, TypeScript con experiencia en AWS y CI/CD...)"
          style={{ width: '100%', fontSize: '12px', padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
        />
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          style={{ marginTop: '8px' }}
          onClick={handleExtractFromJobDescription}
        >
          Extract Keywords Automatizado
        </button>
      </div>

      {/* Manual Keyword Add */}
      <div className="flex-input-row" style={{ marginBottom: '16px' }}>
        <input
          type="text"
          value={newKeyword}
          onChange={(e) => setNewKeyword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              handleAdd();
            }
          }}
          placeholder="Escribe una palabra clave (ej. React, Microservicios, Scrum)"
        />
        <button type="button" className="btn btn-primary btn-sm" onClick={handleAdd}>
          <Plus size={14} /> Agregar
        </button>
      </div>

      {/* Keyword Status Chips */}
      <div className="keywords-analysis-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
        <div style={{ background: '#f0fdf4', padding: '12px', borderRadius: '8px', border: '1px solid #bbf7d0' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#166534', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CheckCircle size={14} /> Encontradas en tu CV ({foundKeywords.length})
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {foundKeywords.map((kw, i) => (
              <span key={i} className="chip success">
                {kw}
                <button type="button" className="chip-remove" onClick={() => handleRemove(kw)}>
                  <X size={12} />
                </button>
              </span>
            ))}
            {foundKeywords.length === 0 && <span style={{ fontSize: '11px', color: '#64748b' }}>Ninguna aún</span>}
          </div>
        </div>

        <div style={{ background: '#fff7ed', padding: '12px', borderRadius: '8px', border: '1px solid #fed7aa' }}>
          <h4 style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#9a3412', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <AlertTriangle size={14} /> Faltantes en tu CV ({missingKeywords.length})
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
            {missingKeywords.map((kw, i) => (
              <span key={i} className="chip warning">
                {kw}
                <button type="button" className="chip-remove" onClick={() => handleRemove(kw)}>
                  <X size={12} />
                </button>
              </span>
            ))}
            {missingKeywords.length === 0 && <span style={{ fontSize: '11px', color: '#64748b' }}>¡Excelente! No tienes palabras faltantes.</span>}
          </div>
        </div>
      </div>
    </div>
  );
};
