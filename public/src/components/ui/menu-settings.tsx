import { Button } from '../common/button';
import { Overlay } from '../common/overlay';
import { type SoundRecord } from '../../data/db';
import React, { useState } from 'react';
import { InputFillmeter } from './input-fillmeter';
import { Editable } from '../common/editable';

interface MenuFormProps {
  sound: SoundRecord | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: number, updates: Partial<SoundRecord>) => void;
}

interface MenuFormContentProps {
  sound: SoundRecord;
  isOpen: boolean;
  onClose: () => void;
  onSave: (id: number, updates: Partial<SoundRecord>) => void;
}

const MenuFormContent: React.FC<MenuFormContentProps> = ({ sound, isOpen, onClose, onSave }) => {
  const [name, setName] = useState(sound.name);
  const [volume, setVolume] = useState(sound.volume);
  const [loop, setLoop] = useState(sound.loop);

  const handleSave = () => {
    onSave(sound.id!, { name, volume, loop });
    onClose();
  };

  return (
    <Overlay isOpen={isOpen} onClose={onClose} title="Sound Settings">
      <div className="space-y-6">

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Nome</label>
          <Editable
            value={name}
            onSave={(newName) => setName(newName)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-2">Volume</label>
          <InputFillmeter value={volume} onChange={setVolume} />
        </div>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={loop}
            onChange={(e) => setLoop(e.target.checked)}
            className="w-5 h-5 rounded border-slate-600 bg-slate-700 text-blue-500 focus:ring-blue-500"
          />
          <span className="text-slate-200 font-medium">Loop Playback</span>
        </label>

        <div className="flex justify-end gap-3 mt-6">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave}>Save</Button>
        </div>
      </div>
    </Overlay>
  );
};

export const MenuForm: React.FC<MenuFormProps> = ({ sound, isOpen, onClose, onSave }) => {
  if (!sound) return null;

  return <MenuFormContent key={sound.id ?? sound.name} sound={sound} isOpen={isOpen} onClose={onClose} onSave={onSave} />;
};
