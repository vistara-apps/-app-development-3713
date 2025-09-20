import React from 'react';
import { 
  Home, 
  FileText, 
  Grid3X3, 
  TrendingUp, 
  Users, 
  Settings,
  Menu,
  X
} from 'lucide-react';

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'document-analysis', label: 'Document Analysis', icon: FileText },
  { id: 'framework-application', label: 'Framework Application', icon: Grid3X3 },
  { id: 'scenario-simulation', label: 'Scenario Simulation', icon: TrendingUp },
  { id: 'collaboration', label: 'Collaboration', icon: Users },
];

function AppShell({ children, currentView, onNavigate, currentProject }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-bg flex">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border transform transition-transform lg:relative lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-bg font-bold text-sm">IF</span>
              </div>
              <span className="text-lg font-bold text-textPrimary">InsightForge</span>
            </div>
            <button 
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-textSecondary hover:text-textPrimary"
            >
              <X size={20} />
            </button>
          </div>

          {/* Project Info */}
          {currentProject && (
            <div className="p-4 border-b border-border">
              <div className="text-sm text-textSecondary">Current Project</div>
              <div className="text-textPrimary font-medium truncate">
                {currentProject.projectName}
              </div>
              <div className="text-xs text-textSecondary mt-1">
                Stage: {currentProject.currentStage?.replace('-', ' ')}
              </div>
            </div>
          )}

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`
                    w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors
                    ${isActive 
                      ? 'bg-accent/10 text-accent border border-accent/20' 
                      : 'text-textSecondary hover:text-textPrimary hover:bg-surface/50'
                    }
                  `}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-border">
            <button className="w-full flex items-center space-x-3 px-3 py-2 text-textSecondary hover:text-textPrimary transition-colors">
              <Settings size={18} />
              <span className="text-sm">Settings</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-surface border-b border-border px-4 lg:px-6 py-4">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-textSecondary hover:text-textPrimary"
            >
              <Menu size={20} />
            </button>
            <div className="text-textSecondary text-sm">
              Intelligent Decisions, Forged from Your Documents
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AppShell;