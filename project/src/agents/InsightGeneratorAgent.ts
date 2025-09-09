import { AnalysisResult, AgentResponse, Recommendation } from '../types';

export class InsightGeneratorAgent {
  async generateInsights(analysisData: AnalysisResult): Promise<AgentResponse> {
    // Simulate Gemini AI generating personalized recommendations
    await this.simulateGeneration(600);
    
    const recommendations = this.createPersonalizedRecommendations(analysisData);
    
    return {
      agentType: 'insight',
      timestamp: new Date(),
      data: analysisData,
      recommendations
    };
  }

  private createPersonalizedRecommendations(analysis: AnalysisResult): Recommendation[] {
    const recommendations: Recommendation[] = [];
    
    // Stress-based recommendations
    if (analysis.stressLevel >= 7) {
      recommendations.push({
        id: 'breathing-' + Date.now(),
        type: 'breathing',
        title: 'Deep Breathing Exercise',
        description: 'Your stress levels are elevated. Try this 4-7-8 breathing technique to help calm your nervous system.',
        actionItems: [
          'Inhale through your nose for 4 counts',
          'Hold your breath for 7 counts',
          'Exhale through your mouth for 8 counts',
          'Repeat 4 times'
        ],
        urgency: analysis.stressLevel >= 9 ? 'high' : 'medium'
      });
    }

    // Mood-based recommendations
    if (analysis.currentMood === 'anxious') {
      recommendations.push({
        id: 'grounding-' + Date.now(),
        type: 'exercise',
        title: '5-4-3-2-1 Grounding Technique',
        description: 'When anxiety peaks, this grounding exercise can help bring you back to the present moment.',
        actionItems: [
          'Name 5 things you can see',
          'Name 4 things you can touch',
          'Name 3 things you can hear',
          'Name 2 things you can smell',
          'Name 1 thing you can taste'
        ],
        urgency: 'medium'
      });
    }

    if (analysis.currentMood === 'depressed') {
      recommendations.push({
        id: 'journaling-' + Date.now(),
        type: 'journaling',
        title: 'Gratitude Journaling',
        description: 'Writing down positive moments can help shift perspective during difficult times.',
        actionItems: [
          'Write down 3 things you\'re grateful for today',
          'Describe one small positive moment from this week',
          'Write about someone who makes you feel supported',
          'Set one small, achievable goal for tomorrow'
        ],
        urgency: 'medium'
      });
    }

    // Pattern-based recommendations
    if (analysis.patterns.some(pattern => pattern.includes('school'))) {
      recommendations.push({
        id: 'study-' + Date.now(),
        type: 'exercise',
        title: 'Academic Stress Management',
        description: 'School stress is affecting your well-being. Let\'s work on some strategies.',
        actionItems: [
          'Break large tasks into smaller, manageable chunks',
          'Use the Pomodoro Technique: 25 minutes focus, 5 minute break',
          'Create a realistic study schedule',
          'Talk to a teacher or counselor about workload concerns'
        ],
        urgency: 'medium'
      });
    }

    // Risk-based recommendations
    if (analysis.riskFactors.some(risk => risk.includes('concerning'))) {
      recommendations.push({
        id: 'professional-' + Date.now(),
        type: 'professional',
        title: 'Professional Support Resources',
        description: 'It might be helpful to connect with a mental health professional for additional support.',
        actionItems: [
          'Consider speaking with a school counselor',
          'Text HOME to 741741 for Crisis Text Line',
          'Call 988 for Suicide & Crisis Lifeline',
          'Reach out to a trusted adult in your life'
        ],
        urgency: 'high'
      });
    }

    // Always include a general wellness recommendation
    if (recommendations.length === 0) {
      recommendations.push({
        id: 'general-' + Date.now(),
        type: 'exercise',
        title: 'Daily Wellness Check-in',
        description: 'Keep building your emotional awareness with these simple daily practices.',
        actionItems: [
          'Take 5 deep breaths when you wake up',
          'Notice and name one emotion you feel today',
          'Do one thing that brings you joy',
          'Get some fresh air or sunlight if possible'
        ],
        urgency: 'low'
      });
    }

    return recommendations;
  }

  private async simulateGeneration(delay: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, delay));
  }
}