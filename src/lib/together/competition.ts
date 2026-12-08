import type { Challenge, TeamConfig } from "./types";

/** Points a team earns for a correct answer. Team points never touch the LA'IB rewards balance. */
export const POINTS_PER_CORRECT = 10;

export type ChallengeStatus = "open" | "solved" | "expired" | "exhausted";

export interface ChallengeProgress {
  status: ChallengeStatus;
  /** Teams that already tried this challenge (right or wrong). */
  attemptedTeamIds: string[];
  solvedByTeamId: string | null;
}

export interface TeamStats {
  score: number;
  correct: number;
  attempts: number;
}

export interface CompetitionSession {
  teams: TeamConfig[];
  challenges: Challenge[];
  currentIndex: number;
  progress: ChallengeProgress[];
  stats: Record<string, TeamStats>;
}

export function createSession(teams: TeamConfig[], challenges: Challenge[]): CompetitionSession {
  return {
    teams,
    challenges,
    currentIndex: 0,
    progress: challenges.map(() => ({ status: "open", attemptedTeamIds: [], solvedByTeamId: null })),
    stats: Object.fromEntries(teams.map((t) => [t.id, { score: 0, correct: 0, attempts: 0 }])),
  };
}

export function canTeamAttempt(session: CompetitionSession, teamId: string): boolean {
  const p = session.progress[session.currentIndex];
  if (!p || p.status !== "open") return false;
  if (!session.stats[teamId]) return false;
  return !p.attemptedTeamIds.includes(teamId);
}

/**
 * Records one team's attempt on the current challenge.
 * Correct: +10 once, challenge solved. Wrong: team is locked out of this challenge;
 * when every team has failed, the challenge is exhausted (no points).
 * Attempts on a closed challenge, or a repeat attempt by the same team, are ignored.
 */
export function recordAttempt(
  session: CompetitionSession,
  teamId: string,
  correct: boolean,
): CompetitionSession {
  if (!canTeamAttempt(session, teamId)) return session;
  const idx = session.currentIndex;
  const prev = session.progress[idx]!;
  const attemptedTeamIds = [...prev.attemptedTeamIds, teamId];
  const allTried = session.teams.every((t) => attemptedTeamIds.includes(t.id));

  const nextProgress: ChallengeProgress = correct
    ? { status: "solved", attemptedTeamIds, solvedByTeamId: teamId }
    : { status: allTried ? "exhausted" : "open", attemptedTeamIds, solvedByTeamId: null };

  const prevStats = session.stats[teamId]!;
  const nextStats: TeamStats = {
    score: prevStats.score + (correct ? POINTS_PER_CORRECT : 0),
    correct: prevStats.correct + (correct ? 1 : 0),
    attempts: prevStats.attempts + 1,
  };

  return {
    ...session,
    progress: session.progress.map((p, i) => (i === idx ? nextProgress : p)),
    stats: { ...session.stats, [teamId]: nextStats },
  };
}

/** Timer ran out: lock the open challenge with no points. */
export function expireCurrent(session: CompetitionSession): CompetitionSession {
  const idx = session.currentIndex;
  const p = session.progress[idx];
  if (!p || p.status !== "open") return session;
  return {
    ...session,
    progress: session.progress.map((item, i) => (i === idx ? { ...item, status: "expired" } : item)),
  };
}

export function isCurrentClosed(session: CompetitionSession): boolean {
  const p = session.progress[session.currentIndex];
  return Boolean(p && p.status !== "open");
}

export function isLastChallenge(session: CompetitionSession): boolean {
  return session.currentIndex >= session.challenges.length - 1;
}

/** Moves on only once the current challenge is closed. */
export function goToNext(session: CompetitionSession): CompetitionSession {
  if (!isCurrentClosed(session) || isLastChallenge(session)) return session;
  return { ...session, currentIndex: session.currentIndex + 1 };
}

export interface RankedTeam {
  team: TeamConfig;
  stats: TeamStats;
  /** Competition rank: tied teams share a rank (1, 1, 3 …). */
  rank: number;
}

export function rankTeams(session: Pick<CompetitionSession, "teams" | "stats">): RankedTeam[] {
  const sorted = session.teams
    .map((team) => ({ team, stats: session.stats[team.id] ?? { score: 0, correct: 0, attempts: 0 } }))
    .sort((a, b) => b.stats.score - a.stats.score);
  let lastScore: number | null = null;
  let lastRank = 0;
  return sorted.map((entry, i) => {
    const rank = entry.stats.score === lastScore ? lastRank : i + 1;
    lastScore = entry.stats.score;
    lastRank = rank;
    return { ...entry, rank };
  });
}

/** Teams sharing first place. Empty when nobody scored, so no false winner is declared. */
export function getWinners(session: Pick<CompetitionSession, "teams" | "stats">): RankedTeam[] {
  const ranked = rankTeams(session);
  if (!ranked.length || ranked[0]!.stats.score === 0) return [];
  return ranked.filter((r) => r.rank === 1);
}

/** Teams currently in the lead (for live highlighting). Empty while all scores are zero. */
export function getLeaderIds(session: Pick<CompetitionSession, "teams" | "stats">): string[] {
  return getWinners(session).map((r) => r.team.id);
}

export function challengeCountForDuration(minutes: number): number {
  if (minutes <= 5) return 5;
  if (minutes <= 10) return 8;
  if (minutes <= 15) return 10;
  return 12;
}
