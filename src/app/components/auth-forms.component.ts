import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../lib/ui/button.component';
import { InputComponent } from '../../lib/ui/input.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../lib/ui/card.component';
import { SupabaseService, AppUser } from '../../lib/services/supabase.service';
import { ToastService } from '../../lib/services/toast.service';

/**
 * PIKACHU AuthFormsComponent - Handles user authentication with login and registration forms
 * Features modern design with Tailwind CSS and proper form validation
 */
@Component({
  selector: 'app-auth-forms',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    ButtonComponent, 
    InputComponent,
    CardComponent,
    CardContentComponent,
    CardHeaderComponent,
    CardTitleComponent
  ],
  template: `
    <!-- Login Modal -->
    <div *ngIf="isLoginOpen" 
         class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
         (click)="onBackdropClick($event)">
      <div class="w-full max-w-md mx-4" (click)="$event.stopPropagation()">
        <ui-card className="bg-white dark:bg-gray-900 shadow-2xl">
          <ui-card-header className="text-center space-y-2 pb-6">
            <div class="flex justify-between items-center">
              <ui-card-title className="text-2xl font-bold text-gray-900 dark:text-white">
                Welcome Back
              </ui-card-title>
              <button 
                (click)="onLoginClose.emit()"
                class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Sign in to access your navigation dashboard
            </p>
          </ui-card-header>
          <ui-card-content className="space-y-4">
            <form (ngSubmit)="handleLogin()" #loginForm="ngForm" class="space-y-4">
              <div class="space-y-2">
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <ui-input
                  type="email"
                  [(ngModel)]="loginEmail"
                  name="loginEmail"
                  placeholder="Enter your email"
                  required
                  className="w-full"
                />
              </div>
              <div class="space-y-2">
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <ui-input
                  type="password"
                  [(ngModel)]="loginPassword"
                  name="loginPassword"
                  placeholder="Enter your password"
                  required
                  className="w-full"
                />
              </div>
              <ui-button
                type="submit"
                [disabled]="isLoading || !loginForm.form.valid"
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed">
                <svg *ngIf="isLoading" class="w-4 h-4 mr-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <svg *ngIf="!isLoading" class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"></path>
                </svg>
                {{ isLoading ? 'Signing In...' : 'Sign In' }}
              </ui-button>
            </form>
            <div class="text-center">
              <p class="text-sm text-gray-600 dark:text-gray-400">
                Don't have an account?
                <button 
                  (click)="switchToRegister()"
                  class="font-medium text-purple-600 hover:text-purple-500 ml-1">
                  Sign up
                </button>
              </p>
            </div>
          </ui-card-content>
        </ui-card>
      </div>
    </div>

    <!-- Register Modal -->
    <div *ngIf="isRegisterOpen" 
         class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
         (click)="onBackdropClick($event)">
      <div class="w-full max-w-md mx-4" (click)="$event.stopPropagation()">
        <ui-card className="bg-white dark:bg-gray-900 shadow-2xl">
          <ui-card-header className="text-center space-y-2 pb-6">
            <div class="flex justify-between items-center">
              <ui-card-title className="text-2xl font-bold text-gray-900 dark:text-white">
                Create Account
              </ui-card-title>
              <button 
                (click)="onRegisterClose.emit()"
                class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Join us to start navigating indoors with ease
            </p>
          </ui-card-header>
          <ui-card-content className="space-y-4">
            <form (ngSubmit)="handleRegister()" #registerForm="ngForm" class="space-y-4">
              <div class="space-y-2">
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Full Name
                </label>
                <ui-input
                  type="text"
                  [(ngModel)]="registerName"
                  name="registerName"
                  placeholder="Enter your full name"
                  required
                  className="w-full"
                />
              </div>
              <div class="space-y-2">
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Email
                </label>
                <ui-input
                  type="email"
                  [(ngModel)]="registerEmail"
                  name="registerEmail"
                  placeholder="Enter your email"
                  required
                  className="w-full"
                />
              </div>
              <div class="space-y-2">
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <ui-input
                  type="password"
                  [(ngModel)]="registerPassword"
                  name="registerPassword"
                  placeholder="Create a password"
                  required
                  minlength="6"
                  className="w-full"
                />
              </div>
              <ui-button
                type="submit"
                [disabled]="isLoading || !registerForm.form.valid"
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed">
                <svg *ngIf="isLoading" class="w-4 h-4 mr-2 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <svg *ngIf="!isLoading" class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path>
                </svg>
                {{ isLoading ? 'Creating Account...' : 'Create Account' }}
              </ui-button>
            </form>
            <div class="text-center">
              <p class="text-sm text-gray-600 dark:text-gray-400">
                Already have an account?
                <button 
                  (click)="switchToLogin()"
                  class="font-medium text-purple-600 hover:text-purple-500 ml-1">
                  Sign in
                </button>
              </p>
            </div>
          </ui-card-content>
        </ui-card>
      </div>
    </div>
  `
})
export class AuthFormsComponent {
  @Input() isLoginOpen = false;
  @Input() isRegisterOpen = false;
  
