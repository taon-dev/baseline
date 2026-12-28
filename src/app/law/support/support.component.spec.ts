import { TestBed } from '@angular/core/testing';
import { SupportComponent } from './support.component';

describe('SupportComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportComponent],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(SupportComponent);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have translation initialized', () => {
    const fixture = TestBed.createComponent(SupportComponent);

    expect(fixture.componentInstance.t).toBeDefined();
  });
});