# Ember Doppio Poster

[![make.fun](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/pranatakripto95/ember-doppio-poster/rank.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/pranatakripto95/ember-doppio-poster/reward.svg)](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An original poster for [Doppio](https://heydoppio.com/?ref=makefun), the AI note taker for meetings in 60+ languages — entered in the [make.fun bounty](https://make.fun/competitions/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401).

![Ember Doppio Poster](poster.png)

The hook: a meeting that switches languages mid-sentence. Aisha speaks Bangla, Ravi answers in English, and Doppio transcribes both live — no bot joins, audio is never stored. The poster shows the official Doppio logo unaltered (dark-background variant, as the brief requires) and only the facts from the brief: 60+ languages, summary + action items right after the meeting, free 2 hours a month with no card.

## The post

Posted on X from [@reflyan95](https://x.com/reflyan95) with the poster attached and the sponsor's caption plus our make.fun play code. The post's address lives in [`POST.json`](POST.json) — places go by its likes, reposts and quotes.

## How the entry works

`main.ts` (Node 22, standard library only) copies `POST.json` from the repository root to `/output/POST.json`, where the gate reads it. That is all the program has to do — the house reads the post itself through FxTwitter.

Run it locally the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/POST.json` is then byte for byte this directory's `POST.json`.

## Files

- `poster.svg` — the poster source (SVG, Outfit 700, official Doppio logo)
- `poster.png` — the rendered poster (1600×900), attached to the X post
- `POST.json` — the X post's address
- `main.ts` — the entry program

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.
