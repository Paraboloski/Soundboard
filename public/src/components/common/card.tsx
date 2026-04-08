import React from 'react';

export const Card: React.FC<{
  children: React.ReactNode,
  className?:
  string
}> = ({ children, className = '' }) => (
  <div className={`bg-slate-800 rounded-xl p-4 shadow-lg flex flex-col items-center gap-3 border border-slate-700 relative group ${className}`}>
    {children}
  </div>
);