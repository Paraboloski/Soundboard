import { Card } from '../common/card';
import { Button } from '../common/button';
import { MenuForm } from '../ui/menu-settings';
import { MenuUpload } from '../ui/menu-upload';
import { useAudio } from '../../hooks/useAudio';
import { useLiveQuery } from 'dexie-react-hooks';
import { db, type SoundRecord } from '../../data/db';
import React, { useState, useCallback } from 'react';
import { InputSearchbar } from '../ui/input-searchbar';
import { Settings, Trash2, Plus, Play, Pause } from 'lucide-react';
import { Toaster, type ToastMessage, type ToastType } from '../common/toaster';


const BUTTON_COLORS = [
  { bg: 'bg-red-500', hover: 'hover:bg-red-400', active: 'shadow-[0_2px_0_#7f1d1d]', idle: 'shadow-[0_8px_0_#7f1d1d]', ring: 'ring-red-500', glow: 'shadow-red-500/20' },
  { bg: 'bg-blue-500', hover: 'hover:bg-blue-400', active: 'shadow-[0_2px_0_#1e3a8a]', idle: 'shadow-[0_8px_0_#1e3a8a]', ring: 'ring-blue-500', glow: 'shadow-blue-500/20' },
  { bg: 'bg-green-500', hover: 'hover:bg-green-400', active: 'shadow-[0_2px_0_#14532d]', idle: 'shadow-[0_8px_0_#14532d]', ring: 'ring-green-500', glow: 'shadow-green-500/20' },
  { bg: 'bg-yellow-500', hover: 'hover:bg-yellow-400', active: 'shadow-[0_2px_0_#713f12]', idle: 'shadow-[0_8px_0_#713f12]', ring: 'ring-yellow-500', glow: 'shadow-yellow-500/20' },
  { bg: 'bg-purple-500', hover: 'hover:bg-purple-400', active: 'shadow-[0_2px_0_#4c1d95]', idle: 'shadow-[0_8px_0_#4c1d95]', ring: 'ring-purple-500', glow: 'shadow-purple-500/20' },
  { bg: 'bg-teal-500', hover: 'hover:bg-teal-400', active: 'shadow-[0_2px_0_#134e4a]', idle: 'shadow-[0_8px_0_#134e4a]', ring: 'ring-teal-500', glow: 'shadow-teal-500/20' },
];

const SoundItem: React.FC<{
  sound: SoundRecord;
  isActive: boolean;
  isPlaying: boolean;
  onTogglePlay: (s: SoundRecord) => void;
  onDelete: (id: number) => void;
  onOpenSettings: (s: SoundRecord) => void;
}> = ({ sound, isActive, isPlaying, onTogglePlay, onDelete, onOpenSettings }) => {

  const color = BUTTON_COLORS[sound.id! % BUTTON_COLORS.length];
  const isCurrentPlaying = isActive && isPlaying;

  const displayName = sound.name.length > 10
    ? `${sound.name.slice(0, 10)}...`
    : sound.name;

  return (
    <Card className={`flex flex-col h-full rounded-2xl p-3 sm:p-4 ${isCurrentPlaying ? `ring-2 ${color.ring} ${color.glow}` : ''}`}>
      <div className="flex-1 flex justify-center items-center w-full py-4 sm:py-6">
        <button
          onClick={() => onTogglePlay(sound)}
          className={`w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full transition-all duration-150 flex items-center justify-center shrink-0 mb-2
            ${color.bg} ${color.hover} 
            ${isCurrentPlaying ? `translate-y-[6px] ${color.active}` : color.idle}`}
        >
          {isCurrentPlaying ? (
            <Pause className="text-white/80 w-8 h-8 sm:w-10 sm:h-10" />
          ) : (
            <Play className="text-white/80 w-8 h-8 sm:w-10 sm:h-10 ml-1 sm:ml-2" />
          )}
        </button>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <div className="text-center font-bold text-sm sm:text-base text-slate-100 truncate w-full" title={sound.name}>
          {displayName}
        </div>

        <div className="flex w-full gap-2">
          <button
            onClick={() => onOpenSettings(sound)}
            className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl py-2 flex justify-center items-center transition-colors shadow-sm"
            title="Impostazioni"
          >
            <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={() => onDelete(sound.id!)}
            className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 rounded-xl py-2 flex justify-center items-center transition-colors shadow-sm"
            title="Elimina"
          >
            <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>
    </Card>
  );
};

