import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../lib/ui/button.component';
import { CardComponent, CardContentComponent, CardDescriptionComponent, CardHeaderComponent, CardTitleComponent } from '../../lib/ui/card.component';
import { AppUser } from '../../lib/services/supabase.service';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [
    CommonModule, 
    ButtonComponent, 
    CardComponent, 
    CardContentComponent, 
    CardDescriptionComponent, 
    CardHeaderComponent, 
    CardTitleComponent
  ],
  template: `
    <section class="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto text-center">
        <!-- Main Hero Content -->
        <div class="mb-16">
          <h1 class="text-5xl md:text-7xl font-bold text-white mb-6">
            <span class="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Navigate
            </span>
            <br />
            Indoors with Ease
          </h1>
          <p class="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Experience the future of indoor navigation with AI-powered pathfinding, real-time guidance, and seamless QR code integration.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <ui-button
              size="lg"
              (click)="onGetStarted.emit()"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
              Get Started
            </ui-button>
            <ui-button
              variant="outline"
              size="lg"
              (click)="onStartNavigation.emit()"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
              </svg>
              Start Navigation
            </ui-button>
          </div>
        </div>

        <!-- Features Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <ui-card *ngFor="let feature of features" 
                   className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
            <ui-card-header className="text-center">
              <div class="mb-4 flex justify-center">
                <div [innerHTML]="feature.icon" class="text-purple-400"></div>
              </div>
              <ui-card-title className="text-white text-lg">{{ feature.title }}</ui-card-title>
            </ui-card-header>
            <ui-card-content>
              <ui-card-description className="text-gray-300 text-sm leading-relaxed">
                {{ feature.description }}
              </ui-card-description>
            </ui-card-content>
          </ui-card>
        </div>

        <!-- Statistics Section -->
        <div class="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div *ngFor="let stat of stats" class="text-center">
            <div class="text-3xl md:text-4xl font-bold text-white mb-2">{{ stat.value }}</div>
            <div class="text-gray-400 text-sm uppercase tracking-wide">{{ stat.label }}</div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="mt-20 bg-gradient-to-r from-purple-600/20 to-blue-600/20 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <h2 class="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Navigation Experience?
          </h2>
          <p class="text-gray-300 mb-6 text-lg">
            Join thousands of users who have revolutionized their indoor navigation with our cutting-edge technology.
          </p>
          <ui-button 
            size="lg"
            (click)="user ? onStartNavigation.emit() : onGetStarted.emit()"
            className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            {{ user ? 'Start Navigation Now' : 'Get Started Today' }}
          </ui-button>
        </div>
      </div>
    </section>
  `
})
export class HeroSectionComponent {
  @Input() user: AppUser | null = null;
  
  @Output() onGetStarted = new EventEmitter<void>();
  @Output() onStartNavigation = new EventEmitter<void>();

  get features() {
    return [
      {
        icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path></svg>',
        title: "Smart Navigation",
        description: "Get turn-by-turn directions inside any building with precision accuracy",
      },
      {
        icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h4"></path></svg>',
        title: "QR Code Integration",
        description: "Simply scan QR codes to instantly know your location and get directions",
      },
      {
        icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>',
        title: "Indoor Positioning",
        description: "Advanced indoor positioning technology for accurate location detection",
      },
      {
        icon: '<svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',
        title: "Time Estimation",
        description: "Accurate time estimates to reach your destination with optimal routing",
      },
    ];
  }

  get stats() {
    return [
      {
        value: "10K+",
        label: "Active Users"
      },
      {
        value: "500+",
        label: "Buildings Mapped"
      },
      {
        value: "99.9%",
        label: "Accuracy Rate"
      },
      {
        value: "24/7",
        label: "Support"
      }
    ];
  }
}
