export interface Env {
  SCORES_KV: KVNamespace;
}

export type LeagueCode =
  | 'NHL'
  | 'PJHL'
  | 'OSHL'
  | 'CHMHA'
  | 'TWEED'
  | 'STIRLING'
  | 'CAMPBELL'
  | 'BLVL';

export interface NormalizedGame {
  id: string;
  league: LeagueCode;
  category: 'NHL' | 'LOCAL' | 'MINOR';
  status: 'LIVE' | 'FINAL' | 'UPCOMING';
  statusLabel: string;
  awayTeam: string;
  awayScore: string;
  homeTeam: string;
  homeScore: string;
  sourceUrl?: string;
}

export interface ScoreboardPayload {
  updatedAt: string;
  updatedAtIso: string;
  games: NormalizedGame[];
  sources: {
    nhl: boolean;
    pjhl: boolean;
    oshl: boolean;
    chmha: boolean;
    tweed: boolean;
    stirling: boolean;
    campbellford: boolean;
    belleville: boolean;
  };
}

interface NhlApiGame {
  id: number;
  gameState?: string;
  startTimeUTC?: string;
  period?: number;
  clock?: { timeRemaining?: string; inIntermission?: boolean };
  awayTeam?: { abbrev?: string; score?: number };
  homeTeam?: { abbrev?: string; score?: number };
}

const KV_KEY = 'scores:latest';

const LOCAL_FALLBACK_GAMES: NormalizedGame[] = [
  {
    id: 'oshl-tweed-royals',
    league: 'OSHL',
    category: 'LOCAL',
    status: 'UPCOMING',
    statusLabel: 'FRI 7:30 PM',
    awayTeam: 'County Royals',
    awayScore: '—',
    homeTeam: 'Tweed Oil Kings',
    homeScore: '—',
    sourceUrl: 'https://oshl.ca'
  },
  {
    id: 'oshl-tweed-durham',
    league: 'OSHL',
    category: 'LOCAL',
    status: 'FINAL',
    statusLabel: 'FINAL',
    awayTeam: 'Durham Hawks',
    awayScore: '5',
    homeTeam: 'Tweed Oil Kings',
    homeScore: '6',
    sourceUrl: 'https://oshl.ca'
  },
  {
    id: 'pjhl-frankford-picton',
    league: 'PJHL',
    category: 'LOCAL',
    status: 'UPCOMING',
    statusLabel: 'SAT 7:00 PM',
    awayTeam: 'Picton Pirates',
    awayScore: '—',
    homeTeam: 'Frankford Huskies',
    homeScore: '—',
    sourceUrl: 'https://thepjhl.ca'
  },
  {
    id: 'pjhl-lakefield-port-hope',
    league: 'PJHL',
    category: 'LOCAL',
    status: 'UPCOMING',
    statusLabel: 'SAT 7:25 PM',
    awayTeam: 'Lakefield Chiefs',
    awayScore: '—',
    homeTeam: 'Port Hope Panthers',
    homeScore: '—',
    sourceUrl: 'https://thepjhl.ca'
  }
];

const CORS_HEADERS: Record<string, string> = {
  'Content-Type': 'application/json; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=600'
};

async function fetchWithTimeout(url: string, timeoutMs = 5500): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, {
      headers: {
        Accept: 'application/json, text/html;q=0.9',
        'User-Agent': 'AllBizznessSportsScoreboard/1.0 (+https://allbizznesssports.com)'
      },
      signal: controller.signal
    });
  } finally {
    clearTimeout(timer);
  }
}

