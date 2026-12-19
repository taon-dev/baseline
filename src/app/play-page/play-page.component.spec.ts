import { TestBed } from '@angular/core/testing';
import { PlayPageComponent } from './play-page.component';

describe('PlayPageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlayPageComponent],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(PlayPageComponent);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have translation initialized', () => {
    const fixture = TestBed.createComponent(PlayPageComponent);

    expect(fixture.componentInstance.t).toBeDefined();
  });
});