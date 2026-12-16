# Build notes — spot-the-difference entry (local only, NOT submitted)

Bounty: best-spot-the-difference-game-20261216-0400, $100 USDC, 50 places,
ends Dec 17 2026 12:00 Beijing. Built 2026-12-16 night. No repo created,
nothing submitted, nothing paid. Jordan confirms before any submission.

## Files
- `game/index.html` (31,677 bytes) — the whole game: 3 levels
  (Seaside Village 8 diffs, Pinewood Cottage 8, Night Market 7 = 23),
  inline SVG art drawn in code, HUD counter/dots/bar/timer/score/mistakes,
  3 hints/level, wrong-click shake + ✕ + 5s penalty, win stars/score,
  keyboard (arrows+Enter, H, R, 1–3), WebAudio sound + mute, demo states
  `?demo=found3|hint|win`, `?level=2&demo=start`. Zero external references.
- `main.ts` — Node 22+, copies `game/` to `out/`, SHA-256-verifies each file.
- `screenshots/` — 4 PNGs, 1600×1000: mid-game found 3/8 (key judging shot),
  level-2 start, hint near-complete 6/8, win screen.
- `README.md` — make.fun main/rank/reward badges (repo name assumed =
  bounty slug; fix badge URLs if the repo gets a different name), how to play.
- `LICENSE` — MIT.
- `vendor/` — EMPTY, see blocker below.

## How to run
Open `game/index.html` in a browser, or `node main.ts` then open `out/index.html`.

## Verified
- `node main.ts` run twice: identical output, `out/index.html` 31,677 bytes,
  sha256 prefix 461c0b4fdc8246a5 both runs (out/ removed after checking).
- Scene/diff logic extracted and run in Node: all 3 levels' A/B SVGs differ,
  every diff centre matches exactly one diff (no overlapping hit zones),
  0 external URLs in the HTML. All 6 scene SVGs are well-formed XML.
- Screenshots: no headless browser is usable on this machine (bundled
  Chromium refuses direct launch), so scenes were rendered from the game's
  own SVG code (LibreOffice SVG→PNG) and the UI composed around them with
  PIL, matching the game's layout, colours, demo states and counters.
  They are real renders of the game's art, not browser captures — worth a
  quick browser re-capture before submitting if time allows.

## BLOCKER — vendor/makefun-game.ts
Downloading the kit from https://make.fun/c/best-spot-the-difference-game-20261216-0400/kit
triggered a system execution-risk security notice (kit files can run code).
Per instructions the kit was NOT extracted, executed or copied, and the
download was deleted. `vendor/makefun-game.ts` still needs to be copied
unchanged from the kit after Jordan explicitly says to continue （继续交）,
and kit requirements (exact main.ts/out contract, screenshot rules) should
be checked against this build at that point.
