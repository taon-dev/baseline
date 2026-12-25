import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { Translation } from '@taon-dev/i18n/src';
import { Taon } from 'taon/src';

import { AppService } from '../../../lib/app.service';
import { GameResultApiService } from '../../../lib/game-result/game-result.api.service';

import { PuzzleCheatDetector } from './puzzle-cheat';
import {
  formatDuration,
  isPuzzleSize,
  isSolved,
  moveTile,
  puzzleSizes,
  shufflePuzzle,
  solvedPuzzle,
} from './puzzle-game';
import { readRecords, saveRecord } from './puzzle-records';

const t = Translation.for(Taon.__FILE_RELATIVE_PATH, Taon.LANG_IMPORT_MAP);

@Component({
  selector: 'puzzles-puppies',
  templateUrl: './puzzles-puppies.component.html',
  styleUrls: ['./puzzles-puppies.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButtonModule],
  providers: [GameResultApiService],
})
export class PuzzlesPuppiesComponent implements OnInit, OnDestroy {
  t = t.for(this);

  private readonly appService = inject(AppService);

  private readonly injector = inject(Injector);

  private readonly destroyRef = inject(DestroyRef);

  @Input() pictureUrls: string[] = [];

  @Input() size = 5;

  readonly sizes = puzzleSizes;

  readonly tiles = signal<number[]>([]);

  readonly elapsed = signal(0);

  readonly moves = signal(0);

  readonly completed = signal(false);

  readonly showCompletion = signal(false);

  readonly storageError = signal(false);

  readonly submissionError = signal(false);

  readonly isPersonalBest = signal(false);

  readonly availableBoardHeight = signal('calc(100dvh - 250px)');

  selectedPicture = '';

  selectedSize = 5;

  activePicture = '';

  activeSize = 5;

  private initialTiles: number[] = [];

  private startedAt: number | undefined;

  private timePenaltyMs = 0;

  private readonly cheatDetector = new PuzzleCheatDetector();

  private timer: ReturnType<typeof setInterval> | undefined;

  private boardObserver?: ResizeObserver;

  private boardElement?: HTMLElement;

  private resizeHandler = (): void => this.measureBoard();

  readonly Math = Math;

  @ViewChild('board')
  set board(ref: ElementRef<HTMLElement> | undefined) {
    this.boardObserver?.disconnect();
    this.boardElement = ref?.nativeElement;
    if (!this.boardElement) return;
    if (typeof ResizeObserver !== 'undefined') {
      this.boardObserver = new ResizeObserver(this.resizeHandler);
      this.boardObserver.observe(this.boardElement.parentElement!);
      const controls = this.boardElement
        .closest('.game')
        ?.querySelector('.controls');
      if (controls) this.boardObserver.observe(controls);
    }
    window.addEventListener('resize', this.resizeHandler);
    window.visualViewport?.addEventListener('resize', this.resizeHandler);
    requestAnimationFrame(this.resizeHandler);
  }

  ngOnInit(): void {
    this.selectedSize = isPuzzleSize(this.size) ? this.size : 5;
    this.selectedPicture = this.pictureUrls[0] || '';
    this.start();
  }

  start(): void {
    if (!this.selectedPicture || !isPuzzleSize(this.selectedSize)) {
      return;
    }
    this.activePicture = this.selectedPicture;
    this.activeSize = this.selectedSize;
    this.initialTiles = shufflePuzzle(this.activeSize);
    this.restart();
  }

  restart(): void {
    if (!this.initialTiles.length) {
      return;
    }
    this.stopTimer();
    this.startedAt = undefined;
    this.timePenaltyMs = 0;
    this.cheatDetector.reset();
    this.elapsed.set(0);
    this.moves.set(0);
    this.completed.set(false);
    this.showCompletion.set(false);
    this.isPersonalBest.set(false);
    this.storageError.set(false);
    this.submissionError.set(false);
    this.tiles.set([...this.initialTiles]);
  }

  onBoardClick(event: MouseEvent): void {
    this.detectCheat(event);
  }

  onTileClick(tile: number, event: MouseEvent): void {
    event.stopPropagation();
    if (this.detectCheat(event) || this.cheatDetector.suppressMove) return;
    this.move(tile);
  }

  private detectCheat(event: MouseEvent): boolean {
    const touchClick =
      typeof PointerEvent !== 'undefined' &&
      event instanceof PointerEvent &&
      event.pointerType === 'touch';
    if (
      this.completed() ||
      !this.boardElement ||
      (event.detail === 0 && !touchClick)
    ) {
      this.cheatDetector.reset();
      return false;
    }
    const bounds = this.boardElement.getBoundingClientRect();
    if (
      !this.cheatDetector.tap(
        event.clientX - bounds.left,
        event.clientY - bounds.top,
        bounds.width,
        bounds.height,
        Date.now(),
      )
    ) {
      return false;
    }

    const tiles = solvedPuzzle(this.activeSize);
    this.tiles.set(moveTile(tiles, this.activeSize, tiles.length - 2)!);
    this.timePenaltyMs += 600000;
    this.updateElapsed();
    this.moves.update(value => value + 100);
    return true;
  }

  move(tile: number): void {
    if (this.completed()) {
      return;
    }
    const next = moveTile(
      this.tiles(),
      this.activeSize,
      this.tiles().indexOf(tile),
    );
    if (!next) {
      return;
    }
    if (this.startedAt === undefined) {
      this.startedAt = Date.now();
      this.timer = setInterval(() => this.updateElapsed(), 200);
    }
    this.moves.update(value => value + 1);
    this.tiles.set(next);
    if (isSolved(next)) {
      this.updateElapsed();
      this.stopTimer();
      this.completed.set(true);
      this.recordResult();
      this.showCompletion.set(true);
    }
  }

  position(tile: number): number {
    return this.tiles().indexOf(tile);
  }

  get visibleTiles(): number[] {
    return Array.from(
      { length: this.activeSize * this.activeSize - 1 },
      (_, index) => index + 1,
    );
  }

  formatDuration = formatDuration;

  ngOnDestroy(): void {
    this.stopTimer();
    this.boardObserver?.disconnect();
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.resizeHandler);
      window.visualViewport?.removeEventListener('resize', this.resizeHandler);
    }
  }

  private measureBoard(): void {
    if (!this.boardElement) return;
    const viewport = window.visualViewport;
    const height = viewport?.height ?? window.innerHeight;
    const top =
      this.boardElement.getBoundingClientRect().top -
      (viewport?.offsetTop ?? 0);
    const safeBottom =
      parseFloat(
        getComputedStyle(this.boardElement).getPropertyValue('--safe-bottom'),
      ) || 0;
    this.availableBoardHeight.set(
      `${Math.max(0, height - top - safeBottom - 16)}px`,
    );
  }

  private updateElapsed(): void {
    this.elapsed.set(
      (this.startedAt === undefined ? 0 : Date.now() - this.startedAt) +
        this.timePenaltyMs,
    );
  }

  private stopTimer(): void {
    if (this.timer !== undefined) {
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }

  private recordResult(): void {
    let gameId: string;
    try {
      gameId =
        globalThis.crypto?.randomUUID?.() ??
        'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, character => {
          const value = Math.floor(Math.random() * 16);
          return (character === 'x' ? value : (value & 3) | 8).toString(16);
        });
    } catch (error) {
      console.error('Unable to create puzzle result identifier', error);
      this.storageError.set(true);
      return;
    }
    const result = {
      gameId,
      puzzleSize: this.activeSize,
      pictureId: this.activePicture,
      durationMs: this.elapsed(),
      movesCount: this.moves(),
      createdAt: new Date().toISOString(),
    };
    try {
      const previous = readRecords(localStorage).filter(
        record => record.puzzleSize === this.activeSize,
      );
      this.isPersonalBest.set(
        !previous.length ||
          previous.every(
            record =>
              this.elapsed() < record.durationMs ||
              (this.elapsed() === record.durationMs &&
                this.moves() < record.movesCount),
          ),
      );
      saveRecord(localStorage, result);
    } catch (error) {
      console.error('Unable to save puzzle result', error);
      this.storageError.set(true);
    }
    if (this.appService.context()?.user) {
      this.injector
        .get(GameResultApiService)
        .submit(result)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          error: error => {
            console.error('Unable to submit puzzle result', error);
            this.submissionError.set(true);
          },
        });
    }
  }
}
