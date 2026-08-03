import type { TemplateMetadata } from '../domain/models/template';
import { ModernTechTemplate } from './ModernTechTemplate';
import { ExecutiveEleganceTemplate } from './ExecutiveEleganceTemplate';
import { CreativeMinimalTemplate } from './CreativeMinimalTemplate';
import { AtsMasterTemplate } from './AtsMasterTemplate';
import { AcademicTechnicalTemplate } from './AcademicTechnicalTemplate';

export const TEMPLATES_REGISTRY: TemplateMetadata[] = [
  {
    id: 'modern-tech',
    name: 'Modern Tech & Software',
    category: 'Modern',
    description: 'Diseño limpio contemporáneo con tarjetas de tecnologías y sidebar dinámico.',
    thumbnailBadge: 'Popular',
    accentColor: '#2563eb',
    atsScore: 94,
    features: ['Estructura limpia', 'Badges de habilidades', 'Header moderno', 'Alta legibilidad'],
    component: ModernTechTemplate,
  },
  {
    id: 'executive-elegance',
    name: 'Executive & Director',
    category: 'Executive',
    description: 'Estilo formal y sofisticado para posiciones gerenciales y directivas.',
    thumbnailBadge: 'Corporativo',
    accentColor: '#1e3a8a',
    atsScore: 92,
    features: ['Tipografía ejecutiva', 'Enfoque en métricas', 'Diseño sobrio', 'Jerarquía distinguida'],
    component: ExecutiveEleganceTemplate,
  },
  {
    id: 'creative-minimal',
    name: 'Creative Studio & UX',
    category: 'Creative',
    description: 'Layout asimétrico en 2 columnas ideal para diseñadores y creadores de producto.',
    thumbnailBadge: 'Diseño',
    accentColor: '#0d9488',
    atsScore: 88,
    features: ['Dos columnas', 'Sidebar visual', 'Fondo destacado', 'Proyectos visuales'],
    component: CreativeMinimalTemplate,
  },
  {
    id: 'ats-master',
    name: 'ATS Master Standard',
    category: 'ATS-Friendly',
    description: '100% optimizado para superar filtros de software ATS (Taleo, Workday, Greenhouse).',
    thumbnailBadge: '100% ATS',
    accentColor: '#16a34a',
    atsScore: 99,
    features: ['1 sola columna', 'Cero tablas/marcos', 'Etiquetas estándar', 'Máximo parser score'],
    component: AtsMasterTemplate,
  },
  {
    id: 'academic-tech',
    name: 'Academic & Research',
    category: 'Academic',
    description: 'Estructura detallada para investigadores, docentes y científicos de datos.',
    thumbnailBadge: 'Académico',
    accentColor: '#475569',
    atsScore: 95,
    features: ['Educación priorizada', 'Publicaciones', 'Proyectos de investigación', 'Formato formal'],
    component: AcademicTechnicalTemplate,
  },
];

export function getTemplateById(id: string): TemplateMetadata {
  const template = TEMPLATES_REGISTRY.find((t) => t.id === id);
  return template || TEMPLATES_REGISTRY[0];
}
