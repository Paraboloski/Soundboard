import Dexie, { type EntityTable } from 'dexie';

export interface SoundRecord {
  id?: number;
  name: string;
  file: Blob;
  volume: number;
  loop: boolean;
  createdAt: number;
}

export class SoundDB extends Dexie {
  sounds!: EntityTable<SoundRecord, 'id'>;

  constructor() {
    super('DB');
    this.version(1).stores({
      sounds: '++id, &name, createdAt'
    });
  }
}

export const db = new SoundDB();