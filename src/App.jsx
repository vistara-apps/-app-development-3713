import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import DocumentAnalysis from './components/DocumentAnalysis';
import FrameworkApplication from './components/FrameworkApplication';
import ScenarioSimulation from './components/ScenarioSimulation';
import Collaboration from './components/Collaboration';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState(null);

  const handleCreateProject = (project) => {
    const newProject = {
      ...project,
      projectId: Date.now().toString(),
      createdAt: new Date().toISOString(),
      currentStage: 'document-analysis',
      insights: [],
      scenarios: [],
      decisions: []
    };
    setProjects(prev => [...prev, newProject]);
    setCurrentProject(newProject);
    setCurrentView('document-analysis');
  };

  const handleUpdateProject = (updatedProject) => {
    setProjects(prev => prev.map(p => 
      p.projectId === updatedProject.projectId ? updatedProject : p
    ));
    setCurrentProject(updatedProject);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            projects={projects}
            onCreateProject={handleCreateProject}
            onSelectProject={(project) => {
              setCurrentProject(project);
              setCurrentView('document-analysis');
            }}
          />
        );
      case 'document-analysis':
        return (
          <DocumentAnalysis
            project={currentProject}
            onUpdateProject={handleUpdateProject}
            onNext={() => setCurrentView('framework-application')}
          />
        );
      case 'framework-application':
        return (
          <FrameworkApplication
            project={currentProject}
            onUpdateProject={handleUpdateProject}
            onNext={() => setCurrentView('scenario-simulation')}
          />
        );
      case 'scenario-simulation':
        return (
          <ScenarioSimulation
            project={currentProject}
            onUpdateProject={handleUpdateProject}
            onNext={() => setCurrentView('collaboration')}
          />
        );
      case 'collaboration':
        return (
          <Collaboration
            project={currentProject}
            onUpdateProject={handleUpdateProject}
          />
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell 
      currentView={currentView} 
      onNavigate={setCurrentView}
      currentProject={currentProject}
    >
      {renderCurrentView()}
    </AppShell>
  );
}

export default App;