# Fact-preserving rewriter phase B handoff

Logical project `bolt-fact-preserving-rewriter`. This inner repository is the product source. The private wrapper is `C:\Users\Roy Harden\OneDrive\PJ-OD\Bolt.New\fact-preserving-rewriter`. Chat exports belong there, not in this repository.

Service work `fact-rewriter-phase-b-001` depends on accepted activation `fact-rewriter-activation-001` at `c9d40c80009933ef2925df952e6a271a68693260`. That acceptance is the local activation slice only. Builder `paired-grok-20261106-gdl48-07`. Reviewer `paired-grok-20261106-grv08-07`. Integrator acceptance of this phase B commit is separate.

The carried behavior check is `npm test`. The parent commit already sets Vitest `testTimeout` to 30000 so the parity and corpus tests can finish on a loaded host. Nineteen npm audit findings and the ESLint 9.12.0 deprecation warning remain. This commit does not change dependencies or product behavior.

Not in this slice: push, eval, held-out, live or paid model calls, Deno deploy, Supabase, browser gold, a dev server, and `bolt-changelog-upgrade-advisor`. No hook is installed in this public tree. Exact-session autosave is the `AGENTS.md` boot policy, with `--format both` and the wrapper destination above.

## 2026-11-12 conversion journey

Dirty Mode is OFF for this run. Historical construction records that left Dirty Mode active stay historical.

`openFileLocalStore` persists the shipped Offline Demo run in a JSON file. `npm test` includes `tests/lib/store/durableFile.test.ts`. `npx tsx scripts/durable-local-journey.ts <store.json>` writes once and reloads the same run id on a later process. Continue from `START.md`.

