export interface AtsSuggestion {
  id: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  section: string;
  message: string;
  recommendation: string;
}

export interface AtsAnalysisResult {
  overallScore: number; // 0 - 100
  sectionScores: {
    contactInfo: number;
    summary: number;
    experience: number;
    education: number;
    skills: number;
    keywordsMatch: number;
  };
  foundKeywords: string[];
  missingKeywords: string[];
  suggestions: AtsSuggestion[];
  wordCount: number;
  quantifiedAchievementsCount: number;
}
