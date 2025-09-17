import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../lib/ui/card.component';
import { BadgeComponent } from '../../lib/ui/badge.component';
import { ProgressComponent } from '../../lib/ui/progress.component';

interface LocationData {
  floor: number;
  zone: string;
  coordinates: { x: number; y: number };
  accuracy: number;
  timestamp: number;
}

interface RouteProgress {
  totalSteps: number;
  completedSteps: number;
  remainingDistance: number;
  estimatedTime: number;
  currentStep: string;
}

@Component({
  selector: 'app-real-time-tracking',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    CardContentComponent,
    CardHeaderComponent,
    CardTitleComponent,
    BadgeComponent,
    ProgressComponent
  ],
  template: `
    <ui-card className="bg-gradient-to-br from-blue-600/10 to-indigo-600/10 border-blue-600/20 backdrop-blur-sm">
      <ui-card-header>
        <ui-card-title className="flex items-center gap-2 text-white">
          <span class="text-2xl">📍</span>
          Real-Time Tracking
        </ui-card-title>
      </ui-card-header>
      
      <ui-card-content className="space-y-6">
        <!-- Current Location -->
        <div class="bg-white/5 rounded-lg p-4 border border-white/10">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-medium text-white flex items-center gap-2">
              <span>🗺️</span>
              Current Location
            </h3>
            <ui-badge [variant]="getAccuracyVariant()" className="text-xs">
              {{ currentLocation.accuracy }}% accurate
            </ui-badge>
          </div>
          
          <div class="grid grid-cols-2 gap-4 text-sm">
            <div>
              <div class="text-gray-400">Floor</div>
              <div class="text-white font-medium">{{ currentLocation.floor }}</div>
            </div>
            <div>
              <div class="text-gray-400">Zone</div>
              <div class="text-white font-medium">{{ currentLocation.zone }}</div>
            </div>
            <div>
              <div class="text-gray-400">Coordinates</div>
              <div class="text-white font-medium">
                ({{ currentLocation.coordinates.x }}, {{ currentLocation.coordinates.y }})
              </div>
            </div>
            <div>
              <div class="text-gray-400">Last Update</div>
              <div class="text-white font-medium">{{ getTimeAgo() }}</div>
            </div>
          </div>
        </div>

        <!-- Route Progress -->
        <div *ngIf="isActive && destination" class="bg-white/5 rounded-lg p-4 border border-white/10">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-medium text-white flex items-center gap-2">
              <span>🧭</span>
              Route Progress
            </h3>
            <ui-badge variant="default" className="bg-green-600/20 text-green-400 border-green-600/30">
              {{ trackingStatus | titlecase }}
            </ui-badge>
          </div>
          
          <div class="space-y-4">
            <!-- Progress Bar -->
            <div>
              <div class="flex justify-between text-sm mb-2">
                <span class="text-gray-400">Progress</span>
                <span class="text-white">{{ routeProgress.completedSteps }}/{{ routeProgress.totalSteps }} steps</span>
              </div>
              <ui-progress [value]="getProgressPercentage()" className="h-2"></ui-progress>
            </div>

            <!-- Stats Grid -->
            <div class="grid grid-cols-2 gap-4 text-sm">
              <div class="flex items-center gap-2">
                <span class="text-blue-400">🚶</span>
                <div>
                  <div class="text-gray-400">Distance</div>
                  <div class="text-white font-medium">{{ routeProgress.remainingDistance }}m</div>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-green-400">⏱️</span>
                <div>
                  <div class="text-gray-400">ETA</div>
                  <div class="text-white font-medium">{{ formatTime(routeProgress.estimatedTime) }}</div>
                </div>
              </div>
            </div>

            <!-- Current Step -->
            <div *ngIf="routeProgress.currentStep" class="bg-blue-600/10 rounded-lg p-3 border border-blue-600/20">
              <div class="text-xs text-blue-400 mb-1">NEXT INSTRUCTION</div>
              <div class="text-white font-medium">{{ routeProgress.currentStep }}</div>
            </div>
          </div>
        </div>

        <!-- Tracking Status -->
        <div class="bg-white/5 rounded-lg p-4 border border-white/10">
          <div class="flex items-center justify-between mb-3">
            <h3 class="font-medium text-white flex items-center gap-2">
              <span>⚡</span>
              Tracking Status
            </h3>
            <div class="flex items-center gap-2">
              <div [class]="getStatusIndicatorClass()"></div>
              <span class="text-sm text-gray-400">{{ getStatusText() }}</span>
            </div>
          </div>
          
          <div class="grid grid-cols-3 gap-4 text-xs">
            <div class="text-center">
              <div class="text-2xl mb-1">📡</div>
              <div class="text-gray-400">Signal</div>
              <div class="text-white font-medium">Strong</div>
            </div>
            <div class="text-center">
              <div class="text-2xl mb-1">🔋</div>
              <div class="text-gray-400">Battery</div>
              <div class="text-white font-medium">85%</div>
            </div>
            <div class="text-center">
              <div class="text-2xl mb-1">🌐</div>
              <div class="text-gray-400">Network</div>
              <div class="text-white font-medium">Online</div>
            </div>
          </div>
        </div>

        <!-- Destination Info -->
        <div *ngIf="destination" class="bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-lg p-4 border border-purple-600/20">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 bg-purple-600/20 rounded-lg flex items-center justify-center">
              <span class="text-lg">🎯</span>
            </div>
            <div>
              <div class="text-sm text-purple-400">Destination</div>
              <div class="text-white font-medium">{{ destination }}</div>
            </div>
          </div>
        </div>
      </ui-card-content>
    </ui-card>
  `
})
export class RealTimeTrackingComponent implements OnInit, OnDestroy {
  @Input() isActive = false;
  @Input() destination = '';
  @Output() onLocationUpdate = new EventEmitter<string>();

