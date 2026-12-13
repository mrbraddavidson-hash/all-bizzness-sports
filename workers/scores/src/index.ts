export interface Env {
  SCORES_KV: KVNamespace;
}

export type LeagueCode =
  | 'NHL'
  | 'OHL'
  | 'NFL'
  | 'NBA'
  | 'MLB'
  | 'UFC'
  | 'WJC'
  | 'PJHL'
  | 'OSHL'
  | 'CHMHA'
  | 'TWEED'
  | 'STIRLING'
  | 'CAMPBELL'
  | 'BLVL';

export type CategoryCode = 'MINOR' | 'LOCAL' | 'CANADA' | 'OHL' | 'NHL' | 'NFL' | 'NBA' | 'MLB' | 'MMA';

export interface NormalizedGame {
  id: string;
  league: LeagueCode;
  category: CategoryCode;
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
    ohl: boolean;
    nfl: boolean;
    nba: boolean;
    mlb: boolean;
    mma: boolean;
    hockeyCanada: boolean;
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

interface EspnEvent {
  id?: string;
  date?: string;
  competitions?: Array<{
    competitors?: Array<{
      homeAway?: 'home' | 'away';
      score?: string;
      team?: { abbreviation?: string; shortDisplayName?: string };
    }>;
    status?: {
      type?: {
        state?: 'pre' | 'in' | 'post';
        shortDetail?: string;
        completed?: boolean;
      };
    };
  }>;
}

interface OhlScorebarGame {
  ID?: string;
  VisitorCode?: string;
  VisitorNickname?: string;
  VisitorGoals?: string;
  HomeCode?: string;
  HomeNickname?: string;
  HomeGoals?: string;
  GameStatus?: string;
  GameStatusString?: string;
  GameStatusStringLong?: string;
  ScheduledTime?: string;
  GameDateISO8601?: string;
}

const KV_KEY = 'scores:latest';

const HOCKEY_CANADA_GAMES: NormalizedGame[] = [
  {
    id: 'wjc-2027-pre-fin',
    league: 'WJC',
    category: 'CANADA',
    status: 'UPCOMING',
    statusLabel: 'DEC 18 · 9:30 PM',
    awayTeam: 'Finland U20',
    awayScore: '—',
    homeTeam: 'Canada U20',
    homeScore: '—',
    sourceUrl: 'https://www.hockeycanada.ca/en-ca/team-canada/men/junior/2026-27'
  },
  {
    id: 'wjc-2027-pre-swe1',
    league: 'WJC',
    category: 'CANADA',
    status: 'UPCOMING',
    statusLabel: 'DEC 20 · PRE-T',
    awayTeam: 'Sweden U20',
    awayScore: '—',
    homeTeam: 'Canada U20',
    homeScore: '—',
    sourceUrl: 'https://www.hockeycanada.ca/en-ca/team-canada/men/junior/2026-27'
  },
  {
    id: 'wjc-2027-pre-swe2',
    league: 'WJC',
    category: 'CANADA',
    status: 'UPCOMING',
    statusLabel: 'DEC 22 · PRE-T',
    awayTeam: 'Sweden U20',
    awayScore: '—',
    homeTeam: 'Canada U20',
    homeScore: '—',
    sourceUrl: 'https://www.hockeycanada.ca/en-ca/team-canada/men/junior/2026-27'
  },
  {
    id: 'wjc-2027-grp-sui',
    league: 'WJC',
    category: 'CANADA',
    status: 'UPCOMING',
    statusLabel: 'DEC 26 · 5:30 PM',
    awayTeam: 'Switzerland',
    awayScore: '—',
    homeTeam: 'Canada',
    homeScore: '—',
    sourceUrl: 'https://www.hockeycanada.ca/en-ca/team-canada/men/junior/2026-27'
  },
  {
    id: 'wjc-2027-grp-lat',
    league: 'WJC',
    category: 'CANADA',
    status: 'UPCOMING',
    statusLabel: 'DEC 28 · 5:30 PM',
    awayTeam: 'Latvia',
    awayScore: '—',
    homeTeam: 'Canada',
    homeScore: '—',
    sourceUrl: 'https://www.hockeycanada.ca/en-ca/team-canada/men/junior/2026-27'
  },
  {
    id: 'wjc-2027-grp-nor',
    league: 'WJC',
    category: 'CANADA',
    status: 'UPCOMING',
    statusLabel: 'DEC 29 · 5:30 PM',
    awayTeam: 'Canada',
    awayScore: '—',
    homeTeam: 'Norway',
    homeScore: '—',
    sourceUrl: 'https://www.hockeycanada.ca/en-ca/team-canada/men/junior/2026-27'
  },
  {
    id: 'wjc-2027-grp-cze',
    league: 'WJC',
    category: 'CANADA',
    status: 'UPCOMING',
    statusLabel: 'DEC 31 · 7:00 PM',
    awayTeam: 'Canada',
    awayScore: '—',
    homeTeam: 'Czechia',
    homeScore: '—',
    sourceUrl: 'https://www.hockeycanada.ca/en-ca/team-canada/men/junior/2026-27'
  }
];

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
    const games = (data.games ?? []).slice(0, 8).map(normalizeNhlGame);
    return { ok: true, games };
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', source: 'nhl', message: String(err) }));
    return { ok: false, games: [] };
  }
}

