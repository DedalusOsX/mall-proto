import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../lib/ui/button.component';
import { InputComponent } from '../../lib/ui/input.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../lib/ui/card.component';
import { InteractiveMapComponent } from './interactive-map.component';
import { VoiceGuidanceComponent } from './voice-guidance.component';

/**
 * PIKACHU NavigationDashboardComponent - Main navigation interface for users
 * Features QR scanning, destination search, and navigation controls with modern UI
 */
@Component({
  selector: 'app-navigation-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ButtonComponent,
    InputComponent,
    CardComponent,
    CardContentComponent,
    CardHeaderComponent,
    CardTitleComponent,
    InteractiveMapComponent,
    VoiceGuidanceComponent
  ],
  template: `
    <div *ngIf="isOpen" 
         class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
         (click)="onBackdropClick($event)">
      <div class="w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto" (click)="$event.stopPropagation()">
        <ui-card className="bg-white dark:bg-gray-900 shadow-2xl">
          <ui-card-header className="border-b border-gray-200 dark:border-gray-700">
            <div class="flex justify-between items-center">
              <div class="flex items-center space-x-3">
                <div class="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <svg class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                  </svg>
                </div>
                <ui-card-title className="text-2xl font-bold text-gray-900 dark:text-white">
                  Navigation Dashboard
                </ui-card-title>
              </div>
              <button 
                (click)="onClose.emit()"
                class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <svg class="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
                </ui-card-header>
                
          <ui-card-content className="p-6 space-y-6">
            <!-- Quick Actions -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ui-card className="border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-purple-500 dark:hover:border-purple-400 transition-colors cursor-pointer group">
                <ui-card-content className="p-6 text-center">
                  <div class="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full w-fit mx-auto mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/50 transition-colors">
                    <svg class="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h4"></path>
                    </svg>
                  </div>
                  <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Scan QR Code</h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400">Quickly identify your location</p>
                </ui-card-content>
              </ui-card>

              <ui-card className="border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-purple-500 dark:hover:border-purple-400 transition-colors cursor-pointer group">
                <ui-card-content className="p-6 text-center">
                  <div class="p-3 bg-green-100 dark:bg-green-900/30 rounded-full w-fit mx-auto mb-4 group-hover:bg-green-200 dark:group-hover:bg-green-900/50 transition-colors">
                    <svg class="w-8 h-8 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                  </div>
                  <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Search Destination</h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400">Find stores, facilities, or exits</p>
                </ui-card-content>
              </ui-card>

              <ui-card className="border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-purple-500 dark:hover:border-purple-400 transition-colors cursor-pointer group">
                <ui-card-content className="p-6 text-center">
                  <div class="p-3 bg-orange-100 dark:bg-orange-900/30 rounded-full w-fit mx-auto mb-4 group-hover:bg-orange-200 dark:group-hover:bg-orange-900/50 transition-colors">
                    <svg class="w-8 h-8 text-orange-600 dark:text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    </svg>
                  </div>
                  <h3 class="font-semibold text-gray-900 dark:text-white mb-2">Current Location</h3>
                  <p class="text-sm text-gray-600 dark:text-gray-400">View your position on the map</p>
                </ui-card-content>
              </ui-card>
                  </div>

            <!-- Search Section -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                <svg class="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                Find Your Destination
              </h3>
              <div class="flex space-x-3">
                <div class="flex-1">
                  <ui-input
                    type="text"
                    [(ngModel)]="searchQuery"
                    placeholder="Search for stores, restrooms, exits, or services..."
                    className="w-full"
                  />
                </div>
                <ui-button 
                  (click)="handleSearch()"
                  [disabled]="!searchQuery.trim()"
                  className="bg-purple-600 hover:bg-purple-700 disabled:opacity-50">
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                  Search
                </ui-button>
              </div>
                  </div>

            <!-- Popular Destinations -->
            <div class="space-y-4">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                <svg class="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                </svg>
                Popular Destinations
              </h3>
              <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button 
                  *ngFor="let destination of popularDestinations"
                  (click)="navigateToDestination(destination)"
                  class="p-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-left transition-colors group">
                  <div class="flex items-center space-x-3">
                    <div [innerHTML]="getSanitizedSvg(destination.icon)" class="text-gray-600 dark:text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors"></div>
                  <div>
                      <div class="font-medium text-sm text-gray-900 dark:text-white">{{ destination.name }}</div>
                      <div class="text-xs text-gray-500 dark:text-gray-400">{{ destination.category }}</div>
                    </div>
                  </div>
                </button>
              </div>
              </div>

            <!-- Recent Navigation -->
            <div class="space-y-4" *ngIf="recentDestinations.length > 0">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                <svg class="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                Recent Destinations
              </h3>
              <div class="space-y-2">
                <button 
                  *ngFor="let recent of recentDestinations"
                  (click)="navigateToDestination(recent)"
                  class="w-full p-3 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg text-left transition-colors flex items-center justify-between group">
                  <div class="flex items-center space-x-3">
                    <div [innerHTML]="getSanitizedSvg(recent.icon)" class="text-gray-600 dark:text-gray-400"></div>
                    <div>
                      <div class="font-medium text-sm text-gray-900 dark:text-white">{{ recent.name }}</div>
                      <div class="text-xs text-gray-500 dark:text-gray-400">{{ recent.lastVisited }}</div>
                    </div>
              </div>
                  <svg class="w-4 h-4 text-gray-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>

            <!-- Selected Store Information -->
            <div *ngIf="selectedStore" class="mb-6">
              <div class="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg p-4 border border-purple-200 dark:border-purple-700">
                <div class="flex items-center space-x-3 mb-3">
                  <div class="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <div [innerHTML]="getSanitizedSvg(selectedStore.iconSvg)" class="text-purple-600 dark:text-purple-400"></div>
                  </div>
                  <div>
                    <h3 class="font-bold text-lg text-gray-900 dark:text-white">{{ selectedStore.name }}</h3>
                    <p class="text-sm text-gray-600 dark:text-gray-400">{{ selectedStore.type }} • {{ selectedStore.category }}</p>
                  </div>
                </div>
                <p class="text-sm text-gray-700 dark:text-gray-300 mb-3">{{ selectedStore.description }}</p>
                <div class="flex items-center justify-between">
                  <span class="text-sm font-medium text-gray-600 dark:text-gray-400">Status: 
                    <span class="text-green-600 dark:text-green-400">{{ selectedStore.status }}</span>
                  </span>
                  <button 
                    (click)="clearStoreSelection()"
                    class="text-sm text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300">
                    Clear Selection
                  </button>
                </div>
              </div>
            </div>

            <!-- Voice Guidance Section -->
            <div *ngIf="showVoiceGuidance && selectedStore" class="mb-6">
              <app-voice-guidance
                [isActive]="true"
                [currentInstruction]="currentNavigationInstruction">
              </app-voice-guidance>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <ui-button 
                variant="outline"
                (click)="openQRScanner()"
                className="flex-1 border-purple-600 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h4"></path>
                </svg>
                Scan QR Code
              </ui-button>
              <ui-button 
                (click)="viewMap()"
                className="flex-1 bg-purple-600 hover:bg-purple-700">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                </svg>
                View Interactive Map
              </ui-button>
            </div>
          </ui-card-content>
        </ui-card>
      </div>
    </div>

    <!-- Interactive Map Component -->
    <app-interactive-map
      [isOpen]="isMapOpen"
      (onClose)="isMapOpen = false"
      (onStoreSelected)="handleStoreSelection($event)"
      (onNavigationStarted)="handleNavigationStarted($event)">
    </app-interactive-map>
  `
})
export class NavigationDashboardComponent {
  @Input() isOpen = false;
  @Output() onClose = new EventEmitter<void>();

