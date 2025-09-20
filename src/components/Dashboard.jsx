import React, { useState } from 'react';
import { Plus, FileText, TrendingUp, Users, Calendar } from 'lucide-react';

function Dashboard({ projects, onCreateProject, onSelectProject }) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProject, setNewProject] = useState({
    projectName: '',
    description: '',
    strategicContext: ''
  });

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (newProject.projectName.trim()) {
      onCreateProject(newProject);
      setNewProject({ projectName: '', description: '', strategicContext: '' });
      setShowCreateModal(false);
    }
  };

  const recentProjects = projects.slice(-3);
  const totalInsights = projects.reduce((sum, p) => sum + (p.insights?.length || 0), 0);
  const totalScenarios = projects.reduce((sum, p) => sum + (p.scenarios?.length || 0), 0);

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary mb-2">Dashboard</h1>
          <p className="text-textSecondary">
            Welcome to InsightForge. Create projects to analyze documents and make strategic decisions.
          </p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="btn-accent flex items-center space-x-2 mt-4 sm:mt-0"
        >
          <Plus size={18} />
          <span>New Project</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        <div className="card p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-textPrimary">{projects.length}</div>
              <div className="text-sm text-textSecondary">Total Projects</div>
            </div>
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <FileText className="text-primary" size={20} />
            </div>
          </div>
        </div>

        <div className="card p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-textPrimary">{totalInsights}</div>
              <div className="text-sm text-textSecondary">Insights Generated</div>
            </div>
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-accent" size={20} />
            </div>
          </div>
        </div>

        <div className="card p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-textPrimary">{totalScenarios}</div>
              <div className="text-sm text-textSecondary">Scenarios Simulated</div>
            </div>
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Users className="text-primary" size={20} />
            </div>
          </div>
        </div>

        <div className="card p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold text-textPrimary">
                {projects.filter(p => p.currentStage === 'completed').length}
              </div>
              <div className="text-sm text-textSecondary">Completed Projects</div>
            </div>
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Calendar className="text-accent" size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div className="card p-4 lg:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-textPrimary">Recent Projects</h2>
          {projects.length > 3 && (
            <button className="text-primary hover:text-primary/80 text-sm">
              View All
            </button>
          )}
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-8">
            <FileText className="mx-auto text-textSecondary mb-4" size={48} />
            <div className="text-textSecondary mb-2">No projects yet</div>
            <div className="text-sm text-textSecondary mb-4">
              Create your first project to start analyzing documents and making strategic decisions.
            </div>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="btn-primary"
            >
              Create Your First Project
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {recentProjects.map((project) => (
              <div 
                key={project.projectId}
                className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-surface/50 transition-colors cursor-pointer"
                onClick={() => onSelectProject(project)}
              >
                <div>
                  <div className="font-medium text-textPrimary">{project.projectName}</div>
                  <div className="text-sm text-textSecondary">{project.description}</div>
                  <div className="text-xs text-textSecondary mt-1">
                    Stage: {project.currentStage?.replace('-', ' ')} • 
                    {project.insights?.length || 0} insights • 
                    {project.scenarios?.length || 0} scenarios
                  </div>
                </div>
                <div className="text-xs text-textSecondary">
                  {new Date(project.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface border border-border rounded-lg w-full max-w-md shadow-modal">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Create New Project</h3>
              <form onSubmit={handleCreateProject} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-textSecondary mb-2">
                    Project Name
                  </label>
                  <input
                    type="text"
                    value={newProject.projectName}
                    onChange={(e) => setNewProject(prev => ({ ...prev, projectName: e.target.value }))}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="e.g., Market Expansion Analysis"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textSecondary mb-2">
                    Description
                  </label>
                  <textarea
                    value={newProject.description}
                    onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent h-20 resize-none"
                    placeholder="Brief description of your strategic project..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textSecondary mb-2">
                    Strategic Context
                  </label>
                  <textarea
                    value={newProject.strategicContext}
                    onChange={(e) => setNewProject(prev => ({ ...prev, strategicContext: e.target.value }))}
                    className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent h-20 resize-none"
                    placeholder="What strategic decision are you trying to make?"
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 btn-accent"
                  >
                    Create Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;