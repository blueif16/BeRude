
import React from 'react';
import { AppSettings } from '../types';
import { X, Sliders, Zap, Skull } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  setSettings: React.Dispatch<React.SetStateAction<AppSettings>>;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, settings, setSettings }) => {
  if (!isOpen) return null;

  const handleToggle = (key: keyof AppSettings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };
  
  const isUltra = settings.intensity === 'Ultra';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className={`bg-white w-full max-w-md border-4 border-black shadow-hard-lg animate-in fade-in zoom-in duration-200 ${isUltra ? 'shadow-rude-red' : ''}`}>
        
        {/* Header */}
        <div className={`border-b-4 border-black px-6 py-4 flex justify-between items-center transition-colors duration-300 ${isUltra ? 'bg-rude-red text-white' : 'bg-rude-yellow'}`}>
          <h2 className="text-xl font-black uppercase flex items-center gap-2">
            <Sliders size={24} /> {isUltra ? 'DANGER ZONE' : 'Config'}
          </h2>
          <button onClick={onClose} className="bg-black text-white p-1 hover:bg-white hover:text-black transition-colors border-2 border-black">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-8 space-y-8">
          {/* Intensity */}
          <div className="space-y-3">
            <label className="font-bold font-mono text-sm uppercase tracking-wider flex justify-between">
                Rudeness Level
                {isUltra && <span className="text-xs bg-rude-red text-white px-1 animate-pulse">PROFANITY ENABLED</span>}
            </label>
            <div className="flex flex-wrap border-2 border-black shadow-hard-sm">
              {(['Mild', 'Moderate', 'Aggressive'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setSettings(prev => ({ ...prev, intensity: level }))}
                  className={`flex-1 py-3 text-xs font-bold uppercase border-r-2 border-black last:border-r-0 transition-all ${
                    settings.intensity === level 
                      ? 'bg-black text-white' 
                      : 'bg-white text-black hover:bg-gray-100'
                  }`}
                >
                  {level}
                </button>
              ))}
              <button
                  onClick={() => setSettings(prev => ({ ...prev, intensity: 'Ultra' }))}
                  className={`flex-1 py-3 text-xs font-black uppercase transition-all flex items-center justify-center gap-1 ${
                    settings.intensity === 'Ultra'
                      ? 'bg-rude-red text-white border-t-2 border-black sm:border-t-0 sm:border-l-2' 
                      : 'bg-gray-100 text-gray-400 hover:bg-rude-red/20 hover:text-rude-red border-t-2 border-black sm:border-t-0 sm:border-l-2'
                  }`}
                >
                  {settings.intensity === 'Ultra' && <Skull size={12} />} ULTRA
                </button>
            </div>
          </div>

          {/* Toggles */}
          <div className="space-y-4">
            {[
              { key: 'addOpener', label: 'Assertive Opener', desc: 'Prepends "Listen:", "Look:", etc.' },
              { key: 'addEnding', label: 'Curt Ending', desc: 'Appends "No fluff.", "Just facts."' },
              { key: 'includeChallenges', label: 'Challenge Mode', desc: 'Adds "If you can handle it..."' }
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between group">
                <div>
                  <div className={`font-bold transition-colors ${isUltra ? 'text-rude-red' : 'text-black group-hover:text-rude-blue'}`}>{item.label}</div>
                  <div className="text-xs font-mono text-gray-500">{item.desc}</div>
                </div>
                <button 
                  onClick={() => handleToggle(item.key as keyof AppSettings)}
                  className={`w-12 h-6 border-2 border-black transition-colors relative shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                    // @ts-ignore
                    settings[item.key] ? (isUltra ? 'bg-rude-red' : 'bg-rude-blue') : 'bg-gray-200'
                  }`}
                >
                  <div className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white border border-black transition-transform ${
                    // @ts-ignore
                    settings[item.key] ? 'translate-x-6' : ''
                  }`} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 p-6 border-t-4 border-black text-center">
          <button onClick={onClose} className={`w-full py-4 text-white font-black uppercase tracking-widest border-2 border-transparent hover:border-black transition-all shadow-hard ${isUltra ? 'bg-rude-red' : 'bg-black hover:bg-rude-blue'}`}>
            {isUltra ? 'Confirm & Be Mean' : 'Save Configuration'}
          </button>
        </div>
      </div>
    </div>
  );
};