async function pullOhlScores(): Promise<{ ok: boolean; games: NormalizedGame[] }> {
  try {
    const url =
      'https://lscluster.hockeytech.com/feed/?feed=modulekit&view=scorebar&client_code=ohl&key=2976319eb44abe94&fmt=json&numberofdaysahead=2&numberofdaysback=1';
    const res = await fetchWithTimeout(url, 5500);
    if (!res.ok) return { ok: false, games: [] };
    const data = (await res.json()) as { SiteKit?: { Scorebar?: OhlScorebarGame[] } };
    const raw = data.SiteKit?.Scorebar ?? [];

    // Prioritize regional East Division teams (Kingston, Peterborough, Oshawa, Ottawa) + live games
    const priorityCodes = new Set(['KGN', 'PBO', 'OSH', 'OTT', 'BAR', 'NB']);
    const sorted = [...raw].sort((a, b) => {
      const aLive = a.GameStatus === '2' ? 2 : 0;
      const bLive = b.GameStatus === '2' ? 2 : 0;
      const aPri =
        priorityCodes.has(a.VisitorCode ?? '') || priorityCodes.has(a.HomeCode ?? '') ? 1 : 0;
      const bPri =
        priorityCodes.has(b.VisitorCode ?? '') || priorityCodes.has(b.HomeCode ?? '') ? 1 : 0;
      return bLive + bPri - (aLive + aPri);
    });

    const games: NormalizedGame[] = sorted.slice(0, 8).map((g, idx) => {
      const statusCode = g.GameStatus ?? '1';
      const isLive = statusCode === '2';
      const isFinal = statusCode === '4' || /final/i.test(g.GameStatusString ?? '');

      let status: NormalizedGame['status'] = 'UPCOMING';
      let statusLabel = decodeHtml(g.GameStatusString ?? 'SCHED');

      if (isLive) {
        status = 'LIVE';
        statusLabel = decodeHtml(g.GameStatusString || 'LIVE');
      } else if (isFinal) {
        status = 'FINAL';
        statusLabel = decodeHtml(g.GameStatusString || 'FINAL').toUpperCase();
      } else if (g.GameDateISO8601) {
        statusLabel = new Date(g.GameDateISO8601).toLocaleTimeString('en-CA', {
          hour: 'numeric',
          minute: '2-digit',
          timeZone: 'America/Toronto'
        });
      }

      return {
        id: `ohl-${g.ID ?? idx}`,
        league: 'OHL',
        category: 'OHL',
        status,
        statusLabel,
        awayTeam: g.VisitorCode ?? g.VisitorNickname ?? 'AWAY',
        awayScore: isLive || isFinal ? String(g.VisitorGoals ?? '0') : '—',
        homeTeam: g.HomeCode ?? g.HomeNickname ?? 'HOME',
        homeScore: isLive || isFinal ? String(g.HomeGoals ?? '0') : '—',
        sourceUrl: 'https://chl.ca/ohl/schedule/'
      };
    });

    return { ok: true, games };
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', source: 'ohl', message: String(err) }));
    return { ok: false, games: [] };
  }
}