export const SoundboardGrid: React.FC = () => {
  const [search, setSearch] = useState('');
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [settingsSound, setSettingsSound] = useState<SoundRecord | null>(null);

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const sounds = useLiveQuery(() => db.sounds.orderBy('createdAt').reverse().toArray());
  const filteredSounds = sounds?.filter(s => s.name.toLowerCase().includes(search.toLowerCase())) || [];
  const { activeSound, setActiveSound, isPlaying, togglePlay, updateActiveSoundSettings, stopPlayback } = useAudio();

  const handleUpload = async (files: { name: string, blob: Blob }[]) => {
    try {
      const existingSounds = await db.sounds.toArray();
      const existingNames = new Set(existingSounds.map(s => s.name));

      const newRecords = files.filter(f => !existingNames.has(f.name)).map(f => ({
        name: f.name, file: f.blob, volume: 1, loop: false, createdAt: Date.now()
      }));

      if (newRecords.length < files.length) {
        addToast(`${files.length - newRecords.length} suono/i già esistenti ignorati`, 'error');
      }

      if (newRecords.length > 0) {
        await db.sounds.bulkAdd(newRecords);
        addToast(`Caricati ${newRecords.length} suoni con successo`);
      }
    } catch (_) {
      addToast("Errore durante l'upload", 'error');
    }
  };

  const handleUpdate = async (id: number, updates: Partial<SoundRecord>) => {
    try {
      if (updates.name) {
        const existing = await db.sounds.where('name').equals(updates.name).first();
        if (existing && existing.id !== id) {
          addToast("Un suono con questo nome esiste già", 'error');
          return;
        }
      }

      await db.sounds.update(id, updates);
      if (activeSound?.id === id) {
        updateActiveSoundSettings(updates.volume ?? activeSound.volume, updates.loop ?? activeSound.loop);
        if (setActiveSound) {
          setActiveSound((prev) => prev ? { ...prev, ...updates } : null);
        }
      }
      addToast("Impostazioni salvate");
    } catch (_) {
      addToast("Impossibile salvare le modifiche", 'error');
    }
  };

  const handleDelete = async (id: number) => {
    try {
      if (activeSound?.id === id) stopPlayback();
      await db.sounds.delete(id);
      if (settingsSound?.id === id) setSettingsSound(null);
      addToast("Suono eliminato con successo");
    } catch (e) {
      console.error('Failed to delete sound:', e);
      addToast("Impossibile eliminare il suono", 'error');
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 flex flex-col font-sans">
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 sm:px-6 py-4 flex flex-col sm:flex-row gap-4 justify-between items-center shadow-md">
        <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
          <span className="text-red-500 text-3xl leading-none">●</span> Soundboard
        </h1>
        <div className="w-full sm:w-auto flex-1 max-w-md">
          <InputSearchbar value={search} onChange={setSearch} />
        </div>
        <Button variant="primary" onClick={() => setIsUploadOpen(true)} className="w-full sm:w-auto whitespace-nowrap shrink-0">
          <Plus size={18} className="mr-2" /> Aggiungi
        </Button>
      </header>

      <main className="flex-1 p-4 sm:p-6 pb-28 overflow-y-auto">
        {sounds === undefined ? (
          <div className="text-center text-slate-500 mt-20">Caricamento suoni in corso...</div>
        ) : filteredSounds.length === 0 ? (
          <div className="text-center text-slate-500 mt-20">
            <p className="text-xl mb-4">Nessun suono trovato.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-6 max-w-7xl mx-auto">
            {filteredSounds.map(sound => (
              <SoundItem
                key={sound.id}
                sound={sound}
                isActive={activeSound?.id === sound.id}
                isPlaying={isPlaying}
                onTogglePlay={togglePlay}
                onDelete={handleDelete}
                onOpenSettings={setSettingsSound}
              />
            ))}
          </div>
        )}
      </main>

      {activeSound && (
        <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 p-3 sm:p-4 flex items-center justify-between z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.5)] animate-[slideIn_0.2s_ease-out]">
          <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0 pr-2">
            <div className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700">
              <span className="text-xl sm:text-2xl">🎵</span>
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-white font-bold truncate text-sm sm:text-base">{activeSound.name}</p>
              <p className="text-slate-400 text-xs truncate">Riproduzione in corso</p>
            </div>
          </div>

          <div className="flex items-center shrink-0">
            <button
              onClick={() => togglePlay(activeSound)}
              className="bg-white text-black rounded-full p-3 sm:p-4 hover:scale-105 transition-transform"
            >
              {isPlaying ? <Pause size={20} className="fill-black" /> : <Play size={20} className="fill-black ml-0.5" />}
            </button>
          </div>
        </div>
      )}

      <MenuUpload isOpen={isUploadOpen} onClose={() => setIsUploadOpen(false)} onUpload={handleUpload} />
      <MenuForm isOpen={!!settingsSound} onClose={() => setSettingsSound(null)} sound={settingsSound} onSave={handleUpdate} />
      <Toaster toasts={toasts} removeToast={(id) => setToasts((p) => p.filter((t) => t.id !== id))} />
    </div>
  );
};