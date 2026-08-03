import type { CVData } from '../../domain/models/cv';
import juanChaparroPreset from '../presets/juan_chaparro.json';
import softwareEngineerPreset from '../presets/software_engineer.json';
import executiveManagerPreset from '../presets/executive_manager.json';
import creativeDesignerPreset from '../presets/creative_designer.json';
import atsStandardPreset from '../presets/ats_standard.json';

const STORAGE_KEY = 'cvats_saved_cvs_v1';
const ACTIVE_ID_KEY = 'cvats_active_cv_id';

export class CVRepository {
  private presets: CVData[] = [
    juanChaparroPreset as unknown as CVData,
    softwareEngineerPreset as unknown as CVData,
    executiveManagerPreset as unknown as CVData,
    creativeDesignerPreset as unknown as CVData,
    atsStandardPreset as unknown as CVData,
  ];

  public getPresets(): CVData[] {
    return this.presets;
  }

  public getSavedCVs(): CVData[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) return [];
      return JSON.parse(data) as CVData[];
    } catch (e) {
      console.error('Error loading saved CVs from LocalStorage', e);
      return [];
    }
  }

  public getCVById(id: string): CVData | null {
    // 1. Check presets first so disk JSON changes take effect immediately
    const foundPreset = this.presets.find((item) => item.id === id);
    if (foundPreset) return foundPreset;

    // 2. Check user saved custom CVs
    const saved = this.getSavedCVs();
    const foundSaved = saved.find((item) => item.id === id);
    if (foundSaved) return foundSaved;

    return null;
  }

  public reloadFreshPreset(id: string): CVData | null {
    const foundPreset = this.presets.find((item) => item.id === id);
    if (foundPreset) {
      // Clear old saved cache in localStorage for this preset
      const savedList = this.getSavedCVs();
      const filtered = savedList.filter((item) => item.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered, null, 2));
      return foundPreset;
    }
    return null;
  }

  public saveCV(cv: CVData): void {
    const updatedCV = {
      ...cv,
      updatedAt: new Date().toISOString(),
    };

    const savedList = this.getSavedCVs();
    const index = savedList.findIndex((item) => item.id === updatedCV.id);

    if (index >= 0) {
      savedList[index] = updatedCV;
    } else {
      savedList.push(updatedCV);
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedList, null, 2));
    localStorage.setItem(ACTIVE_ID_KEY, updatedCV.id);
  }

  public deleteCV(id: string): void {
    const savedList = this.getSavedCVs();
    const filtered = savedList.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered, null, 2));
  }

  public getActiveCVId(): string {
    return localStorage.getItem(ACTIVE_ID_KEY) || this.presets[0].id;
  }

  public setActiveCVId(id: string): void {
    localStorage.setItem(ACTIVE_ID_KEY, id);
  }

  public exportToJsonFile(cv: CVData): void {
    const fileName = `${cv.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_cv.json`;
    const jsonString = JSON.stringify(cv, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  public parseAndValidateJson(jsonStr: string): CVData {
    const parsed = JSON.parse(jsonStr);
    
    // Basic structure check & backfilling missing fields if necessary
    if (!parsed.personalInfo || typeof parsed.personalInfo !== 'object') {
      throw new Error('El JSON no tiene una estructura válida de información personal (personalInfo).');
    }

    const validated: CVData = {
      id: parsed.id || `cv-custom-${Date.now()}`,
      title: parsed.title || 'CV Importado',
      updatedAt: new Date().toISOString(),
      personalInfo: {
        fullName: parsed.personalInfo.fullName || '',
        jobTitle: parsed.personalInfo.jobTitle || '',
        email: parsed.personalInfo.email || '',
        phone: parsed.personalInfo.phone || '',
        location: parsed.personalInfo.location || '',
        website: parsed.personalInfo.website || '',
        linkedin: parsed.personalInfo.linkedin || '',
        github: parsed.personalInfo.github || '',
        summary: parsed.personalInfo.summary || '',
        photoUrl: parsed.personalInfo.photoUrl || '',
      },
      experience: Array.isArray(parsed.experience) ? parsed.experience : [],
      education: Array.isArray(parsed.education) ? parsed.education : [],
      skillCategories: Array.isArray(parsed.skillCategories) ? parsed.skillCategories : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      certifications: Array.isArray(parsed.certifications) ? parsed.certifications : [],
      languages: Array.isArray(parsed.languages) ? parsed.languages : [],
      customSections: Array.isArray(parsed.customSections) ? parsed.customSections : [],
      targetJobKeywords: Array.isArray(parsed.targetJobKeywords) ? parsed.targetJobKeywords : [],
      selectedTemplateId: parsed.selectedTemplateId || 'modern-tech',
      styleOptions: parsed.styleOptions || {
        primaryColor: '#2563eb',
        secondaryColor: '#1e293b',
        textColor: '#0f172a',
        backgroundColor: '#ffffff',
        fontFamily: 'Inter',
        fontSize: 'medium',
        spacing: 'normal',
        showPhoto: true,
      },
    };

    return validated;
  }
}

export const cvRepository = new CVRepository();
