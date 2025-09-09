import React from 'react';
import { Recommendation } from '../types';
import { Heart, Brain, BookOpen, Activity, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';

interface RecommendationPanelProps {
  recommendations: Recommendation[];
}

export const RecommendationPanel: React.FC<RecommendationPanelProps> = ({ recommendations }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'breathing':
        return <Heart className="w-5 h-5" />;
      case 'journaling':
        return <BookOpen className="w-5 h-5" />;
      case 'exercise':
        return <Activity className="w-5 h-5" />;
      case 'professional':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Brain className="w-5 h-5" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high':
        return 'border-red-200 bg-red-50 text-red-800';
      case 'medium':
        return 'border-yellow-200 bg-yellow-50 text-yellow-800';
      case 'low':
        return 'border-green-200 bg-green-50 text-green-800';
      default:
        return 'border-blue-200 bg-blue-50 text-blue-800';
    }
  };

  const getButtonColor = (type: string) => {
    switch (type) {
      case 'breathing':
        return 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700';
      case 'journaling':
        return 'bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700';
      case 'exercise':
        return 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700';
      case 'professional':
        return 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700';
      default:
        return 'bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700';
    }
  };

  if (recommendations.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 text-center">
        <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-600 mb-2">No recommendations yet</h3>
        <p className="text-gray-500">Share your thoughts in the chat to get personalized wellness recommendations.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
        <CheckCircle2 className="w-6 h-6 mr-2 text-green-500" />
        Personalized Recommendations
      </h2>
      
      {recommendations.map((recommendation) => (
        <div key={recommendation.id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg ${getButtonColor(recommendation.type).split(' ')[0]} text-white`}>
                  {getIcon(recommendation.type)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{recommendation.title}</h3>
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getUrgencyColor(recommendation.urgency)}`}>
                    <Clock className="w-3 h-3 mr-1" />
                    {recommendation.urgency} priority
                  </div>
                </div>
              </div>
            </div>

            <p className="text-gray-600 mb-4">{recommendation.description}</p>

            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3">Action Steps:</h4>
              <ul className="space-y-2">
                {recommendation.actionItems.map((item, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="flex-shrink-0 w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-medium mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex space-x-3">
              <button className={`flex-1 py-2 px-4 rounded-lg text-white font-medium transition-all ${getButtonColor(recommendation.type)}`}>
                Start Now
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
                Save for Later
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};