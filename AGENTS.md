# AGENTS.md — All Bizzness Sports (allbizznesssports.com)

## Project Overview
- **Brand:** All Bizzness Sports (`allbizznesssports.com`)
- **Hosts:** Yog & Tony "The Bone" ("Live from the studio in the holler")
- **Coverage:** Tweed, Hastings, Quinte, Frankford, Trenton, Lakefield, and Centre Hastings (EOSHL/OSHL, PJHL, OMHA) alongside NHL & MLB.
- **Studio / Developer:** Davidson Digital Design (`davidsondigitaldesign.com`)

## Architecture & Tech Stack
- **Frontend:** Astro (SSR mode) + Tailwind CSS deployed on **Cloudflare Pages**.
- **Scoreboard API:** Standalone **Cloudflare Worker** (`workers/scores/`) with **Cloudflare KV** caching and a 15-minute Cron trigger (`*/15 * * * *`) pulling live/scheduled scores from NHL (`api-web.nhle.com/v1/score/now`), PJHL (`thepjhl.ca`), and OSHL/EOSHL (`oshl.ca` / `eoshl.com`).
- **Media & Content:** Real YouTube `youtube-nocookie.com` 16:9 theater embeds (`@AllBizznessSports`) and a date-based broadcast archive (do NOT invent fake episode numbers or simulated audio players).

## Visual Design System (Concept 5 — Pro Sports Network)
- **Aesthetic:** Dark glassmorphism broadcast streaming hub (`#090B10` deep obsidian base, `#111622` elevated slate panels, `#1A2234` borders).
- **Color Palette (Red-on-Red Broadcast):**
  - Primary Accent: Broadcast Crimson `#E11D48`
  - Secondary Accent: Ruby / Scarlet Red `#FF4D6D` (no orange, amber, or gold accents)
  - Optional Theme Switcher: Support CSS custom properties (`--accent-primary`, `--accent-secondary`, `--bg-base`) defaulting to Broadcast Crimson & Ruby Red.
- **Typography:** `Barlow Condensed` (700/800 uppercase athletic headers), `Plus Jakarta Sans` (body), and `JetBrains Mono` (scoreboard numerals, timestamps, and live badges).

## Guardrails & Content Rules
1. **No Placeholder Media or Fake Numbers:** Never add fake episode numbers (e.g., "Episode 42"), fake audio players, waveform animations, or fake click counters. Index episodes strictly by broadcast date (`YYYY-MM-DD`).
2. **Real YouTube Embeds:** Use `https://www.youtube-nocookie.com/embed/<VIDEO_ID>` with a responsive 16:9 container and one-click episode switching into the main theater.
3. **Graceful Scoreboard Fallback:** If the Worker KV cache has no live games on an off-day, display the most recent final scores and upcoming scheduled matchups cleanly without layout shift.
4. **Sponsor & Credit Links:** Include *Friends of the Show* directory and footer attribution to `https://davidsondigitaldesign.com`.
