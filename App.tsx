
import React, { useState } from 'react';
import { PLANS, QUESTIONS } from './constants';
import { TabType } from './types';
import { FloatingHearts, HeartIcon } from './components/HeartDecoration';
import { IdeaGenerator } from './components/IdeaGenerator';
// Fixed: Added Sparkles to the import list from lucide-react
import { Heart, Users, CheckCircle2, ChevronRight, Info, BookOpen, Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>(TabType.KIDS);
  const [completedActivities, setCompletedActivities] = useState<Set<string>>(new Set());

  const toggleActivity = (id: string, index: number) => {
    const key = `${id}-${index}`;
    const newSet = new Set(completedActivities);
    if (newSet.has(key)) {
      newSet.delete(key);
    } else {
      newSet.add(key);
    }
    setCompletedActivities(newSet);
  };

  const currentPlan = PLANS[activeTab];

  return (
    <div className="min-h-screen relative pb-20 overflow-x-hidden">
      <FloatingHearts />

      {/* Hero Section */}
      <header className="relative pt-12 pb-16 px-6 text-center z-10">
        <div className="inline-block p-4 bg-white/50 backdrop-blur-sm rounded-full mb-6 border border-pink-100 shadow-sm">
          <HeartIcon className="w-10 h-10 text-pink-500 animate-pulse" />
        </div>
        <h1 className="text-4xl md:text-6xl font-romantic text-emerald-900 mb-4 drop-shadow-sm">
          Plano pra manter o amor quentinho
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Fim de semana com as crianças e fim de semana só do casal. Simples, acessível e cheio de carinho.
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-6 z-10 relative">
        {/* Navigation Tabs */}
        <div className="flex bg-gray-100/80 backdrop-blur p-1.5 rounded-3xl mb-8 shadow-inner">
          <button
            onClick={() => setActiveTab(TabType.KIDS)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-2xl transition-all duration-300 font-medium ${
              activeTab === TabType.KIDS 
                ? 'bg-white text-emerald-700 shadow-md' 
                : 'text-gray-500 hover:text-emerald-600'
            }`}
          >
            <Users className="w-5 h-5" />
            Com Crianças
          </button>
          <button
            onClick={() => setActiveTab(TabType.COUPLE)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-2xl transition-all duration-300 font-medium ${
              activeTab === TabType.COUPLE 
                ? 'bg-white text-pink-600 shadow-md' 
                : 'text-gray-500 hover:text-pink-500'
            }`}
          >
            <Heart className="w-5 h-5" />
            Só o Casal
          </button>
        </div>

        {/* Plan Section */}
        <div className="space-y-8">
          {/* Section Header */}
          <div className="bg-emerald-800 text-white p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <BookOpen className="w-32 h-32" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-emerald-600/50 text-emerald-100 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  Objetivo
                </span>
              </div>
              <h2 className="text-3xl font-bold mb-2">{currentPlan.title}</h2>
              <p className="text-emerald-100 opacity-90 italic mb-4">{currentPlan.subtitle}</p>
              <div className="flex items-start gap-3 bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                <Info className="w-5 h-5 mt-1 shrink-0" />
                <p className="text-sm">{currentPlan.objective}</p>
              </div>
            </div>
          </div>

          {/* Daily Cards */}
          {currentPlan.days.map((day) => (
            <section key={day.id} className="bg-white rounded-3xl p-8 shadow-lg border border-gray-50 group hover:border-emerald-100 transition-colors">
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
                <ChevronRight className="w-5 h-5 text-emerald-500" />
                {day.title}
              </h3>
              <ul className="space-y-4">
                {day.activities.map((activity, idx) => (
                  <li 
                    key={idx}
                    onClick={() => toggleActivity(day.id, idx)}
                    className={`flex items-start gap-4 p-4 rounded-2xl cursor-pointer transition-all ${
                      completedActivities.has(`${day.id}-${idx}`)
                        ? 'bg-emerald-50 opacity-70'
                        : 'bg-gray-50 hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <div className={`mt-0.5 shrink-0 ${
                      completedActivities.has(`${day.id}-${idx}`) ? 'text-emerald-600' : 'text-gray-300'
                    }`}>
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <span className={`text-gray-700 leading-relaxed ${
                      completedActivities.has(`${day.id}-${idx}`) ? 'line-through' : ''
                    }`} dangerouslySetInnerHTML={{ __html: activity.replace(/<b>(.*?)<\/b>/g, '<strong>$1</strong>') }} />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* Golden Rule Note */}
          <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-2xl shadow-sm">
            <div className="flex gap-3">
              <Sparkles className="w-6 h-6 text-amber-500 shrink-0" />
              <div>
                <p className="font-bold text-amber-900 mb-1">Regra de Ouro</p>
                <p className="text-amber-800">Consistência é melhor que intensidade. Pequenos rituais diários mantêm a conexão viva.</p>
              </div>
            </div>
          </div>

          {/* AI Idea Generator */}
          <IdeaGenerator context={activeTab === TabType.KIDS ? 'Fim de semana com crianças presentes' : 'Fim de semana focado apenas no casal'} />

          {/* Fixed Questions Section */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 mt-12">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
              <MessageCircleHeart className="w-7 h-7 text-pink-500" />
              Perguntas para o Momento Casal
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {QUESTIONS.map((q, i) => (
                <div key={i} className="p-4 bg-pink-50/50 rounded-2xl border border-pink-100 text-gray-700 italic">
                  {q}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-20 text-center pb-12">
          <p className="text-romantic text-2xl text-emerald-800 mb-2">Plano feito com carinho 💚</p>
          <p className="text-gray-400 text-sm">Amor em Plano • 2024</p>
        </footer>
      </main>
    </div>
  );
};

// Simple icon imports replacement for the missing ones in Lucide React
const MessageCircleHeart = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    <path d="M12 7.5s-1-1.5-2.5-1.5C7.5 6 6 8.5 6 8.5c0 2 2.5 4.5 6 7 3.5-2.5 6-5 6-7s-1.5-2.5-3.5-2.5c-1.5 0-2.5 1.5-2.5 1.5z" />
  </svg>
);

export default App;
