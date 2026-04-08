import React from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  message: string;
  type?: ToastType;
}

interface ToasterProps {
  toasts: ToastMessage[];
  removeToast: (id: string) => void;
}

export const Toaster: React.FC<ToasterProps> = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-24 right-4 sm:right-6 z-[60] flex flex-col gap-2 pointer-events-none w-[calc(100%-2rem)] sm:w-auto max-w-sm">
      {toasts.map((toast) => {
        const type = toast.type || 'success';
        
        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 p-4 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] border backdrop-blur-md animate-[slideIn_0.2s_ease-out]
              ${
                type === 'error' 
                  ? 'bg-red-950/90 border-red-900/50 text-red-200' 
                  : type === 'success'
                  ? 'bg-emerald-950/90 border-emerald-900/50 text-emerald-200'
                  : 'bg-slate-800/90 border-slate-700/50 text-slate-200'
              }
            `}
          >
            {type === 'success' && <CheckCircle className="text-emerald-500 shrink-0" size={20} />}
            {type === 'error' && <AlertCircle className="text-red-500 shrink-0" size={20} />}
            {type === 'info' && <Info className="text-blue-400 shrink-0" size={20} />}
            
            <p className="flex-1 text-sm font-medium pr-2 leading-tight">
              {toast.message}
            </p>
            
            <button 
              onClick={() => removeToast(toast.id)}
              className="opacity-60 hover:opacity-100 hover:bg-white/10 rounded-md p-1.5 transition-all shrink-0"
              aria-label="Chiudi notifica"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};