import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { INCIDENT_NOTE_03, TERSE_ENGINEER } from '../../../src/lib/demo/demoData.ts';
import { demoDeps, demoRunSpec, runOnStore } from '../../../src/lib/demo/runLocal.ts';
import { openFileLocalStore } from '../../../src/lib/store/fileStorage.ts';

describe('durable file reopen', () => {
  it('writes an offline demo run and reads the same identity after a new store open', async () => {
    const dir = mkdtempSync(join(tmpdir(), 'fpr-durable-'));
    const path = join(dir, 'store.json');
    try {
      const writer = openFileLocalStore(path);
      const written = await runOnStore(writer, demoRunSpec(INCIDENT_NOTE_03.id, TERSE_ENGINEER.id), demoDeps());
      expect(written.run.id).not.toBe('');
      expect(written.run.sourceText).toBe(INCIDENT_NOTE_03.text);
      expect(written.attempts.length).toBeGreaterThan(0);

      const reader = openFileLocalStore(path);
      const loaded = await reader.loadRun(written.run.id);
      expect(loaded).toEqual(written);
      const listed = await reader.listRuns();
      expect(listed[0]?.id).toBe(written.run.id);
      expect(listed[0]?.sourceHash).toBe(written.run.sourceHash);
      expect(listed[0]?.sourceText).toBe(written.run.sourceText);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
