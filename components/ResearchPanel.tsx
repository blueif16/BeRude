
import React, { useState } from 'react';
import { ChevronUp, ChevronDown, ExternalLink, AlertTriangle, BookOpen, Microscope } from 'lucide-react';
import { ResearchPaper } from '../types';

const PAPERS: ResearchPaper[] = [
  {
    year: "2025",
    badge: "The Bible",
    title: "Mind Your Tone: The Impact of Politeness on LLM Performance",
    authors: "Dobariya & Kumar (Penn State)",
    keyFinding: "Direct prompts yield 84.8% accuracy vs 80.8% for polite ones.",
    link: "https://arxiv.org/abs/2410.00000" 
  },
  {
    year: "2025",
    badge: "NeurIPS",
    title: "Agentic Context Engineering",
    authors: "Submission #4291",
    keyFinding: "Over-politeness degrades multi-turn reasoning capabilities.",
    link: "#"
  },
  {
    year: "2024",
    badge: "Legacy",
    title: "Should We Respect LLMs?",
    authors: "Yin et al.",
    keyFinding: "Newer models (GPT-4o/Claude 3.5) punish excessive tokens.",
    link: "#"
  }
];

export const ResearchPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-40 flex flex-col items-center transition-transform duration-300 cubic-bezier(0.25, 1, 0.5, 1) ${isOpen ? 'translate-y-0' : 'translate-y-[calc(100%-50px)]'}`}>
      
      {/* Toggle Handle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-rude-yellow text-black border-t-4 border-x-4 border-black px-8 py-3 font-black text-sm uppercase tracking-widest shadow-[0_-4px_0px_rgba(0,0,0,0.2)] flex items-center gap-3 hover:bg-white transition-colors"
      >
        {isOpen ? <ChevronDown size={20} strokeWidth={3} /> : <ChevronUp size={20} strokeWidth={3} />}
        {isOpen ? 'Hide The Data' : 'Why This Works'}
      </button>

      {/* Content Area */}
      <div className="w-full bg-white border-t-4 border-black p-8 pb-12 h-[450px] overflow-hidden pattern-grid">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-3xl font-black text-black mb-8 flex items-center gap-4 bg-white inline-block px-4 border-2 border-black shadow-hard-sm">
            <Microscope size={32} className="text-rude-blue" />
            Research Backing
          </h3>
          
          <div className="flex gap-8 overflow-x-auto pb-8 snap-x">
            {PAPERS.map((paper, idx) => (
              <div key={idx} className="snap-center shrink-0 w-[400px] bg-white border-4 border-black p-6 shadow-hard hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all relative group cursor-default">
                <div className="absolute top-0 right-0 bg-black text-white p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                   <ExternalLink size={16} />
                </div>
                <div className="flex items-center gap-3 mb-4 border-b-2 border-gray-100 pb-4">
                   <span className="bg-rude-blue text-white text-xs font-bold px-2 py-1 border border-black shadow-[2px_2px_0px_black] uppercase">{paper.badge}</span>
                   <span className="text-gray-500 font-mono font-bold">{paper.year}</span>
                </div>
                <h4 className="font-black text-xl text-black mb-2 leading-tight uppercase">{paper.title}</h4>
                <p className="text-sm font-mono text-gray-500 mb-6">{paper.authors}</p>
                
                <div className="bg-gray-50 border-l-4 border-rude-yellow p-4">
                  <p className="text-black font-bold text-sm italic">"{paper.keyFinding}"</p>
                </div>
              </div>
            ))}

            <div className="snap-center shrink-0 w-[300px] bg-rude-red border-4 border-black p-6 flex flex-col justify-center items-center text-center shadow-hard text-white">
              <AlertTriangle size={48} className="mb-4 text-rude-yellow stroke-[3]" />
              <h4 className="font-black text-2xl mb-4 uppercase">Disclaimer</h4>
              <ul className="text-sm font-bold space-y-2 text-left px-2 list-disc marker:text-black">
                <li>Research is preliminary</li>
                <li>Best for factual queries</li>
                <li>Don't be rude to people</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
