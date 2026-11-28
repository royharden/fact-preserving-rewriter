// Smallest offline journey on the shipped local store. The first process writes one
// demo run into a JSON file. A later process opens that same file and prints the
// stored run. No network and no paid model call.

import { demoDeps, demoRunSpec, runOnStore } from '../src/lib/demo/runLocal.ts';
import { INCIDENT_NOTE_03, TERSE_ENGINEER } from '../src/lib/demo/demoData.ts';
import { openFileLocalStore } from '../src/lib/store/fileStorage.ts';
import type { RunBundle } from '../src/lib/store/types.ts';

function printBundle(bundle: RunBundle): void {
  const selected = bundle.attempts.find((attempt) => attempt.id === bundle.run.selectedAttemptId) ?? null;
  console.log(`runId=${bundle.run.id}`);
  console.log(`sourceHash=${bundle.run.sourceHash ?? ''}`);
  console.log(`status=${bundle.run.status}`);
  console.log(`attemptCount=${bundle.attempts.length}`);
  console.log(`selectedAttemptId=${bundle.run.selectedAttemptId ?? ''}`);
  console.log(`verdict=${bundle.run.verdict ?? ''}`);
  console.log(`outputText=${selected?.outputText ?? ''}`);
}

const storePath = process.argv[2];
if (!storePath) {
  console.error('usage: durable-local-journey.ts <store-file>');
  process.exit(2);
}

const store = openFileLocalStore(storePath);
const existing = await store.listRuns();
if (existing.length === 0) {
  const bundle = await runOnStore(store, demoRunSpec(INCIDENT_NOTE_03.id, TERSE_ENGINEER.id), demoDeps());
  printBundle(bundle);
} else {
  const bundle = await store.loadRun(existing[0].id);
  if (!bundle) throw new Error('stored run id is missing from the file');
  printBundle(bundle);
}
