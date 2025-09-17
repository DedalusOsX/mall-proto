import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { ToastService, Toast } from '../services/toast.service';
import { Subscription } from 'rxjs';
import { cn } from '../utils/cn';

@Component({
  selector: 'ui-toaster',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]">
      <div
        *ngFor="let toast of toasts"
        [class]="getToastClasses(toast)"
        [@slideIn]
      >
        <div class="flex items-center gap-2">
          <div [class]="getIconClasses(toast.type)">
            {{ getIcon(toast.type) }}
          </div>
          <div class="flex-1">
            <div class="text-sm font-medium">{{ toast.message }}</div>
          </div>
          <button
            (click)="removeToast(toast.id)"
            class="ml-auto h-4 w-4 opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      </div>
    </div>
  `,
  animations: [
    trigger('slideIn', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('300ms ease-in', style({ transform: 'translateX(0%)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-out', style({ transform: 'translateX(100%)', opacity: 0 }))
      ])
    ])
  ]
})
export class ToasterComponent implements OnInit, OnDestroy {
  toasts: Toast[] = [];
  private subscription?: Subscription;

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    this.subscription = this.toastService.toasts$.subscribe(toasts => {
      this.toasts = toasts;
    });
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  removeToast(id: string) {
    this.toastService.remove(id);
  }

  getToastClasses(toast: Toast): string {
    const baseClasses = 'group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all';
    
    switch (toast.type) {
      case 'success':
        return cn(baseClasses, 'border-green-200 bg-green-50 text-green-900');
      case 'error':
        return cn(baseClasses, 'border-red-200 bg-red-50 text-red-900');
      case 'warning':
        return cn(baseClasses, 'border-yellow-200 bg-yellow-50 text-yellow-900');
      case 'info':
      default:
        return cn(baseClasses, 'border-blue-200 bg-blue-50 text-blue-900');
    }
  }

  getIconClasses(type: Toast['type']): string {
    const baseClasses = 'flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold';
    
    switch (type) {
      case 'success':
        return cn(baseClasses, 'bg-green-500 text-white');
      case 'error':
        return cn(baseClasses, 'bg-red-500 text-white');
      case 'warning':
        return cn(baseClasses, 'bg-yellow-500 text-white');
      case 'info':
      default:
        return cn(baseClasses, 'bg-blue-500 text-white');
    }
  }

  getIcon(type: Toast['type']): string {
    switch (type) {
      case 'success':
        return '✓';
      case 'error':
        return '✕';
      case 'warning':
        return '!';
      case 'info':
      default:
        return 'i';
    }
  }

  cn = cn;
}
