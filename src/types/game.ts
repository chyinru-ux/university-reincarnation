export type GameStatus = "not_started" | "in_progress" | "graduated";

export type CharacterStats = {
  academic: number;
  social: number;
  relationship: number;
  experience: number;
  wealth: number;
  stress: number;
};

export type GameSession = {
  id: string;
  rankPercentile: number;
  selectedInterests: string[];
  currentYear: 1 | 2 | 3 | 4;
  currentSemester: 1 | 2;
  status: GameStatus;
  stats: CharacterStats;
};
