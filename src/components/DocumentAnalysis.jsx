import React, { useState } from 'react';
import { Upload, FileText, Trash2, Eye, Lightbulb, ChevronRight } from 'lucide-react';

function DocumentAnalysis({ project, onUpdateProject, onNext }) {
  const [documents, setDocuments] = useState(project?.documents || []);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);

  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    const newDocuments = files.map(file => ({
      documentId: Date.now() + Math.random(),
      fileName: file.name,
      fileType: file.type,
      uploadDate: new Date().toISOString(),
      file: file,
      processed: false,
      processedInsights: []
    }));
    
    setDocuments(prev => [...prev, ...newDocuments]);
  };

  const analyzeDocument = async (doc) => {
    setAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockInsights = [
      {
        insightId: Date.now() + Math.random(),
        insightText: "Market growth opportunity identified in emerging regions with 25% projected increase",
        insightType: "opportunity",
        sourceDocumentSegment: `${doc.fileName}:page-1`,
        confidence: 0.85
      },
      {
        insightId: Date.now() + Math.random() + 1,
        insightText: "Competitive threat from new market entrants with lower pricing strategies",
        insightType: "threat",
        sourceDocumentSegment: `${doc.fileName}:page-2`,
        confidence: 0.78
      },
      {
        insightId: Date.now() + Math.random() + 2,
        insightText: "Strong brand recognition provides sustainable competitive advantage",
        insightType: "strength",
        sourceDocumentSegment: `${doc.fileName}:page-3`,
        confidence: 0.92
      }
    ];

    const updatedDoc = {
      ...doc,
      processed: true,
      processedInsights: mockInsights,
      processedText: "Sample processed text content from the document..."
    };

    setDocuments(prev => prev.map(d => d.documentId === doc.documentId ? updatedDoc : d));
    
    // Update project with insights
    const updatedProject = {
      ...project,
      documents: documents.map(d => d.documentId === doc.documentId ? updatedDoc : d),
      insights: [...(project.insights || []), ...mockInsights],
      currentStage: 'framework-application'
    };
    
    onUpdateProject(updatedProject);
    setAnalyzing(false);
  };

  const removeDocument = (docId) => {
    setDocuments(prev => prev.filter(d => d.documentId !== docId));
  };

  const allInsights = documents.flatMap(doc => doc.processedInsights || []);
  const hasProcessedDocuments = documents.some(doc => doc.processed);

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary mb-2">Document Analysis</h1>
          <p className="text-textSecondary">
            Upload documents to extract insights and identify key strategic information.
          </p>
        </div>
        {hasProcessedDocuments && (
          <button 
            onClick={onNext}
            className="btn-accent flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <span>Apply Framework</span>
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Document Upload */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Upload Documents</h3>
            
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <Upload className="mx-auto text-textSecondary mb-4" size={32} />
              <div className="text-textSecondary mb-2">
                Drag & drop files here, or click to select
              </div>
              <div className="text-xs text-textSecondary mb-4">
                Supports PDF, DOCX, TXT files
              </div>
              <input
                type="file"
                multiple
                accept=".pdf,.docx,.txt"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="btn-primary cursor-pointer inline-block"
              >
                Select Files
              </label>
            </div>

            {/* Document List */}
            {documents.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-medium text-textSecondary mb-3">Uploaded Documents</h4>
                <div className="space-y-2">
                  {documents.map((doc) => (
                    <div key={doc.documentId} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div className="flex items-center space-x-3 flex-1 min-w-0">
                        <FileText size={16} className="text-textSecondary flex-shrink-0" />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm text-textPrimary truncate">{doc.fileName}</div>
                          <div className="text-xs text-textSecondary">
                            {doc.processed ? 'Analyzed' : 'Ready for analysis'}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2 flex-shrink-0">
                        {!doc.processed && (
                          <button
                            onClick={() => analyzeDocument(doc)}
                            disabled={analyzing}
                            className="text-xs btn-primary"
                          >
                            {analyzing ? 'Analyzing...' : 'Analyze'}
                          </button>
                        )}
                        {doc.processed && (
                          <button
                            onClick={() => setSelectedDocument(doc)}
                            className="text-primary hover:text-primary/80"
                          >
                            <Eye size={16} />
                          </button>
                        )}
                        <button
                          onClick={() => removeDocument(doc.documentId)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Insights Panel */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Lightbulb className="text-accent" size={20} />
              <h3 className="text-lg font-semibold text-textPrimary">Generated Insights</h3>
              <span className="text-sm text-textSecondary">({allInsights.length})</span>
            </div>

            {allInsights.length === 0 ? (
              <div className="text-center py-8">
                <Lightbulb className="mx-auto text-textSecondary mb-4" size={48} />
                <div className="text-textSecondary mb-2">No insights generated yet</div>
                <div className="text-sm text-textSecondary">
                  Upload and analyze documents to generate strategic insights.
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {allInsights.map((insight) => (
                  <div key={insight.insightId} className="border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className={`
                        px-2 py-1 rounded-full text-xs font-medium
                        ${insight.insightType === 'opportunity' ? 'bg-green-500/10 text-green-400' :
                          insight.insightType === 'threat' ? 'bg-red-500/10 text-red-400' :
                          insight.insightType === 'strength' ? 'bg-blue-500/10 text-blue-400' :
                          'bg-yellow-500/10 text-yellow-400'
                        }
                      `}>
                        {insight.insightType}
                      </div>
                      <div className="text-xs text-textSecondary">
                        Confidence: {Math.round(insight.confidence * 100)}%
                      </div>
                    </div>
                    <div className="text-textPrimary mb-2">{insight.insightText}</div>
                    <div className="text-xs text-textSecondary">
                      Source: {insight.sourceDocumentSegment}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Document Viewer Modal */}
      {selectedDocument && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-lg w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-modal">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-textPrimary">{selectedDocument.fileName}</h3>
                <button
                  onClick={() => setSelectedDocument(null)}
                  className="text-textSecondary hover:text-textPrimary"
                >
                  ×
                </button>
              </div>
            </div>
            <div className="p-6 overflow-auto max-h-96">
              <div className="text-textSecondary text-sm mb-4">Processed Content:</div>
              <div className="text-textPrimary whitespace-pre-wrap">
                {selectedDocument.processedText}
              </div>
              
              <div className="mt-6">
                <div className="text-textSecondary text-sm mb-4">Extracted Insights:</div>
                <div className="space-y-3">
                  {selectedDocument.processedInsights?.map((insight) => (
                    <div key={insight.insightId} className="p-3 bg-bg rounded-lg">
                      <div className="text-textPrimary text-sm">{insight.insightText}</div>
                      <div className="text-xs text-textSecondary mt-1">
                        Type: {insight.insightType} • Confidence: {Math.round(insight.confidence * 100)}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DocumentAnalysis;