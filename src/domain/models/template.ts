import React from 'react';
import type { CVData } from './cv';

export type TemplateCategory = 'Modern' | 'Executive' | 'Creative' | 'ATS-Friendly' | 'Academic';

export interface TemplateMetadata {
  id: string;
  name: string;
  category: TemplateCategory;
  description: string;
  thumbnailBadge: string;
  accentColor: string;
  atsScore: number; // Estimated baseline ATS score (e.g. 98%)
  features: string[];
  component: React.ComponentType<{ data: CVData }>;
}
