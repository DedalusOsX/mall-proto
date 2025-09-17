import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';

const alertVariants = cva(
  "relative w-full rounded-lg border p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-foreground",
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        destructive:
          "border-destructive/50 text-destructive dark:border-destructive [&>svg]:text-destructive",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export type AlertVariants = VariantProps<typeof alertVariants>;

@Component({
  selector: 'ui-alert',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cn(alertVariants({ variant }), className)" role="alert">
      <ng-content></ng-content>
    </div>
  `,
})
export class AlertComponent {
  @Input() variant: AlertVariants['variant'] = 'default';
  @Input() className: string = '';

  cn = cn;
  alertVariants = alertVariants;
}

@Component({
  selector: 'ui-alert-description',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="cn('text-sm [&_p]:leading-relaxed', className)">
      <ng-content></ng-content>
    </div>
  `,
})
export class AlertDescriptionComponent {
  @Input() className: string = '';
  cn = cn;
}
