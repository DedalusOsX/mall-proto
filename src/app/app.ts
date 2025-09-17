import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { NavbarComponent } from './components/navbar.component';
import { HeroSectionComponent } from './components/hero-section.component';
import { AuthFormsComponent } from './components/auth-forms.component';
import { NavigationDashboardComponent } from './components/navigation-dashboard.component';
import { QRScannerButtonComponent } from './components/qr-scanner-button.component';
import { ToasterComponent } from '../lib/ui/toast.component';
import { SupabaseService, AppUser } from '../lib/services/supabase.service';
import { ToastService } from '../lib/services/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent,
    HeroSectionComponent,
    AuthFormsComponent,
    NavigationDashboardComponent,
    QRScannerButtonComponent,
    ToasterComponent
  ],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-indigo-900 relative overflow-x-hidden">
      <!-- Background Effects -->
      <div 
        class="absolute inset-0 opacity-20"
        style="background-image: url('data:image/svg+xml,%3Csvg width=\\'60\\' height=\\'60\\' viewBox=\\'0 0 60 60\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'none\\' fill-rule=\\'evenodd\\'%3E%3Cg fill=\\'%239C92AC\\' fill-opacity=\\'0.05\\'%3E%3Ccircle cx=\\'30\\' cy=\\'30\\' r=\\'2\\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
      ></div>
      <div class="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      
      <!-- Animated gradient orbs -->
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <!-- Main Content -->
      <div class="relative z-10">
        <app-navbar
          [user]="user"
          (onLoginClick)="handleLoginClick()"
          (onRegisterClick)="handleRegisterClick()"
          (onNavigationClick)="handleStartNavigation()"
          (onLogout)="handleLogout()"
        ></app-navbar>
        
        <app-hero-section 
          [user]="user"
          (onGetStarted)="handleGetStarted()"
          (onStartNavigation)="handleStartNavigation()"
        ></app-hero-section>
        
        <app-auth-forms
          [isLoginOpen]="isLoginOpen"
          [isRegisterOpen]="isRegisterOpen"
          (onLoginClose)="isLoginOpen = false"
          (onRegisterClose)="isRegisterOpen = false"
          (onAuthSuccess)="handleAuthSuccess($event)"
        ></app-auth-forms>
        
        <app-navigation-dashboard
          [isOpen]="isNavigationOpen"
          (onClose)="isNavigationOpen = false"
        ></app-navigation-dashboard>
        
        <app-qr-scanner-button></app-qr-scanner-button>
        
        <!-- Toast notifications -->
        <ui-toaster></ui-toaster>
      </div>
    </div>
  `,
  styleUrl: './app.css'
})
export class App implements OnInit, OnDestroy {
  user: AppUser | null = null;
  isLoginOpen = false;
  isRegisterOpen = false;
  isNavigationOpen = false;
  
  private subscriptions: Subscription[] = [];

  constructor(
    private supabaseService: SupabaseService,
    private toastService: ToastService
  ) {}

  ngOnInit() {
    // Subscribe to user changes
    this.subscriptions.push(
      this.supabaseService.currentUser$.subscribe(user => {
        this.user = user;
      })
    );

  }

  ngOnDestroy() {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  handleLoginClick() {
    this.isLoginOpen = true;
  }

  handleRegisterClick() {
    this.isRegisterOpen = true;
  }

  handleGetStarted() {
    if (this.user) {
      this.handleStartNavigation();
    } else {
      this.handleRegisterClick();
    }
  }

  handleStartNavigation() {
    if (this.user) {
      this.isNavigationOpen = true;
    } else {
      this.handleLoginClick();
      this.toastService.error('Please log in to access navigation features');
    }
  }

  handleAuthSuccess(user: AppUser) {
    this.user = user;
    this.toastService.success(`Welcome ${user.user_metadata?.name || user.email}!`);
    this.isLoginOpen = false;
    this.isRegisterOpen = false;
  }

  async handleLogout() {
    try {
      const { error } = await this.supabaseService.signOut();
      if (error) {
        this.toastService.error('Error logging out');
      } else {
        this.toastService.success('Successfully logged out');
      }
    } catch (error) {
      console.error('Logout error:', error);
      this.toastService.error('Error logging out');
    }
  }

}
