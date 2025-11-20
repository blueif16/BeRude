
import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Upload, 
  Clipboard, 
  User, 
  Target, 
  MessageSquare, 
  Share2, 
  Save, 
  RefreshCw, 
  Copy, 
  AlertTriangle,
  ChevronRight,
  ArrowRight,
  Image as ImageIcon
} from 'lucide-react';
import { HUMAN_PLATFORMS, HUMAN_RELATIONSHIPS, HUMAN_TONES, HALL_OF_FLAMES } from '../constants';
import { HumanContext } from '../types';

export const RudeToHumans: React.FC = () => {
  const [textInput, setTextInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedComeback, setGeneratedComeback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  
  const [context, setContext] = useState<HumanContext>({
    platform: 'League of Legends',
    relationship: 'Random teammate',
    tone: 'Devastating but classy',
    intensity: 7
  });

  // Mock generation logic since we're not hooking up a real backend yet
  const generateComeback = () => {
    if (!textInput) return;
    
    setIsGenerating(true);
    
    // Simulate API delay
    setTimeout(() => {
      const intensityMod = context.intensity > 8 ? "absolute destruction" : "subtle jab";
      const comeBacks = [
        `Listen here you ${context.platform} casual. ${textInput}? Really? That's the best you got? My router has more IQ points than that statement.`,
        `I'd reply to "${textInput}" but I don't have the time to explain basic logic to someone who plays ${context.platform} like they're using a trackpad.`,
        `Oh look, the ${context.relationship} is talking again. "${textInput}" - fascinating insight. Did you come up with that all by yourself or did you need a tutorial?`,
        `Regarding "${textInput}": I've seen better insults in a preschool lobby. Step up your game or mute yourself.`
      ];
      
      const random = comeBacks[Math.floor(Math.random() * comeBacks.length)];
      setGeneratedComeback(random);
      setIsGenerating(false);
    }, 1500);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Mock OCR - simulate reading text
      setTextInput("Simulated OCR Text: 'You are actual trash uninstall the game now'");
    }
  };

  const handleCopy = () => {
    if (generatedComeback) {
      navigator.clipboard.writeText(generatedComeback);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-gray-900 text-white font-sans overflow-y-auto w-full h-full overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-red-600 to-red-900 py-20 px-6 text-center border-b-4 border-black relative pattern-grid-dark">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-block p-4 bg-black border-2 border-white shadow-[4px_4px_0px_white] mb-6 transform -rotate-2">
            <Flame size={48} className="text-red-500 animate-pulse" />
          </div>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 drop-shadow-xl">
            They Started It.<br/>
            <span className="text-black bg-white px-2">You Finish It.</span>
          </h1>
          <p className="text-xl font-mono font-bold opacity-90 max-w-2xl mx-auto">
            Upload their BS. Get the perfect comeback.
            <br/>
            <span className="text-sm bg-black/50 px-2 py-1 rounded mt-2 inline-block">Powered by Pure Spite & AI</span>
          </p>
        </div>
        
        {/* Overlay pattern */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')]"></div>
      </section>

      <main className="max-w-5xl mx-auto px-6 -mt-10 relative z-20 pb-24">
        
        {/* Main Card */}
        <div className="bg-gray-900 border-4 border-white shadow-[8px_8px_0px_#dc2626]">
          
          {/* Upload Area */}
          <div className="p-8 md:p-12 border-b-4 border-gray-800">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-red-600 text-white w-8 h-8 flex items-center justify-center font-black border border-white">1</div>
              <h2 className="text-2xl font-black uppercase">Show Me What They Said</h2>
            </div>

            <div 
              className={`relative h-64 border-4 border-dashed rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer
                ${dragActive ? 'border-red-500 bg-red-900/20' : 'border-gray-700 bg-gray-800 hover:bg-gray-800/80 hover:border-gray-500'}
              `}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input 
                type="file" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                onChange={() => setTextInput("Simulated OCR Text: 'Why are you feeding?'")}
              />
              <Upload size={48} className="mb-4 text-gray-400" />
              <p className="font-bold text-lg mb-2">Drop screenshot here</p>
              <p className="text-gray-500 font-mono text-sm">or click to browse</p>
            </div>

            <div className="mt-6">
              <div className="flex justify-between items-end mb-2">
                <label className="font-bold text-sm text-gray-400 uppercase">Or paste text manually</label>
                <button 
                  onClick={async () => {
                    const text = await navigator.clipboard.readText();
                    setTextInput(text);
                  }}
                  className="text-xs bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded border border-gray-600 flex items-center gap-2"
                >
                  <Clipboard size={12} /> Paste from clipboard
                </button>
              </div>
              <textarea 
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="e.g., 'You're trash, uninstall the game'"
                className="w-full bg-black border-2 border-gray-700 p-4 text-white font-mono focus:border-red-500 focus:ring-0 outline-none h-32 resize-none rounded-lg"
              />
            </div>
          </div>

          {/* Context Settings */}
          <div className="p-8 md:p-12 bg-gray-800 border-b-4 border-gray-700">
             <div className="flex items-center gap-3 mb-6">
              <div className="bg-red-600 text-white w-8 h-8 flex items-center justify-center font-black border border-white">2</div>
              <h2 className="text-2xl font-black uppercase">Set The Scene</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-bold text-gray-400 text-xs uppercase">Platform</label>
                <div className="relative">
                  <select 
                    className="w-full appearance-none bg-black border-2 border-gray-600 px-4 py-3 font-bold text-white rounded-none focus:border-red-500 outline-none"
                    value={context.platform}
                    onChange={(e) => setContext({...context, platform: e.target.value})}
                  >
                    {HUMAN_PLATFORMS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-bold text-gray-400 text-xs uppercase">Relationship</label>
                 <div className="relative">
                  <select 
                    className="w-full appearance-none bg-black border-2 border-gray-600 px-4 py-3 font-bold text-white rounded-none focus:border-red-500 outline-none"
                    value={context.relationship}
                    onChange={(e) => setContext({...context, relationship: e.target.value})}
                  >
                    {HUMAN_RELATIONSHIPS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-bold text-gray-400 text-xs uppercase">Tone</label>
                 <div className="relative">
                  <select 
                    className="w-full appearance-none bg-black border-2 border-gray-600 px-4 py-3 font-bold text-white rounded-none focus:border-red-500 outline-none"
                    value={context.tone}
                    onChange={(e) => setContext({...context, tone: e.target.value})}
                  >
                    {HUMAN_TONES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-bold text-gray-400 text-xs uppercase flex justify-between">
                  Intensity <span className="text-red-500">{context.intensity}/10</span>
                </label>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={context.intensity}
                  onChange={(e) => setContext({...context, intensity: parseInt(e.target.value)})}
                  className="w-full h-3 bg-black rounded-lg appearance-none cursor-pointer accent-red-600 border border-gray-600"
                />
                <div className="flex justify-between text-[10px] font-mono text-gray-500 uppercase">
                  <span>Mild Sass</span>
                  <span>Nuclear ☢️</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action */}
          <div className="p-8 bg-black text-center">
            <button 
              onClick={generateComeback}
              disabled={!textInput || isGenerating}
              className={`
                w-full md:w-auto px-12 py-5 font-black text-xl uppercase tracking-widest text-white
                border-2 border-white shadow-[6px_6px_0px_#dc2626] transition-all
                ${!textInput ? 'opacity-50 cursor-not-allowed bg-gray-800' : 'bg-gradient-to-r from-red-600 to-red-700 hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:bg-red-800'}
              `}
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-3">
                  <RefreshCw className="animate-spin" /> Crafting Destruction...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-3">
                  <Flame className="fill-white" /> Generate Comeback
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {generatedComeback && (
          <div className="mt-12 animate-in slide-in-from-bottom-8 duration-500">
            <div className="bg-black border-2 border-red-500 shadow-[0_0_50px_rgba(220,38,38,0.3)] p-8 md:p-10 relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-red-600 text-white px-3 py-1 text-xs font-bold font-mono uppercase border-b border-l border-white">
                 Toxicity Level: Critical
              </div>
              
              <h3 className="text-gray-400 font-bold text-sm uppercase mb-4 flex items-center gap-2">
                <Target className="text-red-500" size={16} /> Your Payload
              </h3>
              
              <div className="text-xl md:text-3xl font-mono font-bold leading-relaxed text-white mb-8">
                "{generatedComeback}"
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={handleCopy}
                  className={`flex items-center gap-2 px-6 py-3 font-bold text-sm uppercase border border-white transition-colors ${copied ? 'bg-green-500 text-black border-green-500' : 'bg-white text-black hover:bg-gray-200'}`}
                >
                  {copied ? <span className="flex gap-2 items-center">Copied</span> : <span className="flex gap-2 items-center"><Copy size={16} /> Copy Text</span>}
                </button>
                <button onClick={generateComeback} className="flex items-center gap-2 px-6 py-3 font-bold text-sm uppercase border border-white text-white hover:bg-white/10 transition-colors">
                  <RefreshCw size={16} /> Reroll
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Hall of Flames */}
        <div className="mt-24">
           <h2 className="text-3xl font-black uppercase mb-8 flex items-center gap-3">
             <span className="text-orange-500">🔥</span> Hall of Flames
           </h2>
           
           <div className="flex overflow-x-auto pb-8 gap-6 snap-x">
             {HALL_OF_FLAMES.map((flame, i) => (
               <div key={i} className="snap-center shrink-0 w-[350px] bg-gray-800 border border-gray-700 p-6 hover:border-red-500 transition-colors shadow-lg rounded-xl relative group">
                 <div className="absolute top-4 right-4 bg-black/50 px-2 py-1 rounded text-xs font-mono text-gray-400">
                    {flame.stats.upvotes} 🔥
                 </div>
                 <div className="mb-4">
                    <span className="text-xs font-bold uppercase text-red-400 tracking-wider">{flame.platform}</span>
                 </div>
                 <div className="bg-black/40 p-3 rounded border-l-2 border-gray-600 mb-4 text-sm text-gray-300 italic">
                    "{flame.theySaid}"
                 </div>
                 <div className="text-white font-bold leading-relaxed text-lg">
                    {flame.weSaid}
                 </div>
                 <div className="mt-4 pt-4 border-t border-gray-700 flex items-center gap-2 text-xs font-mono text-gray-500">
                    <AlertTriangle size={12} /> {flame.stats.tone}
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="mt-16 text-center text-gray-500 text-sm font-mono">
           ⚠️ Use responsibly. We are not responsible for bans, breakups, or HR meetings.
        </div>

      </main>
    </div>
  );
};