async function pullEspnScores(
  sport: 'football/nfl' | 'basketball/nba' | 'baseball/mlb',
  league: 'NFL' | 'NBA' | 'MLB',
  priorityTeam: string,
  limit = 8
): Promise<{ ok: boolean; games: NormalizedGame[] }> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    let res: Response;
    try {
      res = await fetch(
        `https://site.api.espn.com/apis/site/v2/sports/${sport}/scoreboard`,
        {
          headers: { Accept: 'application/json' },
          signal: controller.signal
        }
      );
    } finally {
      clearTimeout(timer);
    }
    if (!res.ok) return { ok: false, games: [] };
    const data = (await res.json()) as { events?: EspnEvent[] };
    const events = data.events ?? [];

    const normalized: NormalizedGame[] = [];
    for (const event of events) {
      const comp = event.competitions?.[0];
      if (!comp) continue;
      const away = comp.competitors?.find((c) => c.homeAway === 'away');
      const home = comp.competitors?.find((c) => c.homeAway === 'home');
      if (!away || !home) continue;

      const state = comp.status?.type?.state ?? 'pre';
      const isLive = state === 'in';
      const isFinal = state === 'post' || Boolean(comp.status?.type?.completed);

      let status: NormalizedGame['status'] = 'UPCOMING';
      let statusLabel = comp.status?.type?.shortDetail ?? 'SCHED';

      if (isLive) {
        status = 'LIVE';
      } else if (isFinal) {
        status = 'FINAL';
        statusLabel = 'FINAL';
      } else if (event.date) {
        statusLabel = new Date(event.date).toLocaleTimeString('en-CA', {
          hour: 'numeric',
          minute: '2-digit',
          timeZone: 'America/Toronto'
        });
      }

      normalized.push({
        id: `${league.toLowerCase()}-${event.id ?? normalized.length}`,
        league,
        category: league,
        status,
        statusLabel: decodeHtml(statusLabel),
        awayTeam: away.team?.abbreviation ?? away.team?.shortDisplayName ?? 'AWAY',
        awayScore: isLive || isFinal ? String(away.score ?? '0') : '—',
        homeTeam: home.team?.abbreviation ?? home.team?.shortDisplayName ?? 'HOME',
        homeScore: isLive || isFinal ? String(home.score ?? '0') : '—',
        sourceUrl:
          league === 'NFL'
            ? 'https://www.nfl.com/scores/'
            : league === 'NBA'
              ? 'https://www.nba.com/games'
              : 'https://www.mlb.com/scores'
      });
    }

    // Prioritize Buffalo Bills (BUF) / Toronto Raptors (TOR) / Toronto Blue Jays (TOR) + live games
    normalized.sort((a, b) => {
      const aScore =
        (a.status === 'LIVE' ? 2 : 0) +
        (a.awayTeam === priorityTeam || a.homeTeam === priorityTeam ? 1 : 0);
      const bScore =
        (b.status === 'LIVE' ? 2 : 0) +
        (b.awayTeam === priorityTeam || b.homeTeam === priorityTeam ? 1 : 0);
      return bScore - aScore;
    });

    return { ok: true, games: normalized.slice(0, limit) };
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', source: league, message: String(err) }));
    return { ok: false, games: [] };
  }
}

interface EspnMmaEvent {
  id?: string;
  name?: string;
  competitions?: Array<{
    id?: string;
    date?: string;
    competitors?: Array<{
      winner?: boolean;
      athlete?: { shortName?: string; displayName?: string };
    }>;
    status?: {
      type?: {
        state?: 'pre' | 'in' | 'post';
        shortDetail?: string;
        completed?: boolean;
      };
    };
  }>;
}

async function pullMmaScores(): Promise<{ ok: boolean; games: NormalizedGame[] }> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5500);
    let res: Response;
    try {
      res = await fetch('https://site.api.espn.com/apis/site/v2/sports/mma/ufc/scoreboard', {
        headers: { Accept: 'application/json' },
        signal: controller.signal
      });
    } finally {
      clearTimeout(timer);
    }
    if (!res.ok) return { ok: false, games: [] };
    const data = (await res.json()) as { events?: EspnMmaEvent[] };
    const event = data.events?.[0];
    if (!event || !Array.isArray(event.competitions)) {
      return { ok: true, games: [] };
    }

    // Main event is last in ESPN's array; reverse so Main & Co-Main appear first
    const bouts = [...event.competitions].reverse();
    const games: NormalizedGame[] = [];

    for (const bout of bouts) {
      if (games.length >= 8) break;
      const f1 = bout.competitors?.[0];
      const f2 = bout.competitors?.[1];
      if (!f1 || !f2) continue;

      const state = bout.status?.type?.state ?? 'pre';
      const isLive = state === 'in';
      const isFinal = state === 'post' || Boolean(bout.status?.type?.completed);

      let status: NormalizedGame['status'] = 'UPCOMING';
      let statusLabel = bout.status?.type?.shortDetail ?? 'MAIN CARD';

      if (isLive) {
        status = 'LIVE';
      } else if (isFinal) {
        status = 'FINAL';
        statusLabel = 'FINAL';
      } else if (bout.date) {
        statusLabel = new Date(bout.date).toLocaleTimeString('en-CA', {
          hour: 'numeric',
          minute: '2-digit',
          timeZone: 'America/Toronto'
        });
      }

      games.push({
        id: `ufc-${bout.id ?? games.length}`,
        league: 'UFC',
        category: 'MMA',
        status,
        statusLabel: decodeHtml(statusLabel),
        awayTeam: f1.athlete?.shortName ?? f1.athlete?.displayName ?? 'Fighter 1',
        awayScore: isFinal ? (f1.winner ? 'W' : 'L') : '—',
        homeTeam: f2.athlete?.shortName ?? f2.athlete?.displayName ?? 'Fighter 2',
        homeScore: isFinal ? (f2.winner ? 'W' : 'L') : '—',
        sourceUrl: 'https://www.espn.com/mma/'
      });
    }

    return { ok: true, games };
  } catch (err) {
    console.log(JSON.stringify({ level: 'warn', source: 'mma', message: String(err) }));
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
  const [
    chmha,
    tweed,
    stirling,
    campbellford,
    belleville,
    ohl,
    nhl,
    nfl,
    nba,
    mlb,
    mma,
    pjhlReachable,
    oshlReachable
  ] = await Promise.all([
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
    pullOhlScores(),
    pullNhlScores(),
    pullEspnScores('football/nfl', 'NFL', 'BUF', 10),
    pullEspnScores('basketball/nba', 'NBA', 'TOR', 8),
    pullEspnScores('baseball/mlb', 'MLB', 'TOR', 8),
    pullMmaScores(),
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
    ...HOCKEY_CANADA_GAMES,
    ...ohl.games,
    ...nhl.games,
    ...nfl.games,
    ...nba.games,
    ...mlb.games,
    ...mma.games
  ];

  return {
    updatedAt,
    updatedAtIso: now.toISOString(),
    games,
    sources: {
      nhl: nhl.ok,
      ohl: ohl.ok,
      nfl: nfl.ok,
      nba: nba.ok,
      mlb: mlb.ok,
      mma: mma.ok,
      hockeyCanada: true,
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
