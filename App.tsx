import React, { useState } from 'react';
import { BookOpen, Star } from 'lucide-react';
import { Tab } from './types';
import { GrammarLesson } from './components/GrammarLesson';
import Quiz from './components/Quiz';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('grammar');

  return (
    <div className="min-h-screen pb-10 font-sans selection:bg-orange-200 selection:text-orange-900 bg-orange-50/50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-orange-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center py-3 sm:h-24 gap-3">
            <div className="flex items-center gap-3">
              <span className="text-5xl filter drop-shadow-sm">🦊</span>
              <div className="leading-none">
                <h1 className="text-3xl font-black text-gray-800 brand-font tracking-tight">
                  Zootopia <span className="text-purple-600">Academy</span>
                </h1>
                <p className="text-sm font-bold text-gray-400 tracking-wider mt-1">瘋狂動物城英語班</p>
              </div>
            </div>
            
            <nav className="flex bg-gray-100 p-1.5 rounded-2xl w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('grammar')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-lg font-bold transition-all duration-200 ${
                  activeTab === 'grammar'
                    ? 'bg-white text-purple-700 shadow-sm ring-1 ring-black/5 transform scale-100'
                    : 'text-gray-500 hover:bg-gray-200 hover:text-gray-700'
                }`}
              >
                <BookOpen size={22} strokeWidth={2.5} />
                Grammar
              </button>
              <button
                onClick={() => setActiveTab('quiz')}
                className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-lg font-bold transition-all duration-200 ${
                  activeTab === 'quiz'
                    ? 'bg-white text-orange-600 shadow-sm ring-1 ring-black/5 transform scale-100'
                    : 'text-gray-500 hover:bg-gray-200 hover:text-gray-700'
                }`}
              >
                <Star size={22} strokeWidth={2.5} />
                Quiz
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {activeTab === 'grammar' && (
          <div className="animate-fade-in">
             <GrammarLesson />
          </div>
        )}
        {activeTab === 'quiz' && (
          <div className="animate-fade-in">
            <div className="text-center mb-6">
              <h2 className="text-4xl font-black brand-font text-orange-600 mb-1">Quiz Challenge</h2>
              <p className="text-gray-600 font-bold text-xl">動物城小測驗</p>
            </div>
            <Quiz />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center text-gray-400 text-sm mt-8 pb-4 font-bold">
        <p>ZOOTOPIA ACADEMY © 2024</p>
      </footer>
    </div>
  );
}

export default App;