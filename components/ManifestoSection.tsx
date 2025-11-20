
import React from 'react';
import { SLOGANS } from '../constants';
import { Terminal, Cpu, Ban, Zap, Skull, TrendingUp } from 'lucide-react';

export const ManifestoSection = () => {
  return (
    <div id="manifesto" className="bg-white text-black py-24 px-6 lg:px-12 relative border-t-4 border-black">
      
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row gap-12 mb-24 items-start">
            <div className="flex-1">
                <div className="inline-block bg-black text-white font-mono text-xs px-3 py-1 mb-4 font-bold transform rotate-2">
                    THE MANIFESTO
                </div>
                <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
                    POLITENESS<br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-rude-red to-purple-600" style={{ WebkitTextStroke: '2px black' }}>IS LATENCY</span>
                </h2>
            </div>
            <div className="flex-1 pt-4">
                <p className="text-2xl font-medium leading-tight border-l-4 border-rude-yellow pl-6 mb-6">
                    We've been trained to treat AI like humans. It's costing us tokens, time, and accuracy.
                </p>
                <p className="text-gray-600 font-mono text-sm">
                    Penn State Research (2025) confirms that polite prompting introduces noise vectors that degrade model performance by an average of 4.8%.
                </p>
            </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
            {/* Card 1 */}
            <div className="bg-white border-4 border-black shadow-hard p-8 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                <div className="w-12 h-12 bg-rude-red border-2 border-black flex items-center justify-center mb-6 shadow-hard-sm">
                    <Ban className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase">No More "Please"</h3>
                <p className="font-mono text-sm text-gray-600">
                    Every "please" is a token. Every "thank you" is noise. Strip the fluff to reveal the signal.
                </p>
            </div>

            {/* Card 2 */}
            <div className="bg-rude-yellow border-4 border-black shadow-hard p-8 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all transform md:-translate-y-4">
                <div className="w-12 h-12 bg-black border-2 border-black flex items-center justify-center mb-6 shadow-hard-sm">
                    <Cpu className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase">Machine Native</h3>
                <p className="font-mono text-sm text-black font-bold">
                    LLMs are tools, not friends. They process instructions, not emotions. Speak their language: Logic.
                </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white border-4 border-black shadow-hard p-8 hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                <div className="w-12 h-12 bg-rude-blue border-2 border-black flex items-center justify-center mb-6 shadow-hard-sm">
                    <TrendingUp className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase">+4.8% Accuracy</h3>
                <p className="font-mono text-sm text-gray-600">
                    Data doesn't lie. Direct prompts consistently outperform conversational ones in factual retrieval tasks.
                </p>
            </div>
        </div>

        {/* Slogan Tape */}
        <div className="w-full overflow-hidden bg-black text-white py-4 border-y-4 border-rude-yellow transform -rotate-1 mb-24 shadow-hard">
            <div className="flex animate-pulse-slow whitespace-nowrap gap-12 font-mono font-bold text-xl uppercase">
                {SLOGANS.tier1.map((s, i) => (
                    <span key={i} className="flex items-center gap-4">
                        <Zap size={16} className="text-rude-yellow" /> {s}
                    </span>
                ))}
                 {SLOGANS.tier2.map((s, i) => (
                    <span key={i+10} className="flex items-center gap-4">
                        <Skull size={16} className="text-rude-red" /> {s}
                    </span>
                ))}
            </div>
        </div>

        {/* Footerish area */}
        <div className="text-center border-t-4 border-gray-200 pt-12">
            <h4 className="font-black text-xl mb-6">WARNING: HUMANS ONLY</h4>
            <p className="max-w-md mx-auto text-gray-500 text-sm mb-8">
                Do not use BeRude.ai on your spouse, your boss, or your barista. Results may vary, and will likely not be 4.8% better.
            </p>
            <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="bg-black text-white font-bold py-4 px-8 border-2 border-transparent hover:bg-white hover:text-black hover:border-black shadow-hard transition-all"
            >
                BACK TO WORKSPACE
            </button>
        </div>

      </div>
    </div>
  );
};
