import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { TaonBaseAngularService } from 'taon/src';

import { GameResultController } from './game-result.controller';
import {
  GameResultRecord,
  GameResultSubmission,
  LeaderboardEntry,
} from './game-result.models';

@Injectable()
export class GameResultApiService extends TaonBaseAngularService {
  private readonly controller = this.inject(GameResultController);

  submit(result: GameResultSubmission): Observable<GameResultRecord> {
    return this.controller.submit(result).request!().observable.pipe(
      map(response => response.body.json),
    );
  }

  personalRecords(): Observable<GameResultRecord[]> {
    return this.controller.personalRecords().request!().observable.pipe(
      map(response => response.body.json),
    );
  }

  leaderboard(size: number): Observable<LeaderboardEntry[]> {
    return this.controller.leaderboard(size).request!().observable.pipe(
      map(response => response.body.json),
    );
  }
}
