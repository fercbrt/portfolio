import { Directive, input } from '@angular/core';

@Directive({
  selector: 'button[appToggleChip]',
  host: {
    class: 'rounded-full px-3 py-1 text-sm font-medium cursor-pointer border border-border not-aria-pressed:hover:bg-surface-muted transition-colors focus-ring aria-pressed:bg-primary aria-pressed:text-on-primary aria-pressed:border-primary aria-pressed:hover:bg-primary-hover',
    '[attr.aria-pressed]': 'pressed()'
    
  }
})
export class ToggleChip {
  readonly pressed = input.required<boolean>();
}
