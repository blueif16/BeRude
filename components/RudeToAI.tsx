
import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  ArrowRight, 
  Zap, 
  Trash2,
  Type, 
  AlignLeft, 
  Activity, 
  Crosshair, 
  TrendingDown, 
  Sparkles,
  ArrowDown,
  RefreshCw,
  Skull
} from 'lucide-react';
import { AppSettings, TransformationResult } from '../types';
import { transformText } from '../services/transformer';
import { SettingsModal } from './SettingsModal';
import { ResearchPanel } from './ResearchPanel';
import { StatsBar } from './StatsBar';
import { ManifestoSection } from './ManifestoSection';
import { ComparisonSection } from './ComparisonSection';
import { KickingLogo } from './KickingLogo';
import { SUGGESTION_TEMPLATES } from '../constants';

export const RudeToAI: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<TransformationResult | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [settings, setSettings] = useState<AppSettings>({
    intensity: 'Moderate',
    addOpener: true,
    addEnding: true,
    includeChallenges: false,
    autoRefresh: true,
    refreshInterval: 5000
  });

  // Theme State
  const isUltra = settings.intensity === 'Ultra';
  const accentColor = isUltra ? 'bg-rude-red' : 'bg-rude-yellow';
  const hoverAccent = isUltra ? 'hover:bg-orange-600' : 'hover:bg-rude-yellow';
  const buttonClass = isUltra ? 'bg-rude-red text-white hover:bg-black' : 'bg-black text-white hover:bg-rude-blue';

  // Suggestion Rotation
  const [suggestionIndex, setSuggestionIndex] = useState(0);

  useEffect(() => {
    if (settings.autoRefresh && !input) {
      const interval = setInterval(() => {
        setSuggestionIndex(prev => (prev + 1) % SUGGESTION_TEMPLATES.length);
      }, settings.refreshInterval);
      return () => clearInterval(interval);
    }
  }, [settings.autoRefresh, settings.refreshInterval, input]);

  // Real-time transformation
  useEffect(() => {
    setResult(transformText(input, settings));
    setCopied(false);
  }, [input, settings]);

  const handleCopy = async () => {
    if (result?.transformed) {
      await navigator.clipboard.writeText(result.transformed);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSuggestionClick = (template: typeof SUGGESTION_TEMPLATES[0]) => {
    const randomTopic = template.topics[Math.floor(Math.random() * template.topics.length)];
    const politeMap = {
      "Figure out": "Could you please help me figure out",
      "Explain": "I was wondering if you could explain",
      "Generate": "Would you mind generating"
    };
    // @ts-ignore
    const politeOpener = politeMap[template.opener] || "Could you please help with";
    setInput(`${politeOpener} ${randomTopic}? I would really appreciate it.`);
  };

  const scrollToComp = () => {
    document.getElementById('comparison')?.scrollIntoView({ behavior: 'smooth' });
  };

  const currentSuggestion = SUGGESTION_TEMPLATES[suggestionIndex];

  return (
    <div className={`bg-gray-50 text-black font-sans overflow-y-auto w-full h-full overflow-x-hidden ${isUltra ? 'theme-ultra' : ''}`}>
      
      {/* Header */}
      <header className="h-[88px] bg-white border-b-4 border-black flex items-center justify-between px-6 lg:px-12 sticky top-0 z-50 shadow-hard-sm">
        <div className="flex items-center gap-4">
          <div className={`text-black p-2 border-2 border-transparent ${hoverAccent} hover:text-black hover:border-black transition-colors shadow-hard-sm cursor-pointer ${accentColor}`}>
            <KickingLogo className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tighter text-black leading-none uppercase italic flex gap-2 items-center">
               BeRude.ai {isUltra && <Skull size={24} className="text-rude-red animate-pulse" />}
            </h1>
            <p className={`text-[11px] font-bold font-mono inline-block px-1 border border-black mt-1 ${accentColor}`}>
              {isUltra ? 'PROFANITY_MODE_ENGAGED' : 'ACCURACY +4.8%'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
           <button 
             onClick={scrollToComp}
             className="hidden md:flex items-center gap-2 text-sm font-bold uppercase tracking-wider border-2 border-black px-4 py-2 hover:bg-black hover:text-white transition-all shadow-hard-sm active:translate-y-1 active:shadow-none"
           >
             See Proof <ArrowDown size={16} />
           </button>
           
           <button 
            onClick={() => setIsSettingsOpen(true)}
            className={`p-3 bg-white border-2 border-black transition-colors shadow-hard-sm active:translate-y-1 active:shadow-none ${isUltra ? 'hover:bg-rude-red hover:text-white' : 'hover:bg-gray-100'}`}
           >
             <Settings size={24} />
           </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="w-full flex flex-col md:flex-row relative min-h-[calc(100vh-88px)]">
        
        {/* Left Panel: Polite Input */}
        <div className="flex-1 bg-white border-r-4 border-black flex flex-col relative group p-2">
          <div className="flex items-center justify-between px-6 py-4 border-b-2 border-gray-100">
            <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
              <span className="w-3 h-3 bg-gray-300 rounded-full"></span> Input Source
            </h2>
            {input && (
              <button onClick={() => setInput('')} className="text-gray-400 hover:text-rude-red transition-colors p-2 border border-transparent hover:border-rude-red rounded">
                <Trash2 size={18} />
              </button>
            )}
          </div>
          
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your overly polite prompt here..."
            className="flex-1 w-full bg-transparent border-none resize-none px-8 py-8 text-xl md:text-2xl leading-relaxed focus:ring-0 placeholder:text-gray-200 text-gray-800 outline-none font-medium font-sans"
            spellCheck={false}
            autoFocus
          />

          {/* Left Stats */}
          <div className="px-6 py-6">
             <StatsBar items={[
               { icon: <Type size={16} />, label: "chars", value: result?.stats.originalChars || 0 },
               { icon: <AlignLeft size={16} />, label: "words", value: result?.stats.originalWords || 0 },
               { icon: <Activity size={16} />, label: "fluff level", value: (result?.stats.originalWords || 0) > 20 ? "CRITICAL" : "NORMAL", highlight: (result?.stats.originalWords || 0) > 20 }
             ]} />
          </div>
        </div>

        {/* Central Action Arrow */}
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
          <div className={`p-6 bg-white border-4 border-black shadow-hard transition-all duration-300 ${input ? 'rotate-0 scale-110' : '-rotate-12 scale-100'}`}>
            <ArrowRight size={32} className={`text-black ${input ? 'animate-pulse' : ''}`} />
          </div>
        </div>

        {/* Right Panel: Direct Output */}
        <div className="flex-1 bg-gray-50 flex flex-col relative pattern-grid p-2">
           <div className="flex items-center justify-between px-6 py-4 border-b-2 border-black/10 bg-white/50 backdrop-blur">
            <h2 className="text-sm font-black text-black uppercase tracking-widest flex items-center gap-2">
              <Zap size={16} className={`${isUltra ? 'text-rude-red' : 'text-rude-yellow'} fill-black`} /> Optimized Output
            </h2>
            <span className={`text-[10px] font-black font-mono text-white px-2 py-1 shadow-hard-sm border border-white ${isUltra ? 'bg-rude-red' : 'bg-black'}`}>READY_FOR_LLM</span>
          </div>

          <div className="flex-1 p-8 overflow-y-auto relative flex flex-col">
            {!input ? (
              <div className="my-auto max-w-md mx-auto w-full">
                <div className={`bg-white border-4 border-black shadow-hard p-8 text-center transform hover:-translate-y-1 transition-transform ${isUltra ? 'shadow-rude-red' : ''}`}>
                  <h3 className="text-3xl font-black mb-4 italic">"BE {isUltra ? 'FUCKING ' : ''}RUDE."</h3>
                  <p className="font-mono text-sm text-gray-500 mb-8">
                    Politeness adds noise. DirectPrompt strips the fluff.
                  </p>

                  {/* Suggestion Button */}
                  <button 
                    onClick={() => handleSuggestionClick(currentSuggestion)}
                    key={suggestionIndex}
                    className={`w-full text-left group relative border-2 border-black p-4 transition-all hover:shadow-hard-sm hover:bg-white ${accentColor}`}
                  >
                     <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold bg-black text-white px-2 py-0.5">TRY THIS:</span>
                        <RefreshCw size={14} className="group-hover:rotate-180 transition-transform" />
                     </div>
                     <div className="font-mono text-sm font-bold leading-relaxed">
                        [{currentSuggestion.opener}] {currentSuggestion.topics[0]}...
                     </div>
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col animate-in slide-in-from-bottom-4 duration-500">
                 <div className={`bg-white border-4 border-black shadow-hard p-8 h-full ${isUltra ? 'shadow-rude-red' : ''}`}>
                    <div className="font-mono text-xl md:text-2xl leading-relaxed text-black font-bold whitespace-pre-wrap">
                        {result?.transformed}
                    </div>
                 </div>
              </div>
            )}
          </div>

          {/* Right Stats & Actions */}
          <div className="px-6 py-6 flex flex-col md:flex-row gap-4 justify-between items-center">
             <StatsBar className={isUltra ? 'bg-white' : ''} items={[
               { icon: <Crosshair size={16} />, label: "est. tokens", value: result?.stats.estimatedTokens || 0 },
               { icon: <TrendingDown size={16} />, label: "reduced", value: `${result?.stats.reductionPercentage || 0}%` },
               { icon: <Sparkles size={16} />, label: "boost", value: "+4.8%", highlight: true }
             ]} />

             {input && (
               <button 
                onClick={handleCopy}
                className={`
                  flex items-center gap-2 px-8 py-4 font-black text-sm uppercase tracking-widest border-4 border-black shadow-hard transition-all active:translate-y-1 active:shadow-none
                  ${copied ? 'bg-green-400 text-black' : buttonClass}
                `}
               >
                 {copied ? "COPIED!" : isUltra ? "STEAL THIS" : "COPY OUTPUT"}
               </button>
             )}
          </div>
        </div>

      </main>
      
      <ComparisonSection />
      <ManifestoSection />

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={settings}
        setSettings={setSettings}
      />

      <ResearchPanel />
    </div>
  );
};
