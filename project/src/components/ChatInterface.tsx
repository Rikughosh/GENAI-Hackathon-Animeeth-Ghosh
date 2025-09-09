import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Heart } from 'lucide-react';
import { MoodEntry, Recommendation } from '../types';

interface ChatMessage {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  recommendations?: Recommendation[];
}

interface ChatInterfaceProps {
  onMoodEntry: (entry: MoodEntry) => void;
  onRecommendations: (recommendations: Recommendation[]) => void;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ onMoodEntry, onRecommendations }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      type: 'bot',
      content: "Hi there! I'm your AI wellness companion. I'm here to listen and support you. How are you feeling today? You can share anything that's on your mind - I'm here to help.",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isProcessing) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsProcessing(true);

    // Create mood entry
    const moodEntry: MoodEntry = {
      id: userMessage.id,
      timestamp: userMessage.timestamp,
      text: userMessage.content,
      sentiment: 'neutral',
      emotionalState: 'processing',
      stressLevel: 5,
      tags: []
    };

    onMoodEntry(moodEntry);

    // Simulate AI processing
    setTimeout(() => {
      const botResponse = generateBotResponse(userMessage.content);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: botResponse.content,
        timestamp: new Date(),
        recommendations: botResponse.recommendations
      };

      setMessages(prev => [...prev, botMessage]);
      setIsProcessing(false);

      if (botResponse.recommendations) {
        onRecommendations(botResponse.recommendations);
      }
    }, 2000);
  };

  const generateBotResponse = (userInput: string): { content: string; recommendations?: Recommendation[] } => {
    const input = userInput.toLowerCase();
    
    if (input.includes('stress') || input.includes('anxious') || input.includes('overwhelmed')) {
      return {
        content: "I hear that you're feeling stressed or anxious. That's completely valid, and I want you to know that you're not alone in feeling this way. Let me share some techniques that might help you feel more grounded right now.",
        recommendations: [{
          id: 'stress-response-' + Date.now(),
          type: 'breathing',
          title: 'Quick Stress Relief',
          description: 'Let\'s work on bringing down that stress level together.',
          actionItems: [
            'Take 3 slow, deep breaths',
            'Notice 5 things around you that you can see',
            'Gently stretch your shoulders and neck',
            'Remind yourself: "This feeling will pass"'
          ],
          urgency: 'medium'
        }]
      };
    }

    if (input.includes('sad') || input.includes('depressed') || input.includes('down')) {
      return {
        content: "Thank you for sharing how you're feeling with me. It takes courage to express when you're going through a difficult time. Your feelings are valid, and it's okay to not be okay sometimes. Let's explore some gentle ways to support yourself.",
        recommendations: [{
          id: 'mood-support-' + Date.now(),
          type: 'journaling',
          title: 'Gentle Self-Care',
          description: 'Small acts of kindness toward yourself can make a meaningful difference.',
          actionItems: [
            'Write down one thing you did well today, no matter how small',
            'Reach out to someone who cares about you',
            'Do something comforting - maybe listen to music or take a warm shower',
            'Remember that your feelings are temporary'
          ],
          urgency: 'medium'
        }]
      };
    }

    if (input.includes('school') || input.includes('homework') || input.includes('exam')) {
      return {
        content: "School can definitely be a source of stress! It's completely normal to feel pressure about academic responsibilities. Let's think about some strategies that can help make school feel more manageable.",
        recommendations: [{
          id: 'school-help-' + Date.now(),
          type: 'exercise',
          title: 'Academic Wellness Plan',
          description: 'Balance your academic goals with your mental health needs.',
          actionItems: [
            'Break big assignments into smaller daily tasks',
            'Set specific study times with built-in breaks',
            'Create a calm, organized study space',
            'Remember that grades don\'t define your worth'
          ],
          urgency: 'low'
        }]
      };
    }

    // Default supportive response
    const supportiveResponses = [
      "Thank you for sharing with me. I'm here to listen and support you through whatever you're experiencing.",
      "It sounds like you have a lot on your mind. I appreciate you trusting me with your thoughts and feelings.",
      "I'm glad you're taking time to check in with yourself. That's an important step in taking care of your mental health.",
      "Your feelings and experiences matter. Let's work together to find some strategies that might help you feel better."
    ];

    return {
      content: supportiveResponses[Math.floor(Math.random() * supportiveResponses.length)]
    };
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-lg shadow-lg">
      <div className="flex items-center p-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
        <Heart className="w-6 h-6 mr-2" />
        <h2 className="text-lg font-semibold">Your AI Wellness Companion</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-[80%]`}>
              {message.type === 'bot' && (
                <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              
              <div
                className={`p-3 rounded-lg ${
                  message.type === 'user'
                    ? 'bg-blue-500 text-white rounded-br-sm'
                    : 'bg-gray-100 text-gray-800 rounded-bl-sm'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                <p className="text-xs mt-2 opacity-70">
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>

              {message.type === 'user' && (
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isProcessing && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-gray-100 rounded-lg rounded-bl-sm p-3">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Share what's on your mind..."
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isProcessing}
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isProcessing}
            className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};