import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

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
});
