import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Turnstile } from './turnstile';

describe('Turnstile', () => {
  let fixture: ComponentFixture<Turnstile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Turnstile] }).compileComponents();
    fixture = TestBed.createComponent(Turnstile);
    await fixture.whenStable();
  });

  it('should create without the Turnstile script', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should not throw on reset before the widget is rendered', () => {
    expect(() => fixture.componentInstance.reset()).not.toThrow();
  });
});
