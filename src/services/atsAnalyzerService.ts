import type { CVData } from '../domain/models/cv';
import type { AtsAnalysisResult, AtsSuggestion } from '../domain/models/ats';

export class AtsAnalyzerService {
  public static analyze(cv: CVData): AtsAnalysisResult {
    const suggestions: AtsSuggestion[] = [];

    // 1. Contact Info Analysis
    let contactScore = 0;
    const info = cv.personalInfo;
    if (info.fullName.trim()) contactScore += 30;
    if (info.email.trim() && info.email.includes('@')) contactScore += 35;
    if (info.phone.trim()) contactScore += 20;
    if (info.location.trim()) contactScore += 15;

    if (!info.email) {
      suggestions.push({
        id: 'contact-email',
        type: 'critical',
        section: 'Información de Contacto',
        message: 'Falta dirección de correo electrónico válida.',
        recommendation: 'Los sistemas ATS descartan CVs sin un email claro para la comunicación.',
      });
    }
    if (!info.phone) {
      suggestions.push({
        id: 'contact-phone',
        type: 'warning',
        section: 'Información de Contacto',
        message: 'No agregaste número de teléfono.',
        recommendation: 'Añade tu número telefónico principal con código de país.',
      });
    }

    // 2. Summary Analysis
    let summaryScore = 0;
    const summaryWords = info.summary ? info.summary.trim().split(/\s+/).length : 0;
    if (summaryWords >= 30 && summaryWords <= 100) {
      summaryScore = 100;
    } else if (summaryWords > 0 && summaryWords < 30) {
      summaryScore = 60;
      suggestions.push({
        id: 'summary-short',
        type: 'warning',
        section: 'Perfil Profesional',
        message: 'El resumen profesional es muy breve (menos de 30 palabras).',
        recommendation: 'Detalla tu experiencia principal, tecnologías destacadas y logros para mejorar el matching inicial.',
      });
    } else {
      summaryScore = 0;
      suggestions.push({
        id: 'summary-missing',
        type: 'critical',
        section: 'Perfil Profesional',
        message: 'Falta un resumen profesional en la cabecera.',
        recommendation: 'Incluye un perfil de 3 a 5 líneas con palabras clave del puesto al que aspiras.',
      });
    }

    // 3. Experience & Quantified Metrics Analysis
    let expScore = 0;
    let quantifiedCount = 0;
    let totalText = info.summary + ' ';

    if (cv.experience.length === 0) {
      suggestions.push({
        id: 'exp-empty',
        type: 'critical',
        section: 'Experiencia Laboral',
        message: 'No has registrado experiencia laboral.',
        recommendation: 'Añade al menos 1 o 2 posiciones previas o proyectos de alta relevancia.',
      });
    } else {
      expScore = Math.min(100, cv.experience.length * 40);

      cv.experience.forEach((exp) => {
        totalText += `${exp.position} ${exp.company} ${exp.description} ${(exp.highlights || []).join(' ')} `;
        
        // Count numbers, %, $ in highlights
        (exp.highlights || []).forEach((hl) => {
          if (/\b\d+(%|\$|k|M|\+|x|\s?palabras|\s?usuarios|\s?meses)?\b/i.test(hl)) {
            quantifiedCount++;
          }
        });
      });

      if (quantifiedCount === 0) {
        suggestions.push({
          id: 'exp-metrics',
          type: 'warning',
          section: 'Experiencia Laboral',
          message: 'No se detectaron métricas cuantitativas en los logros.',
          recommendation: 'Usa números, porcentajes o dólares (ej. "Aumenté las ventas en un 25%", "Reduje costos en $10k"). ATS prioriza logros medibles.',
        });
      } else {
        suggestions.push({
          id: 'exp-metrics-good',
          type: 'success',
          section: 'Experiencia Laboral',
          message: `Excelente: Detectamos ${quantifiedCount} logros cuantitativos con métricas concretas.`,
          recommendation: 'Mantén esta estructura orientada a resultados numéricos.',
        });
      }
    }

    // 4. Education Score
    let eduScore = cv.education.length > 0 ? 100 : 30;
    if (cv.education.length === 0) {
      suggestions.push({
        id: 'edu-missing',
        type: 'warning',
        section: 'Educación',
        message: 'La sección de Educación está vacía.',
        recommendation: 'Añade tu título universitario, cursos o certificaciones académicas.',
      });
    }

    // 5. Skills Score
    const allSkills: string[] = [];
    cv.skillCategories.forEach((cat) => {
      cat.skills.forEach((s) => allSkills.push(s.toLowerCase()));
    });

    let skillsScore = Math.min(100, allSkills.length * 12);
    if (allSkills.length < 5) {
      suggestions.push({
        id: 'skills-few',
        type: 'warning',
        section: 'Habilidades & Competencias',
        message: 'Tienes menos de 5 habilidades registradas.',
        recommendation: 'Añade habilidades clave técnicas y blandas específicas de la vacante deseada.',
      });
    }

    // 6. Keywords Match Engine
    const targetKeywords = cv.targetJobKeywords || [];
    const foundKeywords: string[] = [];
    const missingKeywords: string[] = [];
    const fullNormalizedText = totalText.toLowerCase() + ' ' + allSkills.join(' ');

    targetKeywords.forEach((kw) => {
      if (kw.trim()) {
        const cleanKw = kw.trim().toLowerCase();
        if (fullNormalizedText.includes(cleanKw)) {
          foundKeywords.push(kw);
        } else {
          missingKeywords.push(kw);
        }
      }
    });

    let keywordsMatchScore = 100;
    if (targetKeywords.length > 0) {
      keywordsMatchScore = Math.round((foundKeywords.length / targetKeywords.length) * 100);

      if (missingKeywords.length > 0) {
        suggestions.push({
          id: 'kw-missing',
          type: 'warning',
          section: 'Palabras Clave ATS',
          message: `Te faltan ${missingKeywords.length} palabras clave de la oferta en tu CV.`,
          recommendation: `Intenta incorporar naturalmente: ${missingKeywords.slice(0, 5).join(', ')}.`,
        });
      }
    }

    // Total Word Count
    const totalWordCount = fullNormalizedText.split(/\s+/).filter(Boolean).length;

    // Overall Score Calculation (weighted)
    const overallScore = Math.round(
      contactScore * 0.2 +
      summaryScore * 0.15 +
      expScore * 0.25 +
      eduScore * 0.1 +
      skillsScore * 0.15 +
      keywordsMatchScore * 0.15
    );

    return {
      overallScore,
      sectionScores: {
        contactInfo: contactScore,
        summary: summaryScore,
        experience: expScore,
        education: eduScore,
        skills: skillsScore,
        keywordsMatch: keywordsMatchScore,
      },
      foundKeywords,
      missingKeywords,
      suggestions,
      wordCount: totalWordCount,
      quantifiedAchievementsCount: quantifiedCount,
    };
  }
}
