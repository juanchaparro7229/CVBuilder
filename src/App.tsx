import React, { useState, useEffect, useMemo } from 'react';
import type { CVData } from './domain/models/cv';
import { cvRepository } from './data/storage/cvRepository';
import { AtsAnalyzerService } from './services/atsAnalyzerService';
import { PdfExportService } from './services/pdfExportService';
import { Navbar } from './components/Navbar';
import { FormTabContainer } from './components/FormEditor/FormTabContainer';
import { LivePreviewCanvas } from './components/LivePreviewCanvas';
import { AtsScorePanel } from './components/AtsScorePanel';
import { TemplateGalleryModal } from './components/TemplateGalleryModal';
import { JsonEditorModal } from './components/JsonEditorModal';

export const App: React.FC = () => {
  const presets = cvRepository.getPresets();
  
  // Initial state from active saved CV or default preset
  const [cvData, setCvData] = useState<CVData>(() => {
    const activeId = cvRepository.getActiveCVId();
    const found = cvRepository.getCVById(activeId);
    return found || presets[0];
  });

  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);
  const [isJsonModalOpen, setIsJsonModalOpen] = useState(false);

  // Auto-save active CV whenever cvData changes
  useEffect(() => {
    cvRepository.saveCV(cvData);
  }, [cvData]);

  // Real-time ATS Analysis Computation
  const atsAnalysis = useMemo(() => {
    return AtsAnalyzerService.analyze(cvData);
  }, [cvData]);

  const handleSelectPreset = (preset: CVData) => {
    const reloaded = cvRepository.reloadFreshPreset(preset.id);
    const updated = reloaded || preset;
    setCvData(updated);
    cvRepository.setActiveCVId(preset.id);
  };

  const handleReloadCurrentPreset = () => {
    const reloaded = cvRepository.reloadFreshPreset(cvData.id);
    if (reloaded) {
      setCvData(reloaded);
      alert('¡CV recargado exitosamente con los datos más recientes del archivo JSON!');
    }
  };

  const handleExportJson = () => {
    cvRepository.exportToJsonFile(cvData);
  };

  const handleImportJson = (jsonString: string) => {
    try {
      const parsedCV = cvRepository.parseAndValidateJson(jsonString);
      setCvData(parsedCV);
      cvRepository.saveCV(parsedCV);
      alert('¡CV importado exitosamente desde el archivo JSON!');
    } catch (err: any) {
      alert(`Error al importar el archivo JSON: ${err.message}`);
    }
  };

  const handleExportPdf = () => {
    PdfExportService.exportToPdf('cv-print-canvas', cvData.title || 'mi_cv', cvData.styleOptions.pageSize || 'a4');
  };

  return (
    <div className="app-container">
      {/* Layer 5 Header Navbar */}
      <Navbar
        currentCV={cvData}
        presets={presets}
        onSelectPreset={handleSelectPreset}
        onReloadPreset={handleReloadCurrentPreset}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onExportPdf={handleExportPdf}
        onOpenTemplates={() => setIsTemplateModalOpen(true)}
        onOpenJsonEditor={() => setIsJsonModalOpen(true)}
        atsScore={atsAnalysis.overallScore}
      />

      {/* Main 3-Column Workspace */}
      <main className="app-workspace">
        {/* Left Column: Layer 5 Form Editor */}
        <section className="editor-pane">
          <FormTabContainer
            cvData={cvData}
            atsAnalysis={atsAnalysis}
            onUpdateCV={setCvData}
          />
        </section>

        {/* Center Column: Layer 4 Live Template Preview */}
        <section className="preview-pane">
          <LivePreviewCanvas cvData={cvData} />
        </section>

        {/* Right Column: Layer 3 Realtime ATS Score & Optimization */}
        <section className="ats-pane">
          <AtsScorePanel analysis={atsAnalysis} />
        </section>
      </main>

      {/* Layer 4 & 5 Modals */}
      <TemplateGalleryModal
        isOpen={isTemplateModalOpen}
        onClose={() => setIsTemplateModalOpen(false)}
        cvData={cvData}
        onUpdateCV={setCvData}
      />

      <JsonEditorModal
        isOpen={isJsonModalOpen}
        onClose={() => setIsJsonModalOpen(false)}
        cvData={cvData}
        onSaveCVFromJson={(updated) => setCvData(updated)}
      />
    </div>
  );
};

export default App;
