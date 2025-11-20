
import React, { ReactNode } from 'react';

interface StatsProps {
  items: {
    icon: ReactNode;
    label: string;
    value: string | number;
    highlight?: boolean;
  }[];
  className?: string;
}

export const StatsBar: React.FC<StatsProps> = ({ items, className = '' }) => {
  return (
    <div className={`flex flex-wrap gap-4 items-center ${className}`}>
      {items.map((item, idx) => (
        <div 
          key={idx} 
          className={`
            flex items-center gap-3 px-4 py-2 border-2 border-black shadow-hard-sm
            ${item.highlight ? 'bg-rude-yellow' : 'bg-white'}
          `}
        >
          <span className="text-black">{item.icon}</span>
          <div className="flex flex-col leading-none">
            <span className="uppercase tracking-tighter text-[10px] font-black mb-0.5 opacity-70">{item.label}</span>
            <span className="font-mono font-bold text-black text-sm">{item.value}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
