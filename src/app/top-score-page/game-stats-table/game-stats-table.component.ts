import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Input,
  Injector,
  OnChanges,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { Translation } from '@taon-dev/i18n/src';
import { Taon } from 'taon/src';

import { GameResultApiService } from '../../../lib/game-result/game-result.api.service';
import {
  formatDuration,
  puzzleSizes,
} from '../../play-page/puzzles-puppies/puzzle-game';
import {
  compareRecords,
  PuzzleRecord,
  readRecords,
} from '../../play-page/puzzles-puppies/puzzle-records';

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

@Component({
  selector: 'game-stats-table',
  templateUrl: './game-stats-table.component.html',
  styleUrls: ['./game-stats-table.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, MatButtonModule, MatTableModule],
  providers: [GameResultApiService],
})
export class GameStatsTableComponent implements OnInit, OnChanges {
  t = t.for(this);

  @Input() isLoggedIn = false;

  @Input() size?: number;

  @Input() showControls = true;

  private readonly injector = inject(Injector);

  private readonly destroyRef = inject(DestroyRef);

  readonly sizes = puzzleSizes;

  readonly columns = ['rank', 'time', 'moves', 'date'];

  readonly localRecords = signal<PuzzleRecord[]>([]);

  readonly serverRecords = signal<PuzzleRecord[]>([]);

  readonly showServer = signal(false);

  readonly loading = signal(false);

  readonly error = signal(false);

  readonly localError = signal(false);

  readonly formatDuration = formatDuration;

  get displayedSizes(): readonly number[] {
    return this.size === undefined ? this.sizes : [this.size];
  }

  ngOnChanges(): void {
    if (!this.isLoggedIn) {
      this.showServer.set(false);
      this.serverRecords.set([]);
    }
  }

  ngOnInit(): void {
    try {
      this.localRecords.set(readRecords(localStorage));
    } catch (error) {
      console.error('Unable to read puzzle records', error);
      this.localError.set(true);
    }
  }

  records(size: number): PuzzleRecord[] {
    return (this.showServer() ? this.serverRecords() : this.localRecords())
      .filter(record => record.puzzleSize === size)
      .sort(compareRecords);
  }

  loadServer(): void {
    this.showServer.set(true);
    this.loading.set(true);
    this.error.set(false);
    this.injector
      .get(GameResultApiService)
      .personalRecords()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: records => {
          this.serverRecords.set(records);
          this.loading.set(false);
        },
        error: error => {
          console.error('Unable to load personal puzzle records', error);
          this.error.set(true);
          this.loading.set(false);
        },
      });
  }
}
