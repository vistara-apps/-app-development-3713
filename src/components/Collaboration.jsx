import React, { useState } from 'react';
import { Users, Share2, MessageSquare, CheckSquare, Send, ExternalLink } from 'lucide-react';

function Collaboration({ project, onUpdateProject }) {
  const [activeTab, setActiveTab] = useState('share');
  const [shareData, setShareData] = useState({
    type: 'insight',
    selectedItems: [],
    platform: 'slack',
    message: ''
  });

  const insights = project?.insights || [];
  const scenarios = project?.scenarios || [];
  const [sharedItems, setSharedItems] = useState([]);

  const handleShare = () => {
    const newSharedItem = {
      id: Date.now().toString(),
      type: shareData.type,
      items: shareData.selectedItems,
      platform: shareData.platform,
      message: shareData.message,
      sharedAt: new Date().toISOString(),
      status: 'sent'
    };

    setSharedItems(prev => [...prev, newSharedItem]);
    setShareData({
      type: 'insight',
      selectedItems: [],
      platform: 'slack',
      message: ''
    });
  };

  const getItemsToShare = () => {
    return shareData.type === 'insight' ? insights : scenarios;
  };

  const getItemDisplayText = (item) => {
    if (shareData.type === 'insight') {
      return item.insightText;
    } else {
      return `${item.scenarioName}: ROI ${item.roiEstimate.toFixed(1)}%`;
    }
  };

  const mockTeamActions = [
    {
      id: '1',
      action: 'Document Review',
      assignee: 'Sarah Chen',
      status: 'in-progress',
      dueDate: '2024-01-15',
      description: 'Review competitive analysis insights'
    },
    {
      id: '2',
      action: 'Market Research',
      assignee: 'Mike Johnson',
      status: 'completed',
      dueDate: '2024-01-10',
      description: 'Validate market growth assumptions'
    },
    {
      id: '3',
      action: 'Financial Modeling',
      assignee: 'Alex Rodriguez',
      status: 'pending',
      dueDate: '2024-01-20',
      description: 'Build detailed ROI projections'
    }
  ];

  return (
    <div className="p-4 lg:p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-textPrimary mb-2">Collaboration</h1>
        <p className="text-textSecondary">
          Share insights, track decisions, and collaborate with your team.
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-border mb-6">
        <nav className="flex space-x-8">
          {[
            { id: 'share', label: 'Share & Integrate', icon: Share2 },
            { id: 'actions', label: 'Action Items', icon: CheckSquare },
            { id: 'discussions', label: 'Discussions', icon: MessageSquare }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors
                  ${activeTab === tab.id
                    ? 'border-accent text-accent'
                    : 'border-transparent text-textSecondary hover:text-textPrimary'
                  }
                `}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'share' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Share Interface */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Share with Team</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  What to share
                </label>
                <select
                  value={shareData.type}
                  onChange={(e) => setShareData(prev => ({ ...prev, type: e.target.value, selectedItems: [] }))}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="insight">Insights</option>
                  <option value="scenario">Scenarios</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Select items ({shareData.selectedItems.length} selected)
                </label>
                <div className="max-h-48 overflow-auto border border-border rounded-md">
                  {getItemsToShare().map((item) => {
                    const itemId = shareData.type === 'insight' ? item.insightId : item.scenarioId;
                    const isSelected = shareData.selectedItems.includes(itemId);
                    
                    return (
                      <label
                        key={itemId}
                        className={`
                          flex items-start space-x-3 p-3 cursor-pointer transition-colors
                          ${isSelected ? 'bg-accent/10' : 'hover:bg-surface/50'}
                        `}
                      >
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setShareData(prev => ({
                                ...prev,
                                selectedItems: [...prev.selectedItems, itemId]
                              }));
                            } else {
                              setShareData(prev => ({
                                ...prev,
                                selectedItems: prev.selectedItems.filter(id => id !== itemId)
                              }));
                            }
                          }}
                          className="mt-1"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-textPrimary">
                            {getItemDisplayText(item)}
                          </div>
                          {shareData.type === 'insight' && (
                            <div className="text-xs text-textSecondary mt-1">
                              {item.insightType} • Source: {item.sourceDocumentSegment}
                            </div>
                          )}
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Platform
                </label>
                <select
                  value={shareData.platform}
                  onChange={(e) => setShareData(prev => ({ ...prev, platform: e.target.value }))}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <option value="slack">Slack</option>
                  <option value="jira">Jira</option>
                  <option value="email">Email</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-textSecondary mb-2">
                  Message
                </label>
                <textarea
                  value={shareData.message}
                  onChange={(e) => setShareData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full px-3 py-2 bg-bg border border-border rounded-md text-textPrimary focus:outline-none focus:ring-2 focus:ring-accent h-24 resize-none"
                  placeholder="Add a message for your team..."
                />
              </div>

              <button
                onClick={handleShare}
                disabled={shareData.selectedItems.length === 0}
                className="w-full btn-accent flex items-center justify-center space-x-2"
              >
                <Send size={16} />
                <span>Share with Team</span>
              </button>
            </div>
          </div>

          {/* Share History */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">Recent Shares</h3>
            
            {sharedItems.length === 0 ? (
              <div className="text-center py-8">
                <Share2 className="mx-auto text-textSecondary mb-4" size={48} />
                <div className="text-textSecondary mb-2">No items shared yet</div>
                <div className="text-sm text-textSecondary">
                  Share insights or scenarios with your team to get started.
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {sharedItems.map((item) => (
                  <div key={item.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-sm font-medium text-textPrimary">
                        Shared {item.items.length} {item.type}(s) via {item.platform}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`
                          px-2 py-1 rounded-full text-xs font-medium
                          ${item.status === 'sent' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'}
                        `}>
                          {item.status}
                        </span>
                        <ExternalLink size={14} className="text-textSecondary" />
                      </div>
                    </div>
                    {item.message && (
                      <div className="text-sm text-textSecondary mb-2">{item.message}</div>
                    )}
                    <div className="text-xs text-textSecondary">
                      {new Date(item.sharedAt).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'actions' && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-textPrimary">Action Items</h3>
            <button className="btn-primary">
              Create Action Item
            </button>
          </div>

          <div className="space-y-3">
            {mockTeamActions.map((action) => (
              <div key={action.id} className="border border-border rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-textPrimary">{action.action}</h4>
                  <div className={`
                    px-2 py-1 rounded-full text-xs font-medium
                    ${action.status === 'completed' ? 'bg-green-500/10 text-green-400' :
                      action.status === 'in-progress' ? 'bg-blue-500/10 text-blue-400' :
                      'bg-yellow-500/10 text-yellow-400'}
                  `}>
                    {action.status.replace('-', ' ')}
                  </div>
                </div>
                <div className="text-sm text-textSecondary mb-2">{action.description}</div>
                <div className="flex items-center justify-between text-xs text-textSecondary">
                  <span>Assigned to: {action.assignee}</span>
                  <span>Due: {new Date(action.dueDate).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'discussions' && (
        <div className="card p-6">
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Team Discussions</h3>
          
          <div className="text-center py-8">
            <MessageSquare className="mx-auto text-textSecondary mb-4" size={48} />
            <div className="text-textSecondary mb-2">No discussions yet</div>
            <div className="text-sm text-textSecondary mb-4">
              Start a discussion about your project insights and scenarios.
            </div>
            <button className="btn-primary">
              Start Discussion
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Collaboration;