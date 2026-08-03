import React from 'react';
import type { CVData } from '../domain/models/cv';
import { cvRepository } from '../data/storage/cvRepository';
import { X, Copy, Download, Check, RefreshCw } from 'lucide-react';

interface JsonEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  cvData: CVData;
  onSaveCVFromJson: (updatedCV: CVData) => void;
}

export const JsonEditorModal: React.FC<JsonEditorModalProps> = ({
  isOpen,
  onClose,
  cvData,
  onSaveCVFromJson,
}) => {
  if (!isOpen) return null;

  const [jsonContent, setJsonContent] = React.useState<string>(
    JSON.stringify(cvData, null, 2)
  );
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState<boolean>(false);

  React.useEffect(() => {
    setJsonContent(JSON.stringify(cvData, null, 2));
    setErrorMsg(null);
  }, [cvData]);

  const handleApplyChanges = () => {
    try {
      const validatedCV = cvRepository.parseAndValidateJson(jsonContent);
      onSaveCVFromJson(validatedCV);
      setErrorMsg(null);
      onClose();
    } catch (e: any) {
      setErrorMsg(e.message || 'Error al procesar el código JSON. Verifica la sintaxis.');
    }
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(jsonContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    try {
      const parsed = JSON.parse(jsonContent);
      cvRepository.exportToJsonFile(parsed);
    } catch (e) {
      cvRepository.exportToJsonFile(cvData);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content json-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Editor de Estructura JSON del Proyecto</h2>
          <button className="btn-icon" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <p style={{ fontSize: '13px', color: '#64748b', margin: '0 0 12px 0' }}>
            Los datos del CV se almacenan en formato JSON dentro de la capa de datos. Puedes modificar directamente la estructura de datos a continuación o copiarla.
          </p>

          {errorMsg && (
            <div className="json-error-banner" style={{ background: '#fef2f2', color: '#dc2626', padding: '10px', borderRadius: '6px', fontSize: '12px', marginBottom: '12px', border: '1px solid #fca5a5' }}>
              ⚠️ {errorMsg}
            </div>
          )}

          <textarea
            className="json-textarea"
            value={jsonContent}
            onChange={(e) => {
              setJsonContent(e.target.value);
              setErrorMsg(null);
            }}
            rows={18}
            spellCheck={false}
          />

          <div className="modal-actions" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px' }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary" onClick={handleCopyJson}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                <span>{copied ? '¡Copiado!' : 'Copiar JSON'}</span>
              </button>

              <button className="btn btn-secondary" onClick={handleDownloadJson}>
                <Download size={16} />
                <span>Guardar archivo .json</span>
              </button>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn btn-secondary" onClick={onClose}>
                Cancelar
              </button>
              <button className="btn btn-primary" onClick={handleApplyChanges}>
                <RefreshCw size={16} />
                <span>Aplicar Cambios JSON</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
