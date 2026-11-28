# Doppio poster — make.fun entry

[![Make a Doppio poster, post it on X, win $2](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/teguharifiant/makefun-doppio-poster/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![Reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/teguharifiant/makefun-doppio-poster/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

An original poster for **Doppio**, the AI note taker for meetings, classes
and calls — 60+ languages, no bot joins, audio never kept. The poster was
drawn from scratch in this session (`poster.svg` is the vector source,
`render_poster.py` renders it deterministically to `poster.png`) and shows
the official Doppio logo exactly as supplied in the bounty brief.

## The post

The poster is posted on X from the public account @setancr with this
caption, exactly as written (own words may be added before it), plus one of
the account's make.fun play codes:

> AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio makefun-cafe-kiln-sycamore

Play code `makefun-cafe-kiln-sycamore` is code 0 of the account's 4 codes in
this bounty (any one of the four passes).

Deadline: 30 Nov 2026, 00:00 WIB (29 Nov 2026, 17:00 UTC). The post with
the most engagement (likes + reposts + quotes) wins the full $2 USDC. The
post must stay public until the results are final.

## Entry files

- `poster.png` — the poster (1024×1024), posted on X.
- `poster.svg` — the poster's vector source, with the official Doppio logo
  embedded unaltered.
- `render_poster.py` — deterministic Pillow renderer (SVG spec → PNG).
- `POST.json` — added after the post is live: `{"url": "https://x.com/setancr/status/<id>"}`.
- `main.ts` — Node 22, standard library only: copies `POST.json` and
  `poster.png` to `/output`.

## Bounty

[Make a Doppio poster, post it on X, win $2](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401) — $2, 1 place, winner take all.