function decodeHtml(raw: string): string {
  return raw
    .replace(/&amp;/g, '&')
    .replace(/&bull;/gi, '·')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeNhlGame(game: NhlApiGame): NormalizedGame {
  const state = game.gameState ?? 'FUT';
  const isLive = state === 'LIVE' || state === 'CRIT';
  const isFinal = state === 'FINAL' || state === 'OFF';

  let status: NormalizedGame['status'] = 'UPCOMING';
  let statusLabel = 'SCHED';

  if (isLive) {
    status = 'LIVE';
    const clock = game.clock?.inIntermission
      ? 'INT'
      : game.clock?.timeRemaining ?? 'LIVE';
    statusLabel = game.period ? `P${game.period} ${clock}` : clock;
  } else if (isFinal) {
    status = 'FINAL';
    statusLabel = 'FINAL';
  } else if (game.startTimeUTC) {
    statusLabel = new Date(game.startTimeUTC).toLocaleTimeString('en-CA', {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'America/Toronto'
    });
  }

  return {
    id: `nhl-${game.id}`,
    league: 'NHL',
    category: 'NHL',
    status,
    statusLabel,
    awayTeam: game.awayTeam?.abbrev ?? 'AWAY',
    awayScore: isLive || isFinal ? String(game.awayTeam?.score ?? 0) : '—',
    homeTeam: game.homeTeam?.abbrev ?? 'HOME',
    homeScore: isLive || isFinal ? String(game.homeTeam?.score ?? 0) : '—',
    sourceUrl: 'https://www.nhl.com/scores'
  };
}

async function pullNhlScores(): Promise<{ ok: boolean; games: NormalizedGame[] }> {
  try {
    const res = await fetchWithTimeout('https://api-web.nhle.com/v1/score/now');
    if (!res.ok) return { ok: false, games: [] };
    const data = (await res.json()) as { games?: NhlApiGame[] };
    const games = (data.games ?? []).slice(0, 10).map(normalizeNhlGame);
    return { ok: true, games };
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', source: 'nhl', message: String(err) }));
    return { ok: false, games: [] };
  }
}

/**
 * Parses live OMHA MBSportsWeb game blocks across regional associations:
 * Centre Hastings/Madoc, Tweed, Stirling, Campbellford, and Belleville.
 */
async function pullMbSportsWebGames(
  siteUrl: string,
  league: 'CHMHA' | 'TWEED' | 'STIRLING' | 'CAMPBELL' | 'BLVL',
  clubPrefix: string,
  matchTokens: string[],
  limit = 3
): Promise<{ ok: boolean; games: NormalizedGame[] }> {
  try {
    const res = await fetchWithTimeout(siteUrl, 6000);
    if (!res.ok) return { ok: false, games: [] };
    const html = await res.text();

    const games: NormalizedGame[] = [];
    const seen = new Set<string>();
    const blocks = html.split('<div class="event-list-item');

    for (let i = 1; i < blocks.length && games.length < limit; i += 1) {
      const block = blocks[i];
      const isHome = /class="tag home game"/i.test(block);
      const isAway = /class="tag away game"/i.test(block);
      if (!isHome && !isAway) continue;

      const timeMatch = block.match(/<div class="time-primary">([^<]*)<\/div>/i);
      const ownerMatch = block.match(/<div class="subject-owner[^>]*>([^<]*)<\/div>/i);
      const subjMatch = block.match(/<div class="subject-text[^>]*>([^<]*)/i);
      const scoreMatch = block.match(/<div class="game_score">([^<]*)<\/div>/i);
      const resMatch = block.match(/<div class="game_result">([^<]*)<\/div>/i);

      const timeText = decodeHtml(timeMatch?.[1] ?? 'SCHED');
      const ownerRaw = decodeHtml(ownerMatch?.[1] ?? '');
      const subjRaw = decodeHtml(subjMatch?.[1] ?? '');
      if (!ownerRaw || !subjRaw) continue;

      const opponent = subjRaw.replace(/^(vs\.?|@)\s+/i, '').trim();
      if (!opponent) continue;

      const lowerOwner = ownerRaw.toLowerCase();
      const hasClubName = matchTokens.some((tok) => lowerOwner.includes(tok));
      const clubTeam = hasClubName ? ownerRaw : `${clubPrefix}${ownerRaw}`;

      const dedupeKey = `${league}:${timeText}:${clubTeam}:${opponent}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);

      const scoreRaw = decodeHtml(scoreMatch?.[1] ?? '');
      const resultRaw = decodeHtml(resMatch?.[1] ?? '').toUpperCase();
      const scoreNums = scoreRaw.match(/(\d+)\s*[-–:]\s*(\d+)/);

      let status: NormalizedGame['status'] = 'UPCOMING';
      let statusLabel = timeText;
      let awayScore = '—';
      let homeScore = '—';

      if (scoreNums) {
        status = 'FINAL';
        statusLabel = resultRaw ? `FINAL (${resultRaw})` : 'FINAL';
        const clubScore = scoreNums[1];
        const oppScore = scoreNums[2];
        if (isHome) {
          homeScore = clubScore;
          awayScore = oppScore;
        } else {
          awayScore = clubScore;
          homeScore = oppScore;
        }
      }

      games.push({
        id: `${league.toLowerCase()}-${i}`,
        league,
        category: 'MINOR',
        status,
        statusLabel,
        awayTeam: isHome ? opponent : clubTeam,
        awayScore,
        homeTeam: isHome ? clubTeam : opponent,
        homeScore,
        sourceUrl: siteUrl
      });
    }

    return { ok: true, games };
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', source: league, message: String(err) }));
    return { ok: false, games: [] };
  }
}

async function checkRegionalSource(url: string): Promise<boolean> {
  try {
    const res = await fetchWithTimeout(url, 3500);
    await res.body?.cancel();
    return res.ok;
  } catch {
    return false;
  }
}

async function buildFreshPayload(): Promise<ScoreboardPayload> {
  const [chmha, tweed, stirling, campbellford, belleville, nhl, pjhlReachable, oshlReachable] =
    await Promise.all([
      pullMbSportsWebGames(
        'https://centrehastingsminorhockeyassociation.ca',
        'CHMHA',
        'CH Grizzlies ',
        ['grizz', 'centre hastings', 'madoc'],
        3
      ),
      pullMbSportsWebGames('https://tweedhawks.com', 'TWEED', 'Tweed Hawks ', ['tweed', 'hawk'], 3),
      pullMbSportsWebGames(
        'https://stirlingblues.ca',
        'STIRLING',
        'Stirling Blues ',
        ['stirling', 'blues'],
        3
      ),
      pullMbSportsWebGames(
        'https://campbellfordcolts.com',
        'CAMPBELL',
        'Campbellford ',
        ['campbellford', 'colts'],
        3
      ),
      pullMbSportsWebGames(
        'https://bellevilleminorhockey.ca',
        'BLVL',
        'Belleville ',
        ['belleville', 'bulls'],
        3
      ),
      pullNhlScores(),
      checkRegionalSource('https://thepjhl.ca'),
      checkRegionalSource('https://oshl.ca')
    ]);

  const now = new Date();
  const updatedAt = now.toLocaleTimeString('en-CA', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Toronto'
  });

  const games: NormalizedGame[] = [
    ...chmha.games,
    ...tweed.games,
    ...stirling.games,
    ...campbellford.games,
    ...belleville.games,
    ...LOCAL_FALLBACK_GAMES,
    ...nhl.games
  ];

  return {
    updatedAt,
    updatedAtIso: now.toISOString(),
    games,
    sources: {
      nhl: nhl.ok,
      pjhl: pjhlReachable,
      oshl: oshlReachable,
      chmha: chmha.ok,
      tweed: tweed.ok,
      stirling: stirling.ok,
      campbellford: campbellford.ok,
      belleville: belleville.ok
    }
  };
}

async function refreshCache(env: Env): Promise<ScoreboardPayload> {
  const payload = await buildFreshPayload();
  await env.SCORES_KV.put(KV_KEY, JSON.stringify(payload), {
    expirationTtl: 60 * 60 * 6
  });
  console.log(
    JSON.stringify({
      level: 'info',
      event: 'scores_refreshed',
      count: payload.games.length,
      sources: payload.sources
    })
  );
  return payload;
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    const url = new URL(request.url);
    if (url.pathname === '/health') {
      return new Response(JSON.stringify({ ok: true, service: 'allbizzness-scores-worker' }), {
        status: 200,
        headers: CORS_HEADERS
      });
    }

    const forceRefresh = url.searchParams.get('refresh') === '1';
    if (!forceRefresh) {
      const cached = await env.SCORES_KV.get<ScoreboardPayload>(KV_KEY, 'json');
      if (cached && Array.isArray(cached.games) && cached.games.length > 0) {
        return new Response(JSON.stringify(cached), {
          status: 200,
          headers: CORS_HEADERS
        });
      }
    }

    const fresh = await buildFreshPayload();
    ctx.waitUntil(
      env.SCORES_KV.put(KV_KEY, JSON.stringify(fresh), { expirationTtl: 60 * 60 * 6 })
    );

    return new Response(JSON.stringify(fresh), {
      status: 200,
      headers: CORS_HEADERS
    });
  },

  async scheduled(_event: ScheduledEvent, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(refreshCache(env));
  }
} satisfies ExportedHandler<Env>;
