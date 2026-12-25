type Corner = 'top-left' | 'bottom-left' | 'bottom-right' | 'top-right';

export const ENABLE_CHEATS = false;

const sequence: Corner[] = [
  'top-left',
  'bottom-left',
  'bottom-right',
  'top-right',
];

export class PuzzleCheatDetector {
  private tapCount = 0;

  private startedAt = 0;

  private firstTapAt = 0;

  get suppressMove(): boolean {
    return this.tapCount >= 2;
  }

  reset(): void {
    this.tapCount = 0;
    this.startedAt = 0;
    this.firstTapAt = 0;
  }

  tap(
    x: number,
    y: number,
    width: number,
    height: number,
    now: number,
  ): boolean {
    if (!ENABLE_CHEATS) {
      return false;
    }
    const corner = this.cornerAt(x, y, width, height);
    if (
      this.tapCount > 0 &&
      (now < this.startedAt ||
        now - this.startedAt > 5000 ||
        (this.tapCount % 2 === 1 && now - this.firstTapAt > 400))
    ) {
      this.reset();
    }

    if (corner !== sequence[Math.floor(this.tapCount / 2)]) {
      this.reset();
      if (corner !== 'top-left') return false;
    }

    if (this.tapCount === 0) this.startedAt = now;
    if (this.tapCount % 2 === 0) this.firstTapAt = now;
    this.tapCount++;
    if (this.tapCount === sequence.length * 2) {
      this.reset();
      return true;
    }
    return false;
  }

  private cornerAt(
    x: number,
    y: number,
    width: number,
    height: number,
  ): Corner | undefined {
    if (
      width <= 0 ||
      height <= 0 ||
      x < 0 ||
      y < 0 ||
      x > width ||
      y > height
    ) {
      return undefined;
    }
    const left = x <= width * 0.2;
    const right = x >= width * 0.8;
    const top = y <= height * 0.2;
    const bottom = y >= height * 0.8;
    if (left && top) return 'top-left';
    if (left && bottom) return 'bottom-left';
    if (right && bottom) return 'bottom-right';
    if (right && top) return 'top-right';
    return undefined;
  }
}
