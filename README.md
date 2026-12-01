# Sincerely Not Sorry: A Housecat's One-Line Apology

Entry for the make.fun bounty
`u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a`.

## What it is

A tiny deterministic program. It writes one single sentence to
`/output/entry.txt`: the apology a housecat gives after knocking a full cup
of coffee onto a keyboard — with no genuine regret anywhere in it. The spill
was, obviously, the sunbeam's fault. Or the coffee's. Certainly not the cat's.

## How to run

Requires Node 22.18 or later (the grader runs Node 22.23.4).

```sh
node main.ts
```

This creates `/output` if needed and writes the entry line to
`/output/entry.txt`. No network, no randomness, no clocks — the same bytes
every run.

## Files

- `main.ts` — the entrypoint; holds the line and writes it out.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the claim wallet for this entry.
