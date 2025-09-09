import React, { useState, useEffect } from 'react';
import { Database, Brain, Lightbulb, CheckCircle, Clock } from 'lucide-react';
import { DataCollectorAgent } from '../agents/DataCollectorAgent';
import { AnalyzerAgent } from '../agents/AnalyzerAgent';
import { InsightGeneratorAgent } from '../agents/InsightGeneratorAgent';
import { MoodEntry, AgentResponse } from '../types';

interface MultiAgentSystemProps {
  moodEntry?: MoodEntry;
  onComplete: (responses: AgentResponse[]) => void;
}

interface AgentStatus {
  name: string;
  status: 'idle' | 'processing' | 'complete';
  icon: React.ReactNode;
  color: string;
  description: string;
}

export const MultiAgentSystem: React.FC<MultiAgentSystemProps> = ({ moodEntry, onComplete }) => {
  const [agents, setAgents] = useState<AgentStatus[]>([
    {
      name: 'Data Collector',
      status: 'idle',
      icon: <Database className="w-5 h-5" />,
      color: 'blue',
      description: 'Securely processing and analyzing your input'
    },
    {
      name: 'Pattern Analyzer',
      status: 'idle',
      icon: <Brain className="w-5 h-5" />,
      color: 'purple',
      description: 'Identifying emotional patterns and trends'
    },
    {
      name: 'Insight Generator',
      status: 'idle',
      icon: <Lightbulb className="w-5 h-5" />,
      color: 'green',
      description: 'Creating personalized wellness recommendations'
    }
  ]);

  const [responses, setResponses] = useState<AgentResponse[]>([]);
  
  const dataCollector = new DataCollectorAgent();
  const analyzer = new AnalyzerAgent();
  const insightGenerator = new InsightGeneratorAgent();

  useEffect(() => {
    if (moodEntry) {
      processWithAgents(moodEntry);
    }
  }, [moodEntry]);

  const processWithAgents = async (entry: MoodEntry) => {
    const newResponses: AgentResponse[] = [];

    // Step 1: Data Collector Agent
    setAgents(prev => prev.map(agent => 
      agent.name === 'Data Collector' 
        ? { ...agent, status: 'processing' } 
        : agent
    ));

    const collectorResponse = await dataCollector.processInput(entry.text);
    newResponses.push(collectorResponse);

    setAgents(prev => prev.map(agent => 
      agent.name === 'Data Collector' 
        ? { ...agent, status: 'complete' } 
        : agent
    ));

    // Step 2: Analyzer Agent
    setAgents(prev => prev.map(agent => 
      agent.name === 'Pattern Analyzer' 
        ? { ...agent, status: 'processing' } 
        : agent
    ));

    const analyzerResponse = await analyzer.analyzePatterns(collectorResponse.data as MoodEntry);
    newResponses.push(analyzerResponse);

    setAgents(prev => prev.map(agent => 
      agent.name === 'Pattern Analyzer' 
        ? { ...agent, status: 'complete' } 
        : agent
    ));

    // Step 3: Insight Generator Agent
    setAgents(prev => prev.map(agent => 
      agent.name === 'Insight Generator' 
        ? { ...agent, status: 'processing' } 
        : agent
    ));

    const insightResponse = await insightGenerator.generateInsights(analyzerResponse.data);
    newResponses.push(insightResponse);

    setAgents(prev => prev.map(agent => 
      agent.name === 'Insight Generator' 
        ? { ...agent, status: 'complete' } 
        : agent
    ));

    setResponses(newResponses);
    onComplete(newResponses);
  };

  const getStatusColor = (status: string, color: string) => {
    switch (status) {
      case 'processing':
        return `bg-${color}-100 border-${color}-300 text-${color}-700`;
      case 'complete':
        return `bg-green-100 border-green-300 text-green-700`;
      default:
        return 'bg-gray-100 border-gray-300 text-gray-500';
    }
  };

  const getStatusIcon = (status: string, icon: React.ReactNode) => {
    switch (status) {
      case 'processing':
        return <Clock className="w-5 h-5 animate-spin" />;
      case 'complete':
        return <CheckCircle className="w-5 h-5" />;
      default:
        return icon;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-6">AI Multi-Agent System</h2>
      
      <div className="space-y-4">
        {agents.map((agent, index) => (
          <div key={agent.name} className="relative">
            {index < agents.length - 1 && (
              <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-200"></div>
            )}
            
            <div className={`flex items-center space-x-4 p-4 border-2 rounded-lg transition-all duration-300 ${getStatusColor(agent.status, agent.color)}`}>
              <div className={`p-2 rounded-full ${agent.status === 'complete' ? 'bg-green-500' : agent.status === 'processing' ? `bg-${agent.color}-500` : 'bg-gray-400'} text-white`}>
                {getStatusIcon(agent.status, agent.icon)}
              </div>
              
              <div className="flex-1">
                <h3 className="font-medium">{agent.name}</h3>
                <p className="text-sm opacity-75">{agent.description}</p>
                
                {agent.status === 'processing' && (
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className={`bg-${agent.color}-500 h-2 rounded-full animate-pulse`} style={{ width: '60%' }}></div>
                    </div>
                  </div>
                )}
                
                {agent.status === 'complete' && (
                  <p className="text-sm mt-1 text-green-600 font-medium">✓ Processing complete</p>
                )}
              </div>
              
              <div className="text-right">
                <span className="text-xs font-medium uppercase tracking-wider">
                  {agent.status}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {responses.length > 0 && (
        <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <h3 className="font-medium text-green-800 mb-2">System Processing Complete</h3>
          <p className="text-sm text-green-700">
            All agents have successfully processed your input. Personalized recommendations are now available.
          </p>
          <div className="mt-3 text-xs text-green-600">
            <div>• Data securely collected and preprocessed</div>
            <div>• Emotional patterns analyzed with ML algorithms</div>
            <div>• Personalized insights generated using AI</div>
          </div>
        </div>
      )}
    </div>
  );
};