import React, { useState } from 'react';
import { Grid3X3, ChevronRight, CheckCircle, Circle } from 'lucide-react';

const predefinedFrameworks = [
  {
    frameworkId: 'swot',
    name: 'SWOT Analysis',
    description: 'Analyze Strengths, Weaknesses, Opportunities, and Threats',
    templateStructure: {
      strengths: { label: 'Strengths', color: 'blue' },
      weaknesses: { label: 'Weaknesses', color: 'red' },
      opportunities: { label: 'Opportunities', color: 'green' },
      threats: { label: 'Threats', color: 'orange' }
    }
  },
  {
    frameworkId: 'pestle',
    name: 'PESTLE Analysis',
    description: 'Political, Economic, Social, Technological, Legal, Environmental factors',
    templateStructure: {
      political: { label: 'Political', color: 'purple' },
      economic: { label: 'Economic', color: 'green' },
      social: { label: 'Social', color: 'blue' },
      technological: { label: 'Technological', color: 'indigo' },
      legal: { label: 'Legal', color: 'red' },
      environmental: { label: 'Environmental', color: 'emerald' }
    }
  },
  {
    frameworkId: 'porters',
    name: "Porter's Five Forces",
    description: 'Competitive analysis framework',
    templateStructure: {
      rivalry: { label: 'Competitive Rivalry', color: 'red' },
      suppliers: { label: 'Supplier Power', color: 'blue' },
      buyers: { label: 'Buyer Power', color: 'green' },
      substitutes: { label: 'Threat of Substitutes', color: 'orange' },
      newEntrants: { label: 'Threat of New Entrants', color: 'purple' }
    }
  }
];

function FrameworkApplication({ project, onUpdateProject, onNext }) {
  const [selectedFramework, setSelectedFramework] = useState(null);
  const [mappedInsights, setMappedInsights] = useState({});
  const [isApplying, setIsApplying] = useState(false);

  const insights = project?.insights || [];

  const handleFrameworkSelect = (framework) => {
    setSelectedFramework(framework);
    // Initialize mapped insights structure
    const initialMapping = {};
    Object.keys(framework.templateStructure).forEach(category => {
      initialMapping[category] = [];
    });
    setMappedInsights(initialMapping);
  };

  const handleInsightMapping = (insightId, category) => {
    setMappedInsights(prev => {
      const newMapping = { ...prev };
      
      // Remove insight from other categories
      Object.keys(newMapping).forEach(cat => {
        newMapping[cat] = newMapping[cat].filter(id => id !== insightId);
      });
      
      // Add to selected category
      if (category) {
        newMapping[category] = [...newMapping[category], insightId];
      }
      
      return newMapping;
    });
  };

  const applyFramework = async () => {
    setIsApplying(true);
    
    // Simulate framework application
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const updatedProject = {
      ...project,
      frameworkId: selectedFramework.frameworkId,
      mappedInsights,
      currentStage: 'scenario-simulation'
    };
    
    onUpdateProject(updatedProject);
    setIsApplying(false);
  };

  const getInsightById = (id) => insights.find(insight => insight.insightId === id);
  const isMapped = (insightId) => {
    return Object.values(mappedInsights).some(categoryInsights => 
      categoryInsights.includes(insightId)
    );
  };

  const totalMappedInsights = Object.values(mappedInsights).reduce(
    (sum, categoryInsights) => sum + categoryInsights.length, 0
  );

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary mb-2">Framework Application</h1>
          <p className="text-textSecondary">
            Apply strategic frameworks to organize and analyze your insights.
          </p>
        </div>
        {selectedFramework && totalMappedInsights > 0 && (
          <button 
            onClick={onNext}
            className="btn-accent flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <span>Simulate Scenarios</span>
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      {!selectedFramework ? (
        /* Framework Selection */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {predefinedFrameworks.map((framework) => (
            <div
              key={framework.frameworkId}
              className="card p-6 cursor-pointer hover:border-accent/50 transition-colors"
              onClick={() => handleFrameworkSelect(framework)}
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Grid3X3 className="text-primary" size={20} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-textPrimary">{framework.name}</h3>
                </div>
              </div>
              <p className="text-textSecondary text-sm mb-4">{framework.description}</p>
              <div className="flex flex-wrap gap-2">
                {Object.values(framework.templateStructure).map((category, index) => (
                  <span
                    key={index}
                    className={`px-2 py-1 rounded-full text-xs bg-${category.color}-500/10 text-${category.color}-400`}
                  >
                    {category.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Framework Application */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Framework Categories */}
          <div className="lg:col-span-2">
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-textPrimary">
                  {selectedFramework.name}
                </h3>
                <button
                  onClick={() => setSelectedFramework(null)}
                  className="text-textSecondary hover:text-textPrimary text-sm"
                >
                  Change Framework
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(selectedFramework.templateStructure).map(([key, category]) => (
                  <div key={key} className="border border-border rounded-lg p-4">
                    <h4 className={`font-medium text-${category.color}-400 mb-3`}>
                      {category.label}
                    </h4>
                    <div className="space-y-2 min-h-[100px]">
                      {mappedInsights[key]?.map(insightId => {
                        const insight = getInsightById(insightId);
                        return insight ? (
                          <div
                            key={insightId}
                            className="p-2 bg-surface rounded text-sm text-textPrimary border border-border"
                          >
                            {insight.insightText}
                          </div>
                        ) : null;
                      })}
                      {mappedInsights[key]?.length === 0 && (
                        <div className="text-textSecondary text-sm italic">
                          Drag insights here or select from the panel
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {totalMappedInsights > 0 && (
                <div className="mt-6 pt-6 border-t border-border">
                  <button
                    onClick={applyFramework}
                    disabled={isApplying}
                    className="btn-accent w-full"
                  >
                    {isApplying ? 'Applying Framework...' : 'Apply Framework & Continue'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Available Insights */}
          <div className="lg:col-span-1">
            <div className="card p-6">
              <h4 className="font-medium text-textPrimary mb-4">
                Available Insights ({insights.length})
              </h4>
              
              <div className="space-y-3">
                {insights.map((insight) => (
                  <div
                    key={insight.insightId}
                    className={`
                      p-3 border rounded-lg cursor-pointer transition-colors
                      ${isMapped(insight.insightId) 
                        ? 'border-accent bg-accent/5 opacity-50' 
                        : 'border-border hover:border-accent/50'
                      }
                    `}
                  >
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
                      {isMapped(insight.insightId) ? (
                        <CheckCircle size={16} className="text-accent" />
                      ) : (
                        <Circle size={16} className="text-textSecondary" />
                      )}
                    </div>
                    <div className="text-sm text-textPrimary mb-2">{insight.insightText}</div>
                    
                    {!isMapped(insight.insightId) && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {Object.entries(selectedFramework.templateStructure).map(([key, category]) => (
                          <button
                            key={key}
                            onClick={() => handleInsightMapping(insight.insightId, key)}
                            className={`
                              px-2 py-1 rounded text-xs transition-colors
                              bg-${category.color}-500/10 text-${category.color}-400 
                              hover:bg-${category.color}-500/20
                            `}
                          >
                            {category.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default FrameworkApplication;