import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { AppService } from '../../../lib/app.service'; // @browser
import { GameResultApiService } from '../../../lib/game-result/game-result.api.service'; // @browser
import { GameResultSubmission } from '../../../lib/game-result/game-result.models';

import { moveTile, solvedPuzzle } from './puzzle-game';
import { PuzzlesPuppiesComponent } from './puzzles-puppies.component'; // @browser

describe('PuzzlesPuppiesComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PuzzlesPuppiesComponent],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(PuzzlesPuppiesComponent);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have translation initialized', () => {
    const fixture = TestBed.createComponent(PuzzlesPuppiesComponent);

    expect(fixture.componentInstance.t).toBeDefined();
  });

  it('renders the selected square puzzle with one empty space', () => {
    const fixture = TestBed.createComponent(PuzzlesPuppiesComponent);
    fixture.componentInstance.pictureUrls = ['/src/assets/images/puppy1.png'];
    fixture.componentInstance.size = 6;
    fixture.detectChanges();
    fixture.componentInstance.start();
    fixture.detectChanges();
    const board = fixture.nativeElement.querySelector('.board') as HTMLElement;
    expect(board.querySelectorAll('.tile').length).toBe(35);
    const bounds = board.getBoundingClientRect();
    expect(bounds.width).toBeCloseTo(bounds.height, 0);
    expect(bounds.width).toBeLessThanOrEqual(1000);
    fixture.destroy();
  });

  it('starts on the first valid move and stops on completion', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    const getItem = vi
      .spyOn(Storage.prototype, 'getItem')
      .mockReturnValue(null);
    const setItem = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {});
    const fixture = TestBed.createComponent(PuzzlesPuppiesComponent);
    const component = fixture.componentInstance;
    component.activePicture = '/src/assets/images/puppy1.png';
    const once = moveTile(solvedPuzzle(5), 5, 23)!;
    component.tiles.set(moveTile(once, 5, 18)!);

    component.move(1);
    vi.advanceTimersByTime(2000);
    expect(component.elapsed()).toBe(0);
    component.move(19);
    vi.advanceTimersByTime(1200);
    component.move(24);
    expect(component.completed()).toBe(true);
    expect(component.elapsed()).toBe(1200);
    expect(component.moves()).toBe(2);
    expect(setItem).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(2000);
    expect(component.elapsed()).toBe(1200);
    component.move(24);
    expect(setItem).toHaveBeenCalledTimes(1);

    fixture.destroy();
    getItem.mockRestore();
    setItem.mockRestore();
    vi.useRealTimers();
  });

  it('applies repeated mouse and touch cheat penalties through the normal result flow', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
    const getItem = vi
      .spyOn(Storage.prototype, 'getItem')
      .mockReturnValue(null);
    const setItem = vi
      .spyOn(Storage.prototype, 'setItem')
      .mockImplementation(() => {});
    const submit = vi.fn((result: GameResultSubmission) => of(result));
    TestBed.overrideProvider(AppService, {
      useValue: { context: () => ({ user: { id: 1 } }) },
    });
    TestBed.overrideComponent(PuzzlesPuppiesComponent, {
      set: {
        providers: [{ provide: GameResultApiService, useValue: { submit } }],
      },
    });
    const fixture = TestBed.createComponent(PuzzlesPuppiesComponent);
    const component = fixture.componentInstance;
    component.pictureUrls = ['/src/assets/images/puppy1.png'];
    fixture.detectChanges();
    component.start();
    component.tiles.set(moveTile(solvedPuzzle(5), 5, 23)!);
    component.move(19);
    component.tiles.set(moveTile(solvedPuzzle(5), 5, 23)!);
    fixture.detectChanges();
    vi.advanceTimersByTime(300);

    const board = fixture.nativeElement.querySelector('.board') as HTMLElement;
    const bounds = board.getBoundingClientRect();
    const tapCorner = (x: number, y: number, touch: boolean): void => {
      const index = Math.floor(y * 5) * 5 + Math.floor(x * 5);
      const tile = component.tiles()[index];
      const target = tile
        ? board.querySelectorAll<HTMLButtonElement>('.tile')[tile - 1]
        : board.querySelector<HTMLElement>('.empty-tile')!;
      const options = {
        bubbles: true,
        detail: touch ? 0 : 1,
        clientX: bounds.left + bounds.width * x,
        clientY: bounds.top + bounds.height * y,
      };
      target.dispatchEvent(
        touch
          ? new PointerEvent('click', { ...options, pointerType: 'touch' })
          : new MouseEvent('click', options),
      );
      fixture.detectChanges();
      vi.advanceTimersByTime(50);
    };
    const performSequence = (touch: boolean): void => {
      for (const [x, y] of [
        [0.05, 0.05],
        [0.05, 0.95],
        [0.95, 0.95],
        [0.95, 0.05],
      ]) {
        tapCorner(x, y, touch);
        tapCorner(x, y, touch);
      }
    };

    performSequence(false);
    expect(component.completed()).toBe(false);
    expect(component.moves()).toBe(101);
    expect(component.elapsed()).toBe(600650);
    expect(component.tiles()).toEqual(moveTile(solvedPuzzle(5), 5, 23));
    performSequence(true);
    expect(component.completed()).toBe(false);
    expect(component.moves()).toBe(201);
    expect(component.elapsed()).toBe(1201050);

    tapCorner(0.95, 0.95, false);
    expect(component.completed()).toBe(true);
    expect(component.moves()).toBe(202);
    expect(component.elapsed()).toBe(1201100);
    expect(setItem).toHaveBeenCalledTimes(1);
    expect(submit).toHaveBeenCalledTimes(1);
    expect(submit.mock.calls[0][0]).toMatchObject({
      durationMs: 1201100,
      movesCount: 202,
    });
    component.restart();
    expect(component.elapsed()).toBe(0);
    expect(component.moves()).toBe(0);
    fixture.destroy();
    getItem.mockRestore();
    setItem.mockRestore();
    vi.useRealTimers();
  });

  it.each([5, 6, 7, 8, 9, 10])(
    'leaves a solvable one-move board at size %i',
    size => {
      const now = vi.spyOn(Date, 'now').mockReturnValue(1000);
      const getItem = vi
        .spyOn(Storage.prototype, 'getItem')
        .mockReturnValue(null);
      const setItem = vi
        .spyOn(Storage.prototype, 'setItem')
        .mockImplementation(() => {});
      const fixture = TestBed.createComponent(PuzzlesPuppiesComponent);
      const component = fixture.componentInstance;
      component.pictureUrls = ['/src/assets/images/puppy1.png'];
      component.size = size;
      fixture.detectChanges();
      component.start();
      fixture.detectChanges();
      const board = fixture.nativeElement.querySelector(
        '.board',
      ) as HTMLElement;
      const bounds = board.getBoundingClientRect();
      for (const [x, y] of [
        [0.05, 0.05],
        [0.05, 0.95],
        [0.95, 0.95],
        [0.95, 0.05],
      ]) {
        for (let count = 0; count < 2; count++) {
          board.dispatchEvent(
            new MouseEvent('click', {
              bubbles: true,
              detail: 1,
              clientX: bounds.left + bounds.width * x,
              clientY: bounds.top + bounds.height * y,
            }),
          );
        }
      }
      expect(component.tiles()).toEqual(
        moveTile(solvedPuzzle(size), size, size * size - 2),
      );
      expect(moveTile(component.tiles(), size, size * size - 1)).toEqual(
        solvedPuzzle(size),
      );
      expect(component.elapsed()).toBe(600000);
      expect(component.moves()).toBe(100);
      component.move(size * size - 1);
      expect(component.completed()).toBe(true);
      expect(component.elapsed()).toBe(600000);
      expect(component.moves()).toBe(101);
      expect(setItem).toHaveBeenCalledTimes(1);
      fixture.destroy();
      now.mockRestore();
      getItem.mockRestore();
      setItem.mockRestore();
    },
  );
});
