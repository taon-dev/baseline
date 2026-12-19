import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { Translation } from '@taon-dev/i18n/src';
import { Taon } from 'taon/src';

import { AppService } from '../../lib/app.service';
import { GameResultApiService } from '../../lib/game-result/game-result.api.service';
import { LeaderboardEntry } from '../../lib/game-result/game-result.models';
import {
  formatDuration,
  puzzleSizes,
} from '../play-page/puzzles-puppies/puzzle-game';

import { GameStatsTableComponent } from './game-stats-table/game-stats-table.component';

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

@Component({
  selector: 'app-top-score-page',
  templateUrl: './top-score-page.component.html',
  styleUrls: ['./top-score-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    GameStatsTableComponent,
    MatFormFieldModule,
    MatSelectModule,
    MatTableModule,
  ],
  providers: [GameResultApiService],
})
export class TopScorePageComponent implements OnInit {
  t = t.for(this);

  readonly appService = inject(AppService);

  private readonly injector = inject(Injector);

  private readonly destroyRef = inject(DestroyRef);

  readonly sizes = puzzleSizes;

  readonly columns = ['rank', 'player', 'time', 'moves'];

  readonly entries = signal<LeaderboardEntry[]>([]);

  readonly loading = signal(false);

  readonly error = signal(false);

  readonly formatDuration = formatDuration;

  private requestNumber = 0;

  size = 5;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const request = ++this.requestNumber;
    this.loading.set(true);
    this.error.set(false);
    this.injector
      .get(GameResultApiService)
      .leaderboard(this.size)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: entries => {
          if (request !== this.requestNumber) return;
          this.entries.set(entries);
          this.loading.set(false);
        },
        error: error => {
          if (request !== this.requestNumber) return;
          console.error('Unable to load puzzle leaderboard', error);
          this.error.set(true);
          this.loading.set(false);
        },
      });
  }
}
