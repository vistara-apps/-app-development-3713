import React, { useState } from 'react';
import { TrendingUp, DollarSign, AlertTriangle, Play, ChevronRight } from 'lucide-react';

function ScenarioSimulation({ project, onUpdateProject, onNext }) {
  const [scenarios, setScenarios] = useState(project?.scenarios || []);
  const [newScenario, setNewScenario] = useState({
    scenarioName: '',
    description: '',
    inputs: {
      marketGrowthRate: 5,
      investmentAmount: 100000,
      timeHorizon: 12,
      riskTolerance: 'medium'
    }
  });
  const [isSimulating, setIsSimulating] = useState(false);
  const [selectedScenario, setSelectedScenario] = useState(null);

  const handleInputChange = (field, value) => {
    setNewScenario(prev => ({
      ...prev,
      inputs: { ...prev.inputs, [field]: value }
    }));
  };

  const runSimulation = async (scenarioData) => {
    setIsSimulating(true);
    
    // Simulate AI-powered scenario analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const { inputs } = scenarioData;
    
    // Mock ROI calculation based on inputs
    const baseROI = inputs.marketGrowthRate * 2 + (inputs.investmentAmount / 10000);
    const timeAdjustment = Math.max(0.5, inputs.timeHorizon / 24);
    const riskAdjustment = {
      low: 0.8,
      medium: 1.0,
      high: 1.3
    }[inputs.riskTolerance];
    
    const projectedROI = baseROI * timeAdjustment * riskAdjustment;
    const confidence = Math.random() * 0.3 + 0.7; // 70-100%
    
    const simulatedOutcome = {
      revenueProjection: inputs.investmentAmount * (1 + projectedROI / 100),
      marketShareIncrease: Math.min(projectedROI / 2, 15),
      timeToBreakeven: Math.max(3, inputs.timeHorizon / 2),
      successProbability: confidence
    };
    
    const riskAssessment = {
      marketRisk: Math.random() * 0.4 + 0.1,
      operationalRisk: Math.random() * 0.3 + 0.1,
      financialRisk: Math.random() * 0.5 + 0.2,
      overallRisk: inputs.riskTolerance === 'high' ? 'High' : 
                   inputs.riskTolerance === 'low' ? 'Low' : 'Medium'
    };
    
    const newScenarioResult = {
      scenarioId: Date.now().toString(),
      ...scenarioData,
      simulatedOutcome,
      roiEstimate: projectedROI,
      riskAssessment,
      createdAt: new Date().toISOString()
    };
    
    setScenarios(prev => [...prev, newScenarioResult]);
    
    const updatedProject = {
      ...project,
      scenarios: [...scenarios, newScenarioResult],
      currentStage: 'collaboration'
    };
    
    onUpdateProject(updatedProject);
    setIsSimulating(false);
    
    // Reset form
    setNewScenario({
      scenarioName: '',
      description: '',
      inputs: {
        marketGrowthRate: 5,
        investmentAmount: 100000,
        timeHorizon: 12,
        riskTolerance: 'medium'
      }
    });
  };

  const handleCreateScenario = () => {
    if (newScenario.scenarioName.trim()) {
      runSimulation(newScenario);
    }
  };

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary mb-2">Scenario Simulation</h1>
          <p className="text-textSecondary">
            Model different strategic scenarios and predict outcomes based on your insights.
          </p>
        </div>
        {scenarios.length > 0 && (
          <button 
            onClick={onNext}
            className="btn-accent flex items-center space-x-2 mt-4 sm:mt-0"
          >
            <span>Start Collaboration</span>
            <ChevronRight size={16} />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scenario Creation */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Create New Scenario</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Scenario Name
              </label>
              <input
                type="text"
                value={newScenario.scenarioName}
                onChange={(e) => setNewScenario(prev => ({ ...prev, scenarioName: e.target.value }))}
                className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="e.g., Aggressive Market Expansion"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">
                Description
              </label>
              <textarea
                value={newScenario.description}
                onChange={(e) => setNewScenario(prev => ({ ...prev, description: e.target.value }))}
                className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent h-20 resize-none"
                placeholder="Describe the strategic scenario..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Market Growth Rate (%)
                </label>
                <input
                  type="number"
                  min="0"
                  max="50"
                  value={newScenario.inputs.marketGrowthRate}
                  onChange={(e) => handleInputChange('marketGrowthRate', parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Investment Amount ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="10000"
                  value={newScenario.inputs.investmentAmount}
                  onChange={(e) => handleInputChange('investmentAmount', parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Time Horizon (months)
                </label>
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={newScenario.inputs.timeHorizon}
                  onChange={(e) => handleInputChange('timeHorizon', parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Risk Tolerance
                </label>
                <select
                  value={newScenario.inputs.riskTolerance}
                  onChange={(e) => handleInputChange('riskTolerance', e.target.value)}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="low">Low Risk</option>
                  <option value="medium">Medium Risk</option>
                  <option value="high">High Risk</option>
                </select>
              </div>
            </div>

            <button
              onClick={handleCreateScenario}
              disabled={!newScenario.scenarioName.trim() || isSimulating}
              className="w-full btn-accent flex items-center justify-center space-x-2 mt-6"
            >
              <Play size={16} />
              <span>{isSimulating ? 'Running Simulation...' : 'Run Simulation'}</span>
            </button>
          </div>
        </div>

        {/* Scenario Results */}
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-textPrimary mb-4">
            Simulation Results ({scenarios.length})
          </h3>

          {scenarios.length === 0 ? (
            <div className="text-center py-8">
              <TrendingUp className="mx-auto text-textSecondary mb-4" size={48} />
              <div className="text-textSecondary mb-2">No simulations yet</div>
              <div className="text-sm text-textSecondary">
                Create and run your first scenario simulation to see predicted outcomes.
              </div>
            </div>
          ) : (
            <div className="space-y-4 max-h-96 overflow-auto">
              {scenarios.map((scenario) => (
                <div
                  key={scenario.scenarioId}
                  className="border border-border rounded-lg p-4 cursor-pointer hover:bg-surface/50 transition-colors"
                  onClick={() => setSelectedScenario(scenario)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-textPrimary">{scenario.scenarioName}</h4>
                    <div className={`
                      px-2 py-1 rounded-full text-xs font-medium
                      ${scenario.riskAssessment.overallRisk === 'Low' ? 'bg-green-500/10 text-green-400' :
                        scenario.riskAssessment.overallRisk === 'High' ? 'bg-red-500/10 text-red-400' :
                        'bg-yellow-500/10 text-yellow-400'
                      }
                    `}>
                      {scenario.riskAssessment.overallRisk} Risk
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div className="flex items-center space-x-2">
                      <DollarSign size={16} className="text-accent" />
                      <div>
                        <div className="text-xs text-textSecondary">Projected ROI</div>
                        <div className="text-sm font-medium text-textPrimary">
                          {scenario.roiEstimate.toFixed(1)}%
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <TrendingUp size={16} className="text-primary" />
                      <div>
                        <div className="text-xs text-textSecondary">Success Rate</div>
                        <div className="text-sm font-medium text-textPrimary">
                          {Math.round(scenario.simulatedOutcome.successProbability * 100)}%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Scenario Details Modal */}
      {selectedScenario && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-lg w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-modal">
            <div className="p-6 border-b border-border">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-textPrimary">{selectedScenario.scenarioName}</h3>
                <button
                  onClick={() => setSelectedScenario(null)}
                  className="text-textSecondary hover:text-textPrimary"
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6 overflow-auto">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <h4 className="text-sm font-medium text-textSecondary mb-3">Projected Outcomes</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-textSecondary">Revenue Projection:</span>
                      <span className="text-textPrimary font-medium">
                        ${selectedScenario.simulatedOutcome.revenueProjection.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-textSecondary">Market Share Increase:</span>
                      <span className="text-textPrimary font-medium">
                        {selectedScenario.simulatedOutcome.marketShareIncrease.toFixed(1)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-textSecondary">Time to Breakeven:</span>
                      <span className="text-textPrimary font-medium">
                        {selectedScenario.simulatedOutcome.timeToBreakeven.toFixed(0)} months
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-textSecondary">ROI Estimate:</span>
                      <span className="text-accent font-medium">
                        {selectedScenario.roiEstimate.toFixed(1)}%
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-medium text-textSecondary mb-3">Risk Assessment</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-textSecondary">Market Risk:</span>
                      <span className="text-textPrimary font-medium">
                        {Math.round(selectedScenario.riskAssessment.marketRisk * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-textSecondary">Operational Risk:</span>
                      <span className="text-textPrimary font-medium">
                        {Math.round(selectedScenario.riskAssessment.operationalRisk * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-textSecondary">Financial Risk:</span>
                      <span className="text-textPrimary font-medium">
                        {Math.round(selectedScenario.riskAssessment.financialRisk * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-textSecondary">Overall Risk:</span>
                      <span className={`font-medium ${
                        selectedScenario.riskAssessment.overallRisk === 'Low' ? 'text-green-400' :
                        selectedScenario.riskAssessment.overallRisk === 'High' ? 'text-red-400' :
                        'text-yellow-400'
                      }`}>
                        {selectedScenario.riskAssessment.overallRisk}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-textSecondary mb-3">Input Parameters</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-textSecondary">Market Growth Rate:</span>
                    <span className="text-textPrimary">{selectedScenario.inputs.marketGrowthRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textSecondary">Investment Amount:</span>
                    <span className="text-textPrimary">${selectedScenario.inputs.investmentAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textSecondary">Time Horizon:</span>
                    <span className="text-textPrimary">{selectedScenario.inputs.timeHorizon} months</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-textSecondary">Risk Tolerance:</span>
                    <span className="text-textPrimary">{selectedScenario.inputs.riskTolerance}</span>
                  </div>
                </div>
              </div>

              {selectedScenario.description && (
                <div className="mt-6">
                  <h4 className="text-sm font-medium text-textSecondary mb-2">Description</h4>
                  <p className="text-textPrimary text-sm">{selectedScenario.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ScenarioSimulation;