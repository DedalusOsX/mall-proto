import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cn } from '../utils/cn';

@Component({
  selector: 'ui-progress',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cn('relative h-4 w-full overflow-hidden rounded-full bg-secondary', className)">
      <div
        class="h-full w-full flex-1 bg-primary transition-all"
        [style.transform]="'translateX(-' + (100 - (value || 0)) + '%)'"
      ></div>
    </div>
  `,
})
export class ProgressComponent {
  @Input() value?: number;
  @Input() className: string = '';

  cn = cn;
}
