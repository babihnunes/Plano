
import React, { useState } from 'react';
import { generateNewDateIdea, generateCoupleQuestion } from '../services/geminiService';
import { GeminiDateIdea } from '../types';
// Fixed: Removed MessageCircleHeart from lucide-react import and added it as a local component
import { Sparkles, RefreshCw } from 'lucide-react';

const MessageCircleHeart = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <path d="M12 7.5s-1-1.5-2.5-1.5C7.5 6 6 8.5 6 8.5c0 2 2.5 4.5 6 7 3.5-2.5 6-5 6-7s-1.5-2.5-3.5-2.5c-1.5 0-2.5 1.5-2.5 1.5z" />
  </svg>
);

export const IdeaGenerator: React.FC<{ context: string }> = ({ context }) => {
  const [idea, setIdea] = useState<GeminiDateIdea | null>(null);
  const [question, setQuestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerateIdea = async () => {
    setLoading(true);
    try {
      const newIdea = await generateNewDateIdea(context);
      setIdea(newIdea);
      setQuestion(null);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateQuestion = async () => {
    setLoading(true);
    try {
      const newQuestion = await generateCoupleQuestion();
      setQuestion(newQuestion);
      setIdea(null);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-pink-100 mt-8">
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <button 
          onClick={handleGenerateIdea}
          disabled={loading}
          className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-medium py-3 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
          Nova Ideia de Encontro
        </button>
        <button 
          onClick={handleGenerateQuestion}
          disabled={loading}
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-3 px-6 rounded-2xl flex items-center justify-center gap-2 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50"
        >
          {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <MessageCircleHeart className="w-5 h-5" />}
          Pergunta de Conexão
        </button>
      </div>

      {(idea || question) && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {idea && (
            <div className="bg-pink-50 p-6 rounded-2xl border border-pink-100">
              <h4 className="text-xl font-bold text-pink-700 mb-2">{idea.title}</h4>
              <p className="text-gray-700 mb-4">{idea.description}</p>
              <div className="flex gap-4 text-sm font-medium">
                <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full">💰 {idea.budget}</span>
                <span className="bg-pink-100 text-pink-800 px-3 py-1 rounded-full">⏱️ {idea.estimatedTime}</span>
              </div>
            </div>
          )}
          {question && (
            <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 text-center">
              <p className="text-xl font-romantic text-emerald-900 leading-relaxed italic">
                "{question}"
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
