import React, { useState } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { Dashboard } from './components/Dashboard';
import { RecommendationPanel } from './components/RecommendationPanel';
import { MultiAgentSystem } from './components/MultiAgentSystem';
import { MoodEntry, Recommendation, AgentResponse } from './types';
import { Brain, MessageCircle, BarChart3, Lightbulb, Shield, Heart } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'chat' | 'dashboard' | 'insights' | 'system'>('chat');
  const [currentMoodEntry, setCurrentMoodEntry] = useState<MoodEntry | undefined>();
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [agentResponses, setAgentResponses] = useState<AgentResponse[]>([]);

  const handleMoodEntry = (entry: MoodEntry) => {
    setCurrentMoodEntry(entry);
  };

  const handleRecommendations = (newRecommendations: Recommendation[]) => {
    setRecommendations(prev => [...prev, ...newRecommendations]);
  };

  const handleAgentComplete = (responses: AgentResponse[]) => {
    setAgentResponses(responses);
    // Extract recommendations from insight agent
    const insightAgent = responses.find(r => r.agentType === 'insight');
    if (insightAgent?.recommendations) {
      setRecommendations(prev => [...prev, ...insightAgent.recommendations]);
    }
  };

  const tabs = [
    { id: 'chat', name: 'Chat', icon: MessageCircle },
    { id: 'system', name: 'AI System', icon: Brain },
    { id: 'insights', name: 'Insights', icon: Lightbulb },
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">MindCompanion AI</h1>
                <p className="text-xs text-gray-600">Your AI-powered mental wellness companion</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-green-600">
                <Shield className="w-4 h-4" />
                <span className="font-medium">Secure & Private</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'chat' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <ChatInterface 
                onMoodEntry={handleMoodEntry}
                onRecommendations={handleRecommendations}
              />
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">How it Works</h3>
                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">1</div>
                    <p>Share your thoughts, feelings, or experiences in the chat</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">2</div>
                    <p>Our AI agents analyze your input to understand patterns and emotions</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">3</div>
                    <p>Receive personalized wellness recommendations and coping strategies</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Privacy First</h3>
                <p className="text-sm text-gray-700">Your conversations are processed securely and never shared. All data is encrypted and used only to provide personalized support.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'system' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <MultiAgentSystem 
              moodEntry={currentMoodEntry}
              onComplete={handleAgentComplete}
            />
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Multi-Agent Architecture</h3>
                <div className="space-y-4 text-sm">
                  <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                    <h4 className="font-medium text-blue-900">Data Collector Agent</h4>
                    <p className="text-blue-800 mt-1">Securely processes user input, extracts emotional signals, and prepares data for analysis using NLP techniques.</p>
                  </div>
                  <div className="p-4 bg-purple-50 border-l-4 border-purple-400 rounded">
                    <h4 className="font-medium text-purple-900">Pattern Analyzer Agent</h4>
                    <p className="text-purple-800 mt-1">Uses machine learning to identify emotional patterns, stress indicators, and behavioral trends over time.</p>
                  </div>
                  <div className="p-4 bg-green-50 border-l-4 border-green-400 rounded">
                    <h4 className="font-medium text-green-900">Insight Generator Agent</h4>
                    <p className="text-green-800 mt-1">Leverages generative AI to create personalized wellness recommendations and coping strategies.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Technology Integration</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-500 text-white rounded flex items-center justify-center text-xs font-bold">BQ</div>
                    <div>
                      <div className="font-medium">BigQuery Integration</div>
                      <div className="text-gray-600">Stores and analyzes mood data at scale</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-500 text-white rounded flex items-center justify-center text-xs font-bold">VA</div>
                    <div>
                      <div className="font-medium">Vertex AI / Gemini</div>
                      <div className="text-gray-600">Powers ML analysis and conversation generation</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-500 text-white rounded flex items-center justify-center text-xs font-bold">LS</div>
                    <div>
                      <div className="font-medium">Looker Studio</div>
                      <div className="text-gray-600">Creates wellness dashboards and visualizations</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'insights' && (
          <RecommendationPanel recommendations={recommendations} />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard />
        )}
      </main>
    </div>
  );
}

export default App;