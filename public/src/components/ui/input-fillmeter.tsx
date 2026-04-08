import React from 'react';
import { Volume2 } from 'lucide-react';

interface InputFillmeterProps {
  value: number; 
  onChange: (val: number) => void;
}

export const InputFillmeter: React.FC<InputFillmeterProps> = ({ value, onChange }) => (
  <div className="flex items-center gap-3 w-full">
    <Volume2 size={18} className="text-slate-400" />
    <input
      type="range"
      min="0"
      max="1"
      step="0.01"
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
    />
  </div>
);