import { MoodEntry, AgentResponse, AnalysisResult } from '../types';

export class AnalyzerAgent {
  private historicalData: MoodEntry[] = [];

  async analyzePatterns(newEntry: MoodEntry): Promise<AgentResponse> {
    // Simulate ML analysis with BigQuery
    await this.simulateMLProcessing(800);
    
    this.historicalData.push(newEntry);
    
    const analysis: AnalysisResult = {
      currentMood: newEntry.emotionalState,
      stressLevel: newEntry.stressLevel,
      emotionalTrends: this.generateTrends(),
      patterns: this.detectPatterns(),
      riskFactors: this.assessRiskFactors(newEntry),
      recommendations: []
    };

    return {
      agentType: 'analyzer',
      timestamp: new Date(),
      data: analysis
    };
  }

  private generateTrends() {
    const trends = [];
    const days = 7;
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      trends.push({
        date: date.toISOString().split('T')[0],
        mood: Math.random() * 10,
        stress: Math.random() * 10
      });
    }
    
    return trends;
  }

  private detectPatterns(): string[] {
    const patterns = [];
    
    if (this.historicalData.length > 0) {
      const recentEntries = this.historicalData.slice(-5);
      const avgStress = recentEntries.reduce((sum, entry) => sum + entry.stressLevel, 0) / recentEntries.length;
      
      if (avgStress > 7) {
        patterns.push('Elevated stress levels detected over recent entries');
      }
      
      const negativeCount = recentEntries.filter(entry => entry.sentiment === 'negative').length;
      if (negativeCount >= 3) {
        patterns.push('Pattern of negative sentiment detected');
      }
      
      const schoolTags = recentEntries.filter(entry => entry.tags.includes('school')).length;
      if (schoolTags >= 2) {
        patterns.push('School-related stress identified as recurring theme');
      }
    }
    
    return patterns.length > 0 ? patterns : ['No concerning patterns detected'];
  }

  private assessRiskFactors(entry: MoodEntry): string[] {
    const riskFactors = [];
    
    if (entry.stressLevel >= 8) {
      riskFactors.push('High stress level detected');
    }
    
    if (entry.sentiment === 'negative' && entry.emotionalState === 'depressed') {
      riskFactors.push('Signs of depressive mood');
    }
    
    if (entry.text.toLowerCase().includes('hopeless') || entry.text.toLowerCase().includes('worthless')) {
      riskFactors.push('Concerning language patterns detected');
    }
    
    return riskFactors.length > 0 ? riskFactors : ['No immediate risk factors identified'];
  }

  private async simulateMLProcessing(delay: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, delay));
  }
}