import React from 'react';
import { Search } from 'lucide-react';

export const InputSearchbar: React.FC<{
    value: string,
    onChange: (val: string) => void
}> = ({ value, onChange }) => (
    <div className="relative max-w-md w-full">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
        <input
            type="text"
            placeholder="Search..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 text-white rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:border-blue-500 transition-colors shadow-inner"
        />
    </div>
);