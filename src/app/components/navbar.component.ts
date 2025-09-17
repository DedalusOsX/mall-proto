import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../lib/ui/button.component';
import { AppUser } from '../../lib/services/supabase.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-xl border-b border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-16">
          <!-- Logo -->
          <div class="flex-shrink-0">
            <h1 class="text-2xl font-bold text-white">Mapster</h1>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden md:block">
            <div class="ml-10 flex items-baseline space-x-4">
              <a *ngFor="let link of navLinks"
                 [href]="link.href"
                 class="text-gray-300 hover:bg-gray-700 hover:text-white px-3 py-2 rounded-md text-sm font-medium transition-colors">
                {{ link.label }}
              </a>
            </div>
          </div>

          <!-- Desktop Actions -->
          <div class="hidden md:flex items-center space-x-4">
            <!-- User Actions -->
            <div *ngIf="!user; else userMenu">
              <div class="flex space-x-2">
                <ui-button
                  variant="ghost"
                  size="sm"
                  (click)="onLoginClick.emit()"
                  className="text-white hover:bg-white/20"
                >
                  Login
                </ui-button>
                <ui-button
                  size="sm"
                  (click)="onRegisterClick.emit()"
                  className="bg-purple-600 hover:bg-purple-700"
                >
                  Sign Up
                </ui-button>
              </div>
            </div>

            <ng-template #userMenu>
              <div class="flex items-center space-x-4">
                <ui-button
                  variant="ghost"
                  size="sm"
                  (click)="onNavigationClick.emit()"
                  className="text-white hover:bg-white/20"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                  </svg>
                  Navigate
                </ui-button>
                
                <!-- User Dropdown -->
                <div class="relative">
                  <ui-button
                    variant="ghost"
                    size="sm"
                    (click)="toggleUserDropdown()"
                    className="text-white hover:bg-white/20"
                  >
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                    </svg>
                    {{ user?.user_metadata?.name || user?.email }}
                  </ui-button>
                  
                  <div *ngIf="isUserDropdownOpen" 
                       class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                    <button
                      (click)="onLogout.emit(); toggleUserDropdown()"
                      class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                      </svg>
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            </ng-template>
          </div>

          <!-- Mobile menu button -->
          <div class="md:hidden">
            <ui-button
              variant="ghost"
              size="sm"
              (click)="toggleMobileMenu()"
              className="text-white hover:bg-white/20"
            >
              <span *ngIf="!isMobileMenuOpen">☰</span>
              <span *ngIf="isMobileMenuOpen">✕</span>
            </ui-button>
          </div>
        </div>

        <!-- Mobile Menu -->
        <div *ngIf="isMobileMenuOpen" class="md:hidden">
          <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black/40 backdrop-blur-sm rounded-lg mt-2">
            <a *ngFor="let link of navLinks"
               [href]="link.href"
               class="text-gray-300 hover:bg-gray-700 hover:text-white block px-3 py-2 rounded-md text-base font-medium">
              {{ link.label }}
            </a>
            
            <div class="border-t border-white/20 pt-4">
              <div *ngIf="!user; else mobileUserMenu">
                <ui-button
                  variant="ghost"
                  size="sm"
                  (click)="onLoginClick.emit()"
                  className="text-white hover:bg-white/20 w-full justify-start mb-2"
                >
                  Login
                </ui-button>
                <ui-button
                  size="sm"
                  (click)="onRegisterClick.emit()"
                  className="bg-purple-600 hover:bg-purple-700 w-full"
                >
                  Sign Up
                </ui-button>
              </div>

              <ng-template #mobileUserMenu>
                <div class="space-y-2">
                  <ui-button
                    variant="ghost"
                    size="sm"
                    (click)="onNavigationClick.emit()"
                    className="text-white hover:bg-white/20 w-full justify-start"
                  >
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                    </svg>
                    Navigate
                  </ui-button>
                  <ui-button
                    variant="ghost"
                    size="sm"
                    (click)="onLogout.emit()"
                    className="text-white hover:bg-white/20 w-full justify-start"
                  >
                    <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
                    </svg>
                    Logout
                  </ui-button>
                </div>
              </ng-template>
            </div>
          </div>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  @Input() user: AppUser | null = null;
  
  @Output() onLoginClick = new EventEmitter<void>();
  @Output() onRegisterClick = new EventEmitter<void>();
  @Output() onNavigationClick = new EventEmitter<void>();
  @Output() onLogout = new EventEmitter<void>();

  isMobileMenuOpen = false;
  isUserDropdownOpen = false;

  get navLinks() {
    return [
      { label: "Home", href: "#home" },
      { label: "QR Navigation", href: "#qr-nav" },
      { label: "Feedback", href: "#feedback" },
    ];
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  toggleUserDropdown() {
    this.isUserDropdownOpen = !this.isUserDropdownOpen;
  }
}
