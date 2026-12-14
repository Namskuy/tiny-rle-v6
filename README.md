# Tiny RLE: Shortest Node 22 Run-Length Encoder Wins — v6

[![Make.fun](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![Rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Namskuy/tiny-rle-v6/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![Reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/Namskuy/tiny-rle-v6/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

Bismillah. Tier-check v6 entry for the Make.fun bounty above (Code,
program/v1, free, pot $2 top 10, deadline 06:00 WIB 16 Dec 2026).
Bounty: https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e

`main.ts` (Node 22) reads the single input file from `$MAKEFUN_INPUT_DIR`
(fallback `/input`), run-length encodes its T lines of capital letters
(`AAABBC` → `3A2B1C`), and writes the answer to `$MAKEFUN_OUTPUT_DIR`
(fallback `/output`) as `<id>.out`.

Score is the server's compressed-size model, not raw bytes. v6 weighs
**316.315 vs v5's 321.322** under that exact model (full-text ISC license
the primer knows, split/slice/join core in primer idioms). Kit examples
3/3 byte-exact twice; differential suite 84/84 vs an independent
reference.
