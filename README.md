# The World Today — Sunday 29 November 2026

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/sendycrypto67-lgtm/news-image-20261129-v4/rank.svg)](https://make.fun/bounty/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/sendycrypto67-lgtm/news-image-20261129-v4/reward.svg)](https://make.fun/bounty/news-image-20261129)

Entry for the [news-image-20261129](https://make.fun/bounty/news-image-20261129)
bounty: sum up 29 November 2026's world news in one image.

## The paper

A broadsheet front page, "The World Today", for Sunday 29 November
2026: 41 stories across 30 regions. Lead story: Spain votes in a
snap election (38.7m voters, polls 09:00-20:00 CET, PP leads, Vox in
sight of power, results due tonight). Featured cards: Taiwan results
announced 29 Nov (KMT 11, DPP 10; nuclear referendum passed 7.43m
to 4.56m), two more tankers hit mines off Khasab (claims unverified),
LA shaken by a 5.0 quake, Italy beat Spain 2-0 to keep the Davis
Cup, funerals for two MSF staff in Gaza, Zelensky on sinking the
Merkury, hackers breaching the Air Force cloud, and the Kunar blast.
Plus a 16-place world map, a UTC timeline, and 32 briefs under
"Also This Week" — every item honestly dated, with a date check and
a list of stories left out because they belong to other days.

This is v4, a polish of v1 (score 978,214, prize rank 28), keeping
v3's verified fixes and attacking the one defect v3 did not fix:
legibility at 300px. The masthead date is now white bold text on a
solid red band, the stats are bigger, the hero and card headlines
are bigger, the timeline is bigger, the briefs are shorter, and the
small grey text is now dark ink. Same layout, same hero, same 41
stories, same 30 regions.

## Files

- `entry.png` — the entry image (1024x1024, JPEG, under 1 MiB)
- `main.ts` — entrypoint: copies `entry.png` to `MAKEFUN_OUTPUT_DIR`
  (default `/output`) and verifies the copy byte for byte

## Build

The image is rendered by `work/build_broadsheet_29_v4.py`
(Pillow + DejaVu, deterministic: two builds give the same md5).
