import { TestBed } from '@angular/core/testing';
import { DateRange } from './date-range';

describe('DateRange', () => {
  async function render(start: string, end?: string | null): Promise<HTMLElement> {
    await TestBed.configureTestingModule({
      imports: [DateRange],
    }).compileComponents();

    const fixture = TestBed.createComponent(DateRange);
    fixture.componentRef.setInput('start', start);
    if (end !== undefined) fixture.componentRef.setInput('end', end);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  /** Text as a screen reader gets it: the visual dash is hidden, "to" is read. */
  function spokenText(host: HTMLElement): string {
    const clone = host.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('[aria-hidden="true"]').forEach((el) => el.remove());
    return clone.textContent!.replace(/\s+/g, ' ').trim();
  }

  it('should show a closed range with machine-readable dates', async () => {
    const host = await render('2024-11-11', '2026-02-28');

    const times = [...host.querySelectorAll('time')].map((t) => t.getAttribute('datetime'));
    expect(times).toEqual(['2024-11-11', '2026-02-28']);
    expect(spokenText(host)).toBe('Nov 2024 to Feb 2026');
  });

  it('should show "Present" when there is no end date', async () => {
    expect(spokenText(await render('2025-01-01', null))).toBe('Jan 2025 to Present');
  });

  it('should treat a missing end like null', async () => {
    expect(spokenText(await render('2025-01-01'))).toBe('Jan 2025 to Present');
  });

  it('should show a single date when start and end are the same', async () => {
    const host = await render('2025-09-09', '2025-09-09');

    expect(host.querySelectorAll('time').length).toBe(1);
    expect(spokenText(host)).toBe('Sep 2025');
  });
});
