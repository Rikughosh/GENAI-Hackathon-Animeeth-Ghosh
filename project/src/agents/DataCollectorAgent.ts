import { MoodEntry, AgentResponse } from '../types';

export class DataCollectorAgent {
  async processInput(userInput: string): Promise<AgentResponse> {
    // Simulate secure data preprocessing
    await this.simulateProcessing(500);
    
    const processedEntry: MoodEntry = {
      id: Date.now().toString(),
      timestamp: new Date(),
      text: userInput,
      sentiment: this.analyzeSentiment(userInput),
      emotionalState: this.detectEmotionalState(userInput),
      stressLevel: this.calculateStressLevel(userInput),
      tags: this.extractTags(userInput)
    };

    return {
      agentType: 'collector',
      timestamp: new Date(),
      data: processedEntry
    };
  }

  private analyzeSentiment(text: string): 'positive' | 'neutral' | 'negative' {
    const positiveWords = ['happy', 'great', 'good', 'excited', 'wonderful', 'amazing', 'joy', 'love'];
    const negativeWords = ['sad', 'angry', 'stressed', 'anxious', 'worried', 'depressed', 'upset', 'hurt', 'tired'];
    
    const words = text.toLowerCase().split(' ');
    let positiveCount = 0;
    let negativeCount = 0;
    
    words.forEach(word => {
      if (positiveWords.some(pw => word.includes(pw))) positiveCount++;
      if (negativeWords.some(nw => word.includes(nw))) negativeCount++;
    });
    
    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  }

  private detectEmotionalState(text: string): string {
    const emotionalKeywords = {
      'anxious': ['anxious', 'anxiety', 'worried', 'panic', 'nervous'],
      'depressed': ['sad', 'depressed', 'down', 'hopeless', 'empty'],
      'stressed': ['stressed', 'overwhelmed', 'pressure', 'busy', 'deadline'],
      'angry': ['angry', 'furious', 'mad', 'frustrated', 'irritated'],
      'happy': ['happy', 'joy', 'excited', 'great', 'wonderful'],
      'calm': ['calm', 'peaceful', 'relaxed', 'serene', 'content']
    };
    
    const words = text.toLowerCase();
    for (const [emotion, keywords] of Object.entries(emotionalKeywords)) {
      if (keywords.some(keyword => words.includes(keyword))) {
        return emotion;
      }
    }
    
    return 'neutral';
  }

  private calculateStressLevel(text: string): number {
    const stressIndicators = ['stressed', 'overwhelmed', 'pressure', 'anxiety', 'worried', 'panic', 'deadline', 'busy', 'tired'];
    const words = text.toLowerCase().split(' ');
    const stressWords = words.filter(word => 
      stressIndicators.some(indicator => word.includes(indicator))
    ).length;
    
    return Math.min(Math.max(stressWords * 2 + Math.random() * 3, 1), 10);
  }

  private extractTags(text: string): string[] {
    const tagMap = {
      'school': ['school', 'homework', 'exam', 'test', 'class', 'teacher', 'study'],
      'family': ['family', 'mom', 'dad', 'parent', 'sibling', 'home'],
      'friends': ['friend', 'social', 'peer', 'relationship'],
      'work': ['work', 'job', 'boss', 'colleague'],
      'health': ['sick', 'pain', 'tired', 'sleep', 'health'],
      'emotions': ['feel', 'emotion', 'mood', 'mental']
    };
    
    const words = text.toLowerCase();
    const tags: string[] = [];
    
    Object.entries(tagMap).forEach(([tag, keywords]) => {
      if (keywords.some(keyword => words.includes(keyword))) {
        tags.push(tag);
      }
    });
    
    return tags;
  }

  private async simulateProcessing(delay: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, delay));
  }
}