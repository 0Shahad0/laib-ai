export type InterestId = "general" | "puzzles" | "sports" | "saudi" | "fun" | "mixed";
export type AgeGroup = "kids" | "teens" | "adults" | "all";
export type Difficulty = "easy" | "medium" | "hard";
export type DurationMinutes = 5 | 10 | 15 | 20;

export interface TeamConfig {
  id: string;
  name: string;
  members: number;
  /** Index into the team palette (0..5) — decides color and icon. */
  paletteIndex: number;
}

export interface GroupConfig {
  groupName: string;
  teams: TeamConfig[];
}

export interface CompetitionPreferences {
  interests: InterestId[];
  ageGroup: AgeGroup;
  difficulty: Difficulty;
  durationMinutes: DurationMinutes;
}

interface ChallengeBase {
  id: string;
  interest: InterestId;
  difficulty: Difficulty;
  ages: AgeGroup[];
  prompt: string;
  /** Shown only after the challenge is solved or locked. */
  explanation: string;
}

export interface MultipleChoiceChallenge extends ChallengeBase {
  kind: "multiple-choice";
  options: string[];
  correctIndex: number;
}

export interface PatternChallenge extends ChallengeBase {
  kind: "pattern";
  sequence: string[];
  options: string[];
  correctIndex: number;
}

export interface RiddleChallenge extends ChallengeBase {
  kind: "riddle";
  hint?: string;
  /** Accepted answers, compared after Arabic normalisation. */
  acceptedAnswers: string[];
}

export interface OrderingChallenge extends ChallengeBase {
  kind: "ordering";
  /** Items in the CORRECT order. The UI shuffles them for display. */
  correctOrder: string[];
}

export interface TrueFalseChallenge extends ChallengeBase {
  kind: "true-false";
  statement: string;
  answer: boolean;
}

export interface HostJudgedChallenge extends ChallengeBase {
  kind: "host-judged";
  instructions: string;
}

export type Challenge =
  | MultipleChoiceChallenge
  | PatternChallenge
  | RiddleChallenge
  | OrderingChallenge
  | TrueFalseChallenge
  | HostJudgedChallenge;

export type ChallengeAnswer =
  | { kind: "option"; index: number }
  | { kind: "text"; value: string }
  | { kind: "order"; items: string[] }
  | { kind: "boolean"; value: boolean }
  | { kind: "host"; accepted: boolean };

export interface GeneratedCompetition {
  challenges: Challenge[];
  secondsPerChallenge: number;
}
