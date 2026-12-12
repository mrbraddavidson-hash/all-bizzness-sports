# ANTIGRAVITY_SPEC.md — All Bizzness Sports (Concept 5 — Pro Sports Network)

## 1. Visual & Brand Direction
- **Identity:** All Bizzness Sports — *"Local talk. Big games."* / *"If you don't play a sport, be one."*
- **Theme Tokens (Red-on-Red Broadcast):**
  - `--bg-base`: `#090B10` (Deep Obsidian)
  - `--bg-surface`: `#111622` (Elevated Slate)
  - `--border-subtle`: `#1A2234`
  - `--accent-primary`: `#E11D48` (Broadcast Crimson)
  - `--accent-secondary`: `#FF4D6D` (Ruby / Scarlet Red)
  - Strictly zero orange, amber, or gold accents.
- **Typography:**
  - Display / Headers: `Barlow Condensed` (700/800, uppercase)
  - Body / Editorial: `Plus Jakarta Sans`
  - Scoreboard / Timestamps / Badges: `JetBrains Mono`

## 2. Core Functional Sections
1. **Sticky Glass Navbar (`Navbar.astro`):** Custom SVG All Bizzness shield crest, section anchors, live-from-the-holler badge, and theme switcher (`Broadcast Crimson` default, `Arena Obsidian`, `Holler Crimson`).
2. **Live Scoreboard Ticker (`ScoreboardTicker.astro`):** Accessible `ALL / LOCAL / NHL` filter tabs consuming `workers/scores/` (or SSR `/api/scores` fallback), displaying live, final, and upcoming games cleanly with zero layout shift.
3. **Hero Broadcast Theater (`HeroTheater.astro`):** Responsive 16:9 `youtube-nocookie.com` theater with a fast click-to-play facade (`fetchpriority="high"` on the hero poster) and live metadata panel (broadcast date `YYYY-MM-DD`, runtime, guest, summary, YouTube & Spotify links).
4. **Date-Based Broadcast Archive (`EpisodeArchive.astro`):** All 18 real YouTube broadcasts indexed strictly by `YYYY-MM-DD` (no invented episode numbers). Clicking any card loads that broadcast directly into `HeroTheater.astro` and scrolls smoothly to the player.
5. **Signature Show Segments (`ShowSegments.astro`):**
   - *Grind My Gears* (real takes from broadcasts: Morgan Rielly, William Nylander 5v5, Don Cherry Order of Canada, hockey streaming subscription costs)
   - *Willie Wong Quote Cabinet* (Brian "Willie Wong" Williamson on tradition, Mattie throwback, Doug "Slaughter" Knowles firewood classic)
   - *Dad Joke Desk* (rated 9/10 "Broom, broom!", 9/10 ghost-hunter classic, 7/10 Def Leppard)
6. **Hosts & Friends of the Show (`HostsAndSponsors.astro`):**
   - Yog & Tony "The Bone" with real studio cutout portraits (`<picture>` AVIF/WebP)
   - Commercial Sponsors: Davidson Digital Design, Culligan Water, AA Design, Mr. Gutter (Cole Trudeau)
   - Local Community & Teams Directory filterable by area (`Tweed`, `Hastings`, `Quinte`, `Frankford`, `Trenton`, `Centre Hastings`)
7. **Footer (`Footer.astro`):** Official socials (`@AllBizznessSports` YouTube, Spotify, Instagram, Facebook) and Davidson Digital Design (`https://davidsondigitaldesign.com`) credit.

## 3. Scoreboard Worker (`workers/scores/`)
- Runs on a 15-minute cron trigger (`*/15 * * * *`) storing normalized JSON in `SCORES_KV`.
- Pulls NHL (`api-web.nhle.com/v1/score/now`), PJHL (`thepjhl.ca`), and OSHL/EOSHL (`oshl.ca` / `eoshl.com`) with resilient fallback to recent finals & scheduled matchups.
