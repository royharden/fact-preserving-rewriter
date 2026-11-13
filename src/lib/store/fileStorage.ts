// File-backed StorageLike for the Offline Demo store. Each call reads and writes the
// same JSON object so a later process can reopen the run. The browser keeps using
// window.localStorage; this module is the Node durable backend.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { createLocalStore, type LocalStoreOptions, type StorageLike } from './localStore.ts';
import type { Store } from './types.ts';

export function fileStorage(path: string): StorageLike {
  const load = (): Record<string, string> => {
    let raw: string;
    try {
      raw = readFileSync(path, 'utf8');
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return {};
      throw error;
    }
    if (raw.trim() === '') return {};
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      throw new Error(`local store: corrupted record file ${path}`);
    }
    if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error(`local store: corrupted record file ${path}`);
    }
    const data: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value !== 'string') throw new Error(`local store: corrupted record file ${path}`);
      data[key] = value;
    }
    return data;
  };

  const save = (data: Record<string, string>): void => {
    mkdirSync(dirname(path), { recursive: true });
    const temporary = `${path}.${process.pid}.tmp`;
    writeFileSync(temporary, JSON.stringify(data), 'utf8');
    renameSync(temporary, path);
  };

  return {
    getItem(key: string): string | null {
      const data = load();
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem(key: string, value: string): void {
      const data = load();
      data[key] = String(value);
      save(data);
    },
    removeItem(key: string): void {
      const data = load();
      delete data[key];
      save(data);
    },
  };
}

/** Open the shipped local store on a durable file. A new call reloads that file. */
export function openFileLocalStore(path: string, opts: LocalStoreOptions = {}): Store {
  return createLocalStore(fileStorage(path), opts);
}
