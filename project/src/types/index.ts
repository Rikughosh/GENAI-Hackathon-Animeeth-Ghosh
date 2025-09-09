export interface MoodEntry {
  id: string;
  timestamp: Date;
  text: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  emotionalState: string;
  stressLevel: number;
  tags: string[];
}

export interface AgentResponse {
  agentType: 'collector' | 'analyzer' | 'insight';
  timestamp: Date;
  data: any;
  recommendations?: Recommendation[];
}

export interface Recommendation {
  id: string;
  type: 'breathing' | 'journaling' | 'exercise' | 'resources' | 'professional';
  title: string;
  description: string;
  actionItems: string[];
  urgency: 'low' | 'medium' | 'high';
}

export interface AnalysisResult {
  currentMood: string;
  stressLevel: number;
  emotionalTrends: Array<{
    date: string;
    mood: number;
    stress: number;
  }>;
  patterns: string[];
  riskFactors: string[];
  recommendations: Recommendation[];
}