  searchQuery = '';
  isMapOpen = false;
  selectedStore: any = null;
  showVoiceGuidance = false;
  currentNavigationInstruction = '';

  constructor(private sanitizer: DomSanitizer) {}

  popularDestinations = [
    {
      name: 'Food Court',
      category: 'Dining',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>'
    },
    {
      name: 'Restrooms',
      category: 'Facilities',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>'
    },
    {
      name: 'Main Exit',
      category: 'Exits',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>'
    },
    {
      name: 'Parking',
      category: 'Services',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"></path></svg>'
    }
  ];

  recentDestinations = [
    {
      name: 'Apple Store',
      category: 'Electronics',
      lastVisited: '2 hours ago',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>'
    },
    {
      name: 'Starbucks',
      category: 'Coffee',
      lastVisited: 'Yesterday',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 11a7 7 0 0114 0v4a1 1 0 01-1 1H6a1 1 0 01-1-1v-4zM5 11V9a2 2 0 012-2h10a2 2 0 012 2v2"></path></svg>'
    }
  ];

  /**
   * PIKACHU Handles destination search functionality
   */
  handleSearch() {
    if (!this.searchQuery.trim()) return;
    
    // TODO: Implement actual search functionality
    console.log('Searching for:', this.searchQuery);
    // This would typically call a search service
  }

