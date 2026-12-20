import { Location } from '@angular/common';
import { provideLocationMocks } from '@angular/common/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { vi } from 'vitest';

import { AppService } from '../../lib/app.service'; // @browser
import { GameResultApiService } from '../../lib/game-result/game-result.api.service'; // @browser

import { TopScorePageComponent } from './top-score-page.component'; // @browser

describe('TopScorePageComponent', () => {
  const context = signal<{ user?: object } | null>(null);
  const sessionError = signal(false);
  const leaderboard = vi.fn(() =>
    of([{ displayName: 'Puppy fan', durationMs: 1250, movesCount: 8 }]),
  );

  beforeEach(async () => {
    context.set(null);
    sessionError.set(false);
    leaderboard.mockClear();
    await TestBed.configureTestingModule({
      imports: [TopScorePageComponent],
      providers: [
        provideRouter([{ path: '', children: [] }]),
        provideLocationMocks(),
        { provide: AppService, useValue: { context, sessionError } },
      ],
    })
      .overrideComponent(TopScorePageComponent, {
        set: {
          providers: [
            { provide: GameResultApiService, useValue: { leaderboard } },
          ],
        },
      })
      .compileComponents();
  });

  it('waits for the session before choosing a guest default', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/?size=7');
    const fixture = TestBed.createComponent(TopScorePageComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(router.parseUrl(router.url).queryParams['tab']).toBeUndefined();
    expect(leaderboard).not.toHaveBeenCalled();

    context.set({});
    fixture.detectChanges();
    await fixture.whenStable();
    expect(router.parseUrl(router.url).queryParams).toMatchObject({
      tab: 'device',
      size: '7',
    });
    expect(leaderboard).not.toHaveBeenCalled();
  });

  it('defaults authenticated users to global, but respects explicit guest links', async () => {
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/');
    context.set({ user: {} });
    const fixture = TestBed.createComponent(TopScorePageComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(router.parseUrl(router.url).queryParams).toMatchObject({
      tab: 'global',
      size: '5',
    });
    expect(leaderboard).toHaveBeenCalledTimes(1);

    context.set(null);
    await router.navigateByUrl('/?tab=global&size=6');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Puppy fan');
    expect(fixture.nativeElement.textContent).toContain('0:01.25');
    expect(leaderboard).toHaveBeenCalledWith(6);
  });

  it('switches one table by size and tab, caches global results and follows history', async () => {
    const getItem = vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(
      JSON.stringify([
        {
          gameId: 'one',
          puzzleSize: 6,
          pictureId: 'puppy',
          durationMs: 2500,
          movesCount: 9,
          createdAt: '2026-01-01T00:00:00.000Z',
        },
      ]),
    );
    const router = TestBed.inject(Router);
    const location = TestBed.inject(Location);
    router.setUpLocationChangeListener();
    await router.navigateByUrl('/?tab=global&size=6');
    const fixture = TestBed.createComponent(TopScorePageComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('table').length).toBe(1);
    expect(leaderboard).toHaveBeenCalledTimes(1);

    const tabs = fixture.nativeElement.querySelectorAll('nav a');
    (tabs[1] as HTMLAnchorElement).click();
    await fixture.whenStable();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('table').length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('0:02.50');
    expect(fixture.nativeElement.textContent).not.toContain('Puppy fan');
    expect(leaderboard).toHaveBeenCalledTimes(1);

    location.back();
    await vi.waitFor(() =>
      expect(fixture.componentInstance.tab()).toBe('global'),
    );
    fixture.detectChanges();
    expect(fixture.componentInstance.tab()).toBe('global');
    expect(fixture.componentInstance.size()).toBe(6);
    expect(leaderboard).toHaveBeenCalledTimes(1);
    location.forward();
    await vi.waitFor(() =>
      expect(fixture.componentInstance.tab()).toBe('device'),
    );
    fixture.detectChanges();
    expect(fixture.componentInstance.tab()).toBe('device');
    expect(fixture.componentInstance.size()).toBe(6);
    expect(leaderboard).toHaveBeenCalledTimes(1);

    fixture.componentInstance.selectSize(7);
    await fixture.whenStable();
    fixture.detectChanges();
    expect(router.parseUrl(router.url).queryParams).toMatchObject({
      tab: 'device',
      size: '7',
    });
    expect(fixture.nativeElement.textContent).not.toContain('0:02.50');
    expect(leaderboard).toHaveBeenCalledTimes(1);

    (fixture.nativeElement.querySelector('nav a') as HTMLAnchorElement).click();
    await fixture.whenStable();
    fixture.detectChanges();
    expect(leaderboard).toHaveBeenCalledTimes(2);
    expect(leaderboard).toHaveBeenLastCalledWith(7);
    getItem.mockRestore();
  });
});
