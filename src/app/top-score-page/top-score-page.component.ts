import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Injector,
  OnInit,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Translation } from '@taon-dev/i18n/src';
import { Taon } from 'taon/src';

import { AppService } from '../../lib/app.service';
import { GameResultApiService } from '../../lib/game-result/game-result.api.service';
import { LeaderboardEntry } from '../../lib/game-result/game-result.models';
import {
  formatDuration,
  isPuzzleSize,
  puzzleSizes,
} from '../play-page/puzzles-puppies/puzzle-game';

import { GameStatsTableComponent } from './game-stats-table/game-stats-table.component';

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

type ScoreTab = 'global' | 'device';
type LeaderboardState = {
  entries: LeaderboardEntry[];
  loading: boolean;
  error: boolean;
};

@Component({
  selector: 'app-top-score-page',
  templateUrl: './top-score-page.component.html',
  styleUrls: ['./top-score-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    GameStatsTableComponent,
    MatButtonModule,
    MatFormFieldModule,
    MatSelectModule,
    MatTableModule,
    MatTabsModule,
    RouterModule,
  ],
  providers: [GameResultApiService],
})
export class TopScorePageComponent implements OnInit {
  t = t.for(this);

  readonly appService = inject(AppService);

  private readonly injector = inject(Injector);

  private readonly destroyRef = inject(DestroyRef);

  private readonly route = inject(ActivatedRoute);

  private readonly router = inject(Router);

  readonly sizes = puzzleSizes;

  readonly columns = ['rank', 'player', 'time', 'moves'];

  readonly size = signal(5);

  readonly tab = signal<ScoreTab | null>(null);

  private readonly leaderboards = signal<Record<number, LeaderboardState>>({});

  readonly leaderboard = computed(() => this.leaderboards()[this.size()]);

  readonly formatDuration = formatDuration;

  constructor() {
    effect(() => {
      const context = this.appService.context();
      if (!this.tab() && context) {
        this.navigate(context.user ? 'global' : 'device', this.size(), true);
      }
    });
  }

  ngOnInit(): void {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const requestedSize = Number(params.get('size'));
        const size = isPuzzleSize(requestedSize) ? requestedSize : 5;
        const requestedTab = params.get('tab');
        const tab =
          requestedTab === 'global' || requestedTab === 'device'
            ? requestedTab
            : null;
        this.size.set(size);
        this.tab.set(tab);
        if (tab && params.get('size') !== String(size)) {
          this.navigate(tab, size, true);
        }
        if (tab === 'global') {
          this.load(size);
        }
      });
  }

  selectSize(size: number): void {
    if (this.tab()) {
      this.navigate(this.tab()!, size);
    } else {
      void this.router.navigate([], {
        relativeTo: this.route,
        queryParams: { size },
        queryParamsHandling: 'merge',
      });
    }
  }

  private navigate(tab: ScoreTab, size: number, replaceUrl = false): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab, size },
      queryParamsHandling: 'merge',
      replaceUrl,
    });
  }

  load(size: number, retry = false): void {
    if (!retry && this.leaderboards()[size]) return;
    this.leaderboards.update(states => ({
      ...states,
      [size]: { entries: [], loading: true, error: false },
    }));
    this.injector
      .get(GameResultApiService)
      .leaderboard(size)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: entries => {
          this.leaderboards.update(states => ({
            ...states,
            [size]: { entries, loading: false, error: false },
          }));
        },
        error: error => {
          console.error('Unable to load puzzle leaderboard', error);
          this.leaderboards.update(states => ({
            ...states,
            [size]: { entries: [], loading: false, error: true },
          }));
        },
      });
  }
}