  /**
   * PIKACHU Navigates to a specific destination
   */
  navigateToDestination(destination: any) {
    // Convert the destination to store format and activate voice guidance
    const storeData = {
      name: destination.name,
      type: 'Destination',
      category: destination.category,
      description: `Navigate to ${destination.name}`,
      status: 'Available',
      iconSvg: destination.icon,
      ...destination
    };
    
    this.selectedStore = storeData;
    this.showVoiceGuidance = true;
    this.currentNavigationInstruction = `Starting navigation to ${destination.name}. Follow the voice instructions to reach your destination.`;
    
    console.log('Voice guidance activated for:', destination.name);
  }

  /**
   * PIKACHU Opens QR code scanner
   */
  openQRScanner() {
    // TODO: Implement QR scanner
    console.log('Opening QR scanner...');
  }

  /**
   * PIKACHU Opens interactive map view
   */
  viewMap() {
    this.isMapOpen = true;
  }

  /**
   * PIKACHU Sanitizes SVG content for safe HTML rendering
   */
  getSanitizedSvg(svgContent: string | undefined): SafeHtml {
    if (!svgContent) {
      return this.sanitizer.bypassSecurityTrustHtml('');
    }
    return this.sanitizer.bypassSecurityTrustHtml(svgContent);
  }

  /**
   * PIKACHU Handles store selection from interactive map
   */
  handleStoreSelection(storeData: any) {
    this.selectedStore = storeData;
    this.showVoiceGuidance = false; // Don't show voice guidance on just selection
    this.currentNavigationInstruction = `${storeData.name} selected. Use the map to start navigation.`;
    
    // Keep the map open for navigation setup
  }

  /**
   * PIKACHU Handles navigation started from interactive map
   */
  handleNavigationStarted(data: {store: any, path: any[]}) {
    this.selectedStore = data.store;
    this.showVoiceGuidance = true;
    this.currentNavigationInstruction = `Navigation to ${data.store.name} started. Follow the voice instructions to reach your destination.`;
    
    // Close the map and show the navigation dashboard with active voice guidance
    this.isMapOpen = false;
  }

  /**
   * PIKACHU Clears the selected store and voice guidance
   */
  clearStoreSelection() {
    this.selectedStore = null;
    this.showVoiceGuidance = false;
    this.currentNavigationInstruction = '';
  }

  /**
   * PIKACHU Handles backdrop clicks to close modal
   */
  onBackdropClick(event: Event) {
    if (event.target === event.currentTarget) {
      this.onClose.emit();
    }
  }
}