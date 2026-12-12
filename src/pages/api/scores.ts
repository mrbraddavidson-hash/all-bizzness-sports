import type { APIRoute } from 'astro';
import type { ScoreboardGame } from '../../components/ScoreboardTicker.astro';

const FALLBACK_LOCAL_GAMES: ScoreboardGame[] = [
  {
    id: 'oshl-tweed-royals',
    league: 'OSHL',
    category: 'LOCAL',
    status: 'UPCOMING',
    statusLabel: 'FRI 7:30 PM',
    awayTeam: 'County Royals',
    awayScore: '—',
    homeTeam: 'Tweed Oil Kings',
    homeScore: '—'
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
    homeScore: '6'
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
    homeScore: '—'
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
    homeScore: '—'
  }
];

interface NhlApiGame {
  id: number;
  gameState?: string;
  startTimeUTC?: string;
  period?: number;
  clock?: { timeRemaining?: string; inIntermission?: boolean };
  awayTeam?: { abbrev?: string; score?: number };
  homeTeam?: { abbrev?: string; score?: number };
}

function formatNhlGame(game: NhlApiGame): ScoreboardGame {
  const state = game.gameState ?? 'FUT';
  const isLive = state === 'LIVE' || state === 'CRIT';
  const isFinal = state === 'FINAL' || state === 'OFF';

  let status: ScoreboardGame['status'] = 'UPCOMING';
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
    const dt = new Date(game.startTimeUTC);
    statusLabel = dt.toLocaleTimeString('en-CA', {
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
    homeScore: isLive || isFinal ? String(game.homeTeam?.score ?? 0) : '—'
  };
}

export async function getScoreboardPayload(workerUrl?: string): Promise<{
  updatedAt: string;
  games: ScoreboardGame[];
  source: string;
}> {
  if (workerUrl) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(workerUrl, { signal: controller.signal });
      clearTimeout(timeout);
      if (res.ok) {
        const data = (await res.json()) as {
          updatedAt?: string;
          games?: ScoreboardGame[];
        };
        if (Array.isArray(data.games) && data.games.length > 0) {
          return {
            updatedAt: data.updatedAt ?? new Date().toLocaleTimeString('en-CA', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Toronto' }),
            games: data.games,
            source: 'worker-kv'
          };
        }
      }
    } catch {
      // Fall through cleanly to direct NHL fetch + local fallback
    }
  }

  let nhlGames: ScoreboardGame[] = [];
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3500);
    const res = await fetch('https://api-web.nhle.com/v1/score/now', {
      headers: { Accept: 'application/json' },
      signal: controller.signal
    });
    clearTimeout(timeout);
    if (res.ok) {
      const data = (await res.json()) as { games?: NhlApiGame[] };
      nhlGames = (data.games ?? []).slice(0, 8).map(formatNhlGame);
    }
  } catch {
    nhlGames = [];
  }

  const updatedAt = new Date().toLocaleTimeString('en-CA', {
    hour: 'numeric',
    minute: '2-digit',
    timeZone: 'America/Toronto'
  });

  return {
    updatedAt,
    games: [...FALLBACK_LOCAL_GAMES, ...nhlGames],
    source: nhlGames.length > 0 ? 'nhl-live+local-schedule' : 'schedule-fallback'
  };
}

export const GET: APIRoute = async () => {
  const workerUrl =
    (import.meta.env.PUBLIC_SCORES_API_URL as string | undefined) ??
    'https://allbizzness-scores-worker.mrbraddavidson.workers.dev';
  const payload = await getScoreboardPayload(workerUrl);

  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=60, s-maxage=300'
    }
  });
};