  currentLocation: LocationData = {
    floor: 2,
    zone: "Lobby",
    coordinates: { x: 0, y: 0 },
    accuracy: 95,
    timestamp: Date.now()
  };

  routeProgress: RouteProgress = {
    totalSteps: 8,
    completedSteps: 0,
    remainingDistance: 120,
    estimatedTime: 180,
    currentStep: ""
  };

  trackingStatus: "idle" | "tracking" | "navigating" = "idle";
  private updateInterval?: number;

  ngOnInit() {
    if (this.isActive) {
      this.startTracking();
    }
  }

  ngOnDestroy() {
    this.stopTracking();
  }

  startTracking() {
    this.trackingStatus = this.destination ? "navigating" : "tracking";
    
    // Simulate real-time updates
    this.updateInterval = window.setInterval(() => {
      this.simulateLocationUpdate();
    }, 2000);
  }

  stopTracking() {
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = undefined;
    }
    this.trackingStatus = "idle";
  }

  private simulateLocationUpdate() {
    // Simulate location changes
    this.currentLocation = {
      ...this.currentLocation,
      coordinates: {
        x: this.currentLocation.coordinates.x + Math.random() * 10 - 5,
        y: this.currentLocation.coordinates.y + Math.random() * 10 - 5
      },
      accuracy: 90 + Math.random() * 10,
      timestamp: Date.now()
    };

    // Simulate route progress if navigating
    if (this.trackingStatus === "navigating" && this.routeProgress.completedSteps < this.routeProgress.totalSteps) {
      if (Math.random() > 0.7) { // 30% chance to progress
        this.routeProgress.completedSteps++;
        this.routeProgress.remainingDistance = Math.max(0, this.routeProgress.remainingDistance - 15);
        this.routeProgress.estimatedTime = Math.max(0, this.routeProgress.estimatedTime - 20);
        
        const instructions = [
          "Continue straight for 20 meters",
          "Turn left at the next intersection",
          "Take the elevator to floor 3",
          "Turn right after the escalator",
          "Walk past the information desk",
          "Your destination is on the left",
          "You have arrived at your destination"
        ];
        
        this.routeProgress.currentStep = instructions[this.routeProgress.completedSteps - 1] || "";
        this.onLocationUpdate.emit(this.routeProgress.currentStep);
      }
    }
  }

  getAccuracyVariant(): 'default' | 'secondary' | 'destructive' | 'outline' {
    if (this.currentLocation.accuracy >= 90) return 'default';
    if (this.currentLocation.accuracy >= 70) return 'secondary';
    return 'destructive';
  }

  getProgressPercentage(): number {
    return (this.routeProgress.completedSteps / this.routeProgress.totalSteps) * 100;
  }

  getTimeAgo(): string {
    const seconds = Math.floor((Date.now() - this.currentLocation.timestamp) / 1000);
    if (seconds < 5) return 'Just now';
    if (seconds < 60) return `${seconds}s ago`;
    return `${Math.floor(seconds / 60)}m ago`;
  }

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  getStatusIndicatorClass(): string {
    const baseClass = 'w-2 h-2 rounded-full';
    switch (this.trackingStatus) {
      case 'navigating':
        return `${baseClass} bg-green-500 animate-pulse`;
      case 'tracking':
        return `${baseClass} bg-blue-500 animate-pulse`;
      default:
        return `${baseClass} bg-gray-500`;
    }
  }

  getStatusText(): string {
    switch (this.trackingStatus) {
      case 'navigating':
        return 'Navigating';
      case 'tracking':
        return 'Tracking';
      default:
        return 'Idle';
    }
  }
}
