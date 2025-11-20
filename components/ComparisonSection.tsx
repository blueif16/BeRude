
import React, { useState } from 'react';
import { DEMO_COMPARISON } from '../constants';
import { Bot, Timer, Zap, MessageSquare, Heart, Brain } from 'lucide-react';

export const ComparisonSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'polite' | 'rude'>('rude');

  return (
    <div id="comparison" className="w-full bg-rude-yellow border-t-4 border-black py-20 px-6 md:px-12 relative pattern-grid">
      <div className="max-w-6xl mx-auto">
        
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-black mb-4 uppercase transform -rotate-1">
            See the <span className="bg-white px-2 border-2 border-black shadow-hard-sm">Difference</span>
          </h2>
          <p className="text-lg font-mono font-bold text-black/80 max-w-2xl mx-auto">
            Politeness is a mask. BeRude.ai removes it to reveal your true intent.
            <br/>
            <span className="bg-black text-white px-1">Higher Emotional Accuracy. Lower Latency.</span>
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-stretch">
          
          {/* Polite Card */}
          <div className={`flex-1 bg-white border-4 border-black shadow-hard transition-all duration-300 relative group ${activeTab === 'polite' ? 'scale-[1.02] z-10' : 'opacity-80 grayscale hover:grayscale-0'}`}
               onClick={() => setActiveTab('polite')}>
            <div className="bg-gray-100 border-b-4 border-black p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🥱</span>
                <h3 className="font-bold font-mono text-xl">Socially Anxious User</h3>
              </div>
              <span className="bg-gray-200 px-2 py-1 text-xs font-bold border border-gray-400 rounded">Masked Intent</span>
            </div>
            
            <div className="p-6 flex flex-col gap-6">
              {/* Prompt */}
              <div className="bg-blue-50 p-4 border-2 border-blue-100 rounded-lg rounded-tl-none relative">
                <div className="absolute -top-3 -left-1 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 border border-black">PROMPT</div>
                <p className="text-gray-600 font-medium italic">"{DEMO_COMPARISON.polite.prompt}"</p>
              </div>

              {/* Response */}
              <div className="bg-gray-50 p-4 border-l-4 border-gray-300 text-sm leading-relaxed text-gray-500">
                <div className="flex items-center gap-2 mb-2 text-gray-400 font-bold text-xs uppercase">
                  <Bot size={14} /> AI Response (Confused)
                </div>
                {DEMO_COMPARISON.polite.response}
              </div>

              <div className="mt-auto pt-4 border-t-2 border-dashed border-gray-200 flex justify-between text-xs font-mono text-gray-400">
                 <span className="flex items-center gap-1"><Heart size={14}/> Emotional Accuracy: Low</span>
                 <span className="flex items-center gap-1"><MessageSquare size={14}/> Tokens: {DEMO_COMPARISON.polite.tokens}</span>
              </div>
            </div>
          </div>

          {/* VS Badge */}
          <div className="md:self-center text-center z-20 -my-4 md:my-0 md:-mx-4">
             <div className="bg-rude-red text-white font-black text-2xl p-4 rounded-full border-4 border-black shadow-hard animate-pulse">
               VS
             </div>
          </div>

          {/* Rude Card */}
          <div className={`flex-1 bg-white border-4 border-black shadow-hard transition-all duration-300 relative ${activeTab === 'rude' ? 'scale-[1.02] ring-4 ring-rude-yellow z-10' : 'opacity-80 grayscale hover:grayscale-0'}`}
               onClick={() => setActiveTab('rude')}>
             <div className="bg-rude-black text-white border-b-4 border-black p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-2xl">😈</span>
                <h3 className="font-bold font-mono text-xl text-rude-yellow">True Feelings</h3>
              </div>
              <span className="bg-rude-red text-white px-2 py-1 text-xs font-bold border border-black shadow-[2px_2px_0px_white]">Raw Intent</span>
            </div>
            
            <div className="p-6 flex flex-col gap-6">
              {/* Prompt */}
              <div className="bg-yellow-50 p-4 border-2 border-black shadow-[4px_4px_0px_#cbd5e1] relative">
                <div className="absolute -top-3 -left-1 bg-rude-black text-rude-yellow text-[10px] font-bold px-2 py-1 border border-black">PROMPT</div>
                <p className="text-black font-bold font-mono">"{DEMO_COMPARISON.rude.prompt}"</p>
              </div>

              {/* Response */}
              <div className="bg-green-50 p-4 border-l-4 border-black text-sm leading-relaxed text-black font-medium">
                <div className="flex items-center gap-2 mb-2 text-green-700 font-bold text-xs uppercase">
                  <Zap size={14} /> AI Response (Precise)
                </div>
                {DEMO_COMPARISON.rude.response}
              </div>

              <div className="mt-auto pt-4 border-t-2 border-black flex justify-between text-xs font-mono text-black font-bold">
                 <span className="flex items-center gap-1"><Brain size={14}/> Emotional Accuracy: High</span>
                 <span className="flex items-center gap-1 bg-green-200 px-1 border border-black"><MessageSquare size={14}/> Tokens: {DEMO_COMPARISON.rude.tokens} (-72%)</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
