
import React, { useState } from 'react';
import { ArrowLeft, Brain, Palette } from 'lucide-react';
import IdeaGenerator from './IdeaGenerator';
import ImageGenerator from './ImageGenerator';

interface AILabPageProps {
  onBack: () => void;
}

const AILabPage: React.FC<AILabPageProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'art' | 'business'>('art');

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-black selection:text-white">
       {/* Nav */}
       <nav className="fixed top-0 left-0 w-full z-50 p-6 bg-white/90 backdrop-blur-sm border-b border-gray-100 flex justify-between items-center">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          返回主页
        </button>
        <div className="text-xs font-bold uppercase tracking-widest text-gray-400">创新实验室</div>
      </nav>

      <div className="container mx-auto px-6 md:px-12 pt-32 pb-24">
         <header className="mb-16 text-center max-w-4xl mx-auto animate-fade-in-up">
            <span className="text-academy-gold text-xs font-bold uppercase tracking-[0.2em] mb-4 block">Future of Creativity</span>
            <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-8">AI 艺术智汇</h1>
            <p className="text-xl text-gray-600 font-light leading-relaxed">
              在这个数字与灵感共舞的空间里，我们为您提供最前沿的 AI 工具。
              <br className="hidden md:block"/>
              无论是构思下一个颠覆性的商业模式，还是创作一幅震撼人心的数字艺术品，未来触手可及。
            </p>
         </header>

         {/* Tabs */}
         <div className="flex justify-center mb-16 animate-fade-in-up delay-100">
            <div className="bg-white p-1.5 rounded-full border border-gray-200 shadow-sm inline-flex">
              <button
                onClick={() => setActiveTab('art')}
                className={`flex items-center gap-2 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === 'art' 
                    ? 'bg-black text-white shadow-md' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Palette className="w-4 h-4" />
                艺术生成工坊
              </button>
              <button
                onClick={() => setActiveTab('business')}
                className={`flex items-center gap-2 px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === 'business' 
                    ? 'bg-black text-white shadow-md' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <Brain className="w-4 h-4" />
                商业灵感顾问
              </button>
            </div>
         </div>

         <div className="animate-fade-in-up delay-200">
            {activeTab === 'art' ? (
                <div className="max-w-6xl mx-auto">
                    <ImageGenerator />
                </div>
            ) : (
                <div className="max-w-6xl mx-auto">
                    <IdeaGenerator />
                </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default AILabPage;
