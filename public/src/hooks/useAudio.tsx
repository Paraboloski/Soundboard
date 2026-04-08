import { useState, useRef } from 'react';
import { type SoundRecord } from '../data/db';

export function useAudio() {
  const [activeSound, setActiveSound] = useState<SoundRecord | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const togglePlay = (sound: SoundRecord) => {
    if (activeSound?.id === sound.id) {
      if (isPlaying) {
        audioRef.current?.pause();
      } else {
        audioRef.current?.play().catch(console.error);
      }
      return;
    }

    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const url = URL.createObjectURL(sound.file);
    objectUrlRef.current = url;
    const audio = new Audio(url);
    audio.volume = sound.volume;
    audio.loop = sound.loop;
    
    audio.onended = () => setIsPlaying(false);
    audio.onpause = () => setIsPlaying(false);
    audio.onplay = () => setIsPlaying(true);

    audioRef.current = audio;
    setActiveSound(sound);
    audio.play().catch(console.error);
  };

  const updateActiveSoundSettings = (volume: number, loop: boolean) => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.loop = loop;
    }
    if (activeSound) {
      setActiveSound({ ...activeSound, volume, loop });
    }
  };

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setActiveSound(null);
  };

  return { activeSound, setActiveSound, isPlaying, togglePlay, updateActiveSoundSettings, stopPlayback };
}