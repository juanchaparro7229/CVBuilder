import React from 'react';
import type { AtsAnalysisResult } from '../domain/models/ats';
import { Sparkles, CheckCircle2, AlertTriangle, AlertCircle, TrendingUp, BarChart2 } from 'lucide-react';

interface AtsScorePanelProps {
  analysis: AtsAnalysisResult;
}

export const AtsScorePanel: React.FC<AtsScorePanelProps> = ({ analysis }) => {
  const getScoreColor = (score: number) => {
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="ats-score-panel">
      <div className="panel-header">
        <h3 className="panel-title">
          <Sparkles size={18} color={getScoreColor(analysis.overallScore)} />
          Análisis ATS Real-Time
        </h3>
        <span className="word-count-badge">
          {analysis.wordCount} Palabras
        </span>
      </div>

      {/* Main Meter */}
      <div className="score-ring-container">
        <div className="score-ring" style={{ borderColor: getScoreColor(analysis.overallScore) }}>
          <span className="score-value" style={{ color: getScoreColor(analysis.overallScore) }}>
            {analysis.overallScore}%
          </span>
          <span className="score-label">Compatibilidad</span>
        </div>

        <div className="score-summary-stats">
          <div className="stat-pill">
            <TrendingUp size={14} />
            <span>Métricas Cuantitativas: <strong>{analysis.quantifiedAchievementsCount}</strong></span>
          </div>
          <div className="stat-pill">
            <BarChart2 size={14} />
            <span>Palabras Clave: <strong>{analysis.foundKeywords.length} Encontradas</strong></span>
          </div>
        </div>
      </div>

      {/* Section Score Bars */}
      <div className="section-bars">
        <div className="bar-item">
          <div className="bar-label">
            <span>Información de Contacto</span>
            <span>{analysis.sectionScores.contactInfo}%</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${analysis.sectionScores.contactInfo}%`, background: getScoreColor(analysis.sectionScores.contactInfo) }} />
          </div>
        </div>

        <div className="bar-item">
          <div className="bar-label">
            <span>Perfil Profesional</span>
            <span>{analysis.sectionScores.summary}%</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${analysis.sectionScores.summary}%`, background: getScoreColor(analysis.sectionScores.summary) }} />
          </div>
        </div>

        <div className="bar-item">
          <div className="bar-label">
            <span>Experiencia Laboral</span>
            <span>{analysis.sectionScores.experience}%</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${analysis.sectionScores.experience}%`, background: getScoreColor(analysis.sectionScores.experience) }} />
          </div>
        </div>

        <div className="bar-item">
          <div className="bar-label">
            <span>Habilidades Técnicas</span>
            <span>{analysis.sectionScores.skills}%</span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${analysis.sectionScores.skills}%`, background: getScoreColor(analysis.sectionScores.skills) }} />
          </div>
        </div>
      </div>

      {/* Actionable Suggestions */}
      <div className="suggestions-list">
        <h4 className="suggestions-title">Recomendaciones de Optimización ({analysis.suggestions.length})</h4>
        {analysis.suggestions.map((sug) => (
          <div key={sug.id} className={`suggestion-card ${sug.type}`}>
            <div className="sug-header">
              {sug.type === 'critical' && <AlertCircle size={15} color="#ef4444" />}
              {sug.type === 'warning' && <AlertTriangle size={15} color="#f59e0b" />}
              {sug.type === 'success' && <CheckCircle2 size={15} color="#10b981" />}
              <span className="sug-section">{sug.section}</span>
            </div>
            <p className="sug-message">{sug.message}</p>
            <p className="sug-recommendation">💡 {sug.recommendation}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
