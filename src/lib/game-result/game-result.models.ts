export namespace GameResultModels {
  export enum GameResultState {
    Active = 'active',
    Inactive = 'inactive',
  }
}

export type GameResultSubmission = {
  gameId: string;
  puzzleSize: number;
  pictureId: string;
  durationMs: number;
  movesCount: number;
};

export type GameResultRecord = GameResultSubmission & {
  createdAt: string;
};

export type LeaderboardEntry = {
  displayName: string;
  durationMs: number;
  movesCount: number;
};
