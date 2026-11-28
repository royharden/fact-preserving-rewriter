# Continue bolt-fact-preserving-rewriter

Canonical policy: SoftwareFactory skill at `C:\Users\Roy Harden\OneDrive\PJ-OD\skills\skills-bts\software-factory\SKILL.md`. Installed release **SoftwareFactory 0.1.1**. Live service `http://127.0.0.1:24308`, authority epoch 3. This run is Dirty Mode OFF. Visual review is delegated.

Logical project `bolt-fact-preserving-rewriter`, portfolio `bolt-new`.

| Role | Actor | Session |
|---|---|---|
| Builder DL | `sfconv-0227-dl-bolt-fact-preserving-rewriter` | `2eb45e6b-27e4-4b42-b7a6-e208e71d81bc` |
| Reviewer RV | `sfconv-0227-rv-bolt-fact-preserving-rewriter` | `8fe5f653-0c6a-4011-9783-344398b3e4ee` |
| Integrator | `sfconv-0227-int-bolt-fact-preserving-rewriter` | `8c2d3a18-2f75-4a57-a310-d1c606ac2d13` |

This session's AgentNamer callsign is `0972_Grok_Grok47_SFCONV_DL_SFCONV-DL08`. Registry id `0244` was already `0244_Codex_gpt-61-sol_D58`, so this seat did not reuse it. The launcher label `0244_Grok_Grok47_SFCONV_DL_SFCONV-DL08` remains the seat label in the launch log.

## Layout

- Coordination root (this workspace's outer shell, plans, STATUS, exports policy): `C:\Users\Roy Harden\OneDrive\PJ-OD\Bolt.New\fact-preserving-rewriter`. Not a git repository.
- Product source: this inner repository. Binding checkout `fact-preserving-rewriter` stays on `repo-s/preserve-construction` at `98743067f4333224a2bdb345e670b59ca5c5ce07` unless a later explicit fast-forward. Do not reset it.
- Current product line: worktree `C:\Worktrees\Bolt.New\fact-preserving-rewriter\gdl07-activation-001`, branch `gdl07/activation-001`. Prior accepted candidate `2507e875d46282dc523d8fe8a4ec991b3680dbe4` remains in history.
- Chat exports: coordination-root block destination `C:\Users\Roy Harden\OneDrive\PJ-OD\Bolt.New\.chatexports`. Do not write transcripts into this inner repository. Do not add a SoftwareFactory export copy; this binding does not require one.

## Commands

From the worktree, with its existing `node_modules`:

```text
npm test
npx tsx scripts/durable-local-journey.ts <store.json>
npx tsx scripts/durable-local-journey.ts <store.json>
```

The second command reopens the same file and prints the same `runId` and `outputText`. The in-repo proof is `tests/lib/store/durableFile.test.ts` (`openFileLocalStore` plus `runOnStore`). Browser UI still uses `window.localStorage` through `createLocalStore`.

Factory reads use the builder credential file named in the pair binding. Do not print the token. Authority epoch 3, builder grant epoch 1 at registration.

## Logical slots

S0–S5 are on-demand profiles with separate writable data. This conversion does not start six stacks and does not bind a host port.

| Slot | Profile | Writable data | Listen |
|---|---|---|---|
| S0 | Offline demo file store | one JSON file passed to `durable-local-journey.ts` | none |
| S1 | Vitest | temp directory per test | none |
| S2 | Vite dev | browser `localStorage` origin for that port | claim with agent-ports before bind |
| S3 | Vite preview of `npm run build` | separate origin storage | claim before bind |
| S4 | Future local Supabase | not instantiated | held |
| S5 | Spare diagnostic | empty until claimed | claim before bind |

Keep at least 2 GiB free. Do not take another owner's port, container, or worktree.

## Recovery limits

- Recoverable points: primary `98743067f4333224a2bdb345e670b59ca5c5ce07`; accepted activation `c9d40c80009933ef2925df952e6a271a68693260`; accepted phase B `2507e875d46282dc523d8fe8a4ec991b3680dbe4`; this conversion commit on `gdl07/activation-001`.
- No history rewrite, no push, no remote.
- Creating a file-store backup is not restore proof. This journey proves one reopen of that file, not production recovery.
- Paid provider, live Supabase, Deno deploy, and held-out eval stay out. Nineteen npm audit findings and the ESLint 9.12.0 deprecation warning remain from phase B.
- Service acceptance is only a live `current=true` readback. A local note is not acceptance.

## Remaining obligations

Independent RV PASS on this candidate, then INT integrate/accept and input-bound adoption `current=true`. After that, the outer `HANDOFF.md` names the accepted scope.
