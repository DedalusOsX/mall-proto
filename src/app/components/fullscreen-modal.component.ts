import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../lib/ui/button.component';

@Component({
  selector: 'app-fullscreen-modal',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <div *ngIf="isOpen" class="fixed inset-0 z-[110] flex flex-col bg-black/80 backdrop-blur-sm">
      <!-- Fullscreen Modal Content -->
      <div class="fixed inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <!-- Close Button -->
        <ui-button
          variant="ghost"
          size="sm"
          (click)="onClose.emit()"
          className="absolute top-6 right-6 z-10 text-white hover:bg-white/20 border border-white/20"
        >
          ✕
        </ui-button>

        <!-- Modal Content -->
        <div class="flex items-center justify-center min-h-screen p-8">
          <div class="max-w-4xl w-full text-center text-white">
            <!-- Header -->
            <div class="mb-12">
              <h1 class="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                🏬 Mall Explorer
              </h1>
              <p class="text-xl text-gray-300 mb-8">
                Welcome to the ultimate mall navigation experience
              </p>
            </div>

            <!-- Features Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              <div 
                *ngFor="let feature of features"
                class="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
              >
                <div class="text-4xl mb-4">{{ feature.icon }}</div>
                <h3 class="text-xl font-semibold mb-3 text-white">{{ feature.title }}</h3>
                <p class="text-gray-300 text-sm leading-relaxed">{{ feature.description }}</p>
              </div>
            </div>

            <!-- Call to Action -->
            <div class="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h2 class="text-3xl font-bold mb-4 text-white">
                Ready to Explore?
              </h2>
              <p class="text-gray-300 mb-6 text-lg">
                Start your journey through the mall with our advanced navigation system
              </p>
              <ui-button 
                (click)="onClose.emit()"
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                Continue Navigation
              </ui-button>
            </div>

            <!-- Footer -->
            <div class="mt-12 text-center">
              <p class="text-gray-400 text-sm">
                Press ESC or click the X button to return to navigation
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class FullscreenModalComponent implements OnInit, OnDestroy {
  @Input() isOpen = false;
  @Output() onClose = new EventEmitter<void>();

  features = [
    {
      icon: "🗺️",
      title: "Interactive Map",
      description: "Navigate through the mall with our detailed interactive map"
    },
    {
      icon: "🎯",
      title: "Smart Pathfinding",
      description: "AI-powered routing to find the shortest path to your destination"
    },
    {
      icon: "🏪",
      title: "Store Information",
      description: "Get detailed information about stores, hours, and services"
    },
    {
      icon: "🔊",
      title: "Voice Guidance",
      description: "Step-by-step voice instructions in your preferred language"
    },
    {
      icon: "📱",
      title: "Real-time Updates",
      description: "Live updates on store status, promotions, and events"
    },
    {
      icon: "♿",
      title: "Accessibility",
      description: "Accessible routes and facilities for all visitors"
    }
  ];

  ngOnInit() {
    if (this.isOpen) {
      document.addEventListener('keydown', this.handleEscape);
      document.body.style.overflow = 'hidden';
    }
  }

  ngOnDestroy() {
    document.removeEventListener('keydown', this.handleEscape);
    document.body.style.overflow = 'unset';
  }

  private handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && this.isOpen) {
      this.onClose.emit();
    }
  };
}
