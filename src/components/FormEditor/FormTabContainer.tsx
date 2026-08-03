import React from 'react';
import type { CVData } from '../../domain/models/cv';
import type { AtsAnalysisResult } from '../../domain/models/ats';
import { PersonalInfoForm } from './PersonalInfoForm';
import { ExperienceForm } from './ExperienceForm';
import { EducationForm } from './EducationForm';
import { SkillsForm } from './SkillsForm';
import { ProjectsForm } from './ProjectsForm';
import { AtsKeywordsForm } from './AtsKeywordsForm';
import { User, Briefcase, GraduationCap, Cpu, FolderGit2, Target } from 'lucide-react';

interface FormTabContainerProps {
  cvData: CVData;
  atsAnalysis: AtsAnalysisResult;
  onUpdateCV: (updated: CVData) => void;
}

export const FormTabContainer: React.FC<FormTabContainerProps> = ({
  cvData,
  atsAnalysis,
  onUpdateCV,
}) => {
  const [activeTab, setActiveTab] = React.useState<string>('personal');

  const tabs = [
    { id: 'personal', label: 'Contacto', icon: User },
    { id: 'experience', label: 'Experiencia', icon: Briefcase, count: cvData.experience.length },
    { id: 'education', label: 'Educación', icon: GraduationCap, count: cvData.education.length },
    { id: 'skills', label: 'Habilidades', icon: Cpu, count: cvData.skillCategories.length },
    { id: 'projects', label: 'Proyectos', icon: FolderGit2, count: cvData.projects.length },
    { id: 'ats', label: 'Palabras ATS', icon: Target, badge: `${atsAnalysis.foundKeywords.length}/${(cvData.targetJobKeywords || []).length}` },
  ];

  return (
    <div className="form-tab-container">
      {/* Tab Header Buttons */}
      <div className="form-tabs-header">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
              {tab.count !== undefined && <span className="tab-count">{tab.count}</span>}
              {tab.badge && <span className="tab-badge">{tab.badge}</span>}
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="form-tabs-body">
        {activeTab === 'personal' && (
          <PersonalInfoForm
            data={cvData.personalInfo}
            onChange={(personalInfo) => onUpdateCV({ ...cvData, personalInfo })}
          />
        )}

        {activeTab === 'experience' && (
          <ExperienceForm
            items={cvData.experience}
            onChange={(experience) => onUpdateCV({ ...cvData, experience })}
          />
        )}

        {activeTab === 'education' && (
          <EducationForm
            items={cvData.education}
            onChange={(education) => onUpdateCV({ ...cvData, education })}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsForm
            categories={cvData.skillCategories}
            onChange={(skillCategories) => onUpdateCV({ ...cvData, skillCategories })}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsForm
            items={cvData.projects}
            onChange={(projects) => onUpdateCV({ ...cvData, projects })}
          />
        )}

        {activeTab === 'ats' && (
          <AtsKeywordsForm
            keywords={cvData.targetJobKeywords || []}
            foundKeywords={atsAnalysis.foundKeywords}
            missingKeywords={atsAnalysis.missingKeywords}
            onChange={(targetJobKeywords) => onUpdateCV({ ...cvData, targetJobKeywords })}
          />
        )}
      </div>
    </div>
  );
};