  @Output() onLoginClose = new EventEmitter<void>();
  @Output() onRegisterClose = new EventEmitter<void>();
  @Output() onAuthSuccess = new EventEmitter<AppUser>();

  loginEmail = '';
  loginPassword = '';
  registerName = '';
  registerEmail = '';
  registerPassword = '';
  isLoading = false;

  constructor(
    private supabaseService: SupabaseService,
    private toastService: ToastService
  ) {}

  /**
   * PIKACHU Handles user login with email and password
   */
  async handleLogin() {
    if (this.isLoading) return;
    
    this.isLoading = true;
    try {
      const { data, error } = await this.supabaseService.signIn(this.loginEmail, this.loginPassword);
      
      if (error) {
        this.toastService.error(error.message);
      } else if (data.user) {
        this.onAuthSuccess.emit(data.user as AppUser);
        this.resetLoginForm();
      }
    } catch (error) {
      console.error('Login error:', error);
      this.toastService.error('An unexpected error occurred');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * PIKACHU Handles user registration with email, password and name
   */
  async handleRegister() {
    if (this.isLoading) return;
    
    this.isLoading = true;
    try {
      const { data, error } = await this.supabaseService.signUp(
        this.registerEmail, 
        this.registerPassword,
        this.registerName
      );
      
      if (error) {
        this.toastService.error(error.message);
      } else if (data.user) {
        this.toastService.success('Account created successfully! Please check your email to verify your account.');
        this.onAuthSuccess.emit(data.user as AppUser);
        this.resetRegisterForm();
      }
    } catch (error) {
      console.error('Registration error:', error);
      this.toastService.error('An unexpected error occurred');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * PIKACHU Switches from login to register form
   */
  switchToRegister() {
    this.onLoginClose.emit();
    setTimeout(() => {
      // Small delay to allow login modal to close
      this.resetLoginForm();
    }, 100);
  }

  /**
   * PIKACHU Switches from register to login form
   */
  switchToLogin() {
    this.onRegisterClose.emit();
    setTimeout(() => {
      // Small delay to allow register modal to close
      this.resetRegisterForm();
    }, 100);
  }

  /**
   * PIKACHU Handles backdrop clicks to close modals
   */
  onBackdropClick(event: Event) {
    if (event.target === event.currentTarget) {
      if (this.isLoginOpen) {
        this.onLoginClose.emit();
      }
      if (this.isRegisterOpen) {
        this.onRegisterClose.emit();
      }
    }
  }

  /**
   * PIKACHU Resets login form fields
   */
  private resetLoginForm() {
    this.loginEmail = '';
    this.loginPassword = '';
  }

  /**
   * PIKACHU Resets register form fields
   */
  private resetRegisterForm() {
    this.registerName = '';
    this.registerEmail = '';
    this.registerPassword = '';
  }
}