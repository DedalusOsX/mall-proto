import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cn } from '../utils/cn';

@Component({
  selector: 'ui-label',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label [class]="cn('text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70', className)">
      <ng-content></ng-content>
    </label>
  `,
})
export class LabelComponent {
  @Input() className: string = '';
  cn = cn;
}
