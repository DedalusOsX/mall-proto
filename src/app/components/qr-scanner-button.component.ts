import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../lib/services/toast.service';

/**
 * PIKACHU QRScannerButtonComponent - Floating action button for quick QR code scanning
 * Features modern design with Heroicons and smooth animations
 */
@Component({
  selector: 'app-qr-scanner-button',
  standalone: true,
  imports: [CommonModule],
  template: `
    <!-- Floating QR Scanner Button -->
    <div class="fixed bottom-6 right-6 z-40">
      <div class="relative group">
        <!-- Tooltip -->
        <div 
          class="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap"
          [class.opacity-100]="showTooltip"
          [class.opacity-0]="!showTooltip">
          Scan QR Code
          <div class="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
        </div>

        <!-- Main Button -->
        <button
          (click)="handleQRScan()"
          (mouseenter)="showTooltip = true"
          (mouseleave)="showTooltip = false"
          [disabled]="isScanning"
          class="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center group-hover:rotate-3 disabled:cursor-not-allowed disabled:transform-none">
          
          <!-- QR Code Icon -->
          <svg 
            *ngIf="!isScanning" 
            class="w-8 h-8 transform group-hover:scale-110 transition-transform duration-200" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24">
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h4">
            </path>
          </svg>

          <!-- Loading Spinner -->
          <svg 
            *ngIf="isScanning" 
            class="w-8 h-8 animate-spin" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24">
            <path 
              stroke-linecap="round" 
              stroke-linejoin="round" 
              stroke-width="2" 
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
            </path>
          </svg>
        </button>

        <!-- Pulse Animation Ring -->
        <div 
          class="absolute inset-0 rounded-full bg-purple-600 opacity-20 animate-ping"
          [class.animate-ping]="isScanning">
        </div>
      </div>
    </div>

    <!-- QR Scanner Modal (Placeholder) -->
    <div 
      *ngIf="showScanner" 
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div class="w-full max-w-md mx-4 bg-white dark:bg-gray-900 rounded-xl shadow-2xl overflow-hidden">
        <!-- Header -->
        <div class="p-6 border-b border-gray-200 dark:border-gray-700">
          <div class="flex justify-between items-center">
            <div class="flex items-center space-x-3">
              <div class="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <svg class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h4"></path>
                </svg>
              </div>
              <h2 class="text-xl font-bold text-gray-900 dark:text-white">QR Code Scanner</h2>
            </div>
            <button 
              (click)="closeScanner()"
              class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- Scanner Area -->
        <div class="p-6">
          <div class="aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mb-4 relative overflow-hidden">
            <!-- Scanner Frame Animation -->
            <div class="absolute inset-4 border-2 border-purple-500 rounded-lg">
              <div class="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-purple-500 rounded-tl-lg"></div>
              <div class="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-purple-500 rounded-tr-lg"></div>
              <div class="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-purple-500 rounded-bl-lg"></div>
              <div class="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-purple-500 rounded-br-lg"></div>
              
              <!-- Scanning Line Animation -->
              <div class="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent animate-pulse"></div>
            </div>

            <!-- Placeholder Camera View -->
            <div class="text-center">
              <svg class="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              <p class="text-gray-600 dark:text-gray-400 text-sm">Camera access required</p>
              <p class="text-gray-500 dark:text-gray-500 text-xs mt-1">Position QR code within the frame</p>
            </div>
          </div>

          <!-- Instructions -->
          <div class="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-4">
            <div class="flex items-start space-x-3">
              <svg class="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
              </svg>
              <div>
                <h4 class="font-medium text-blue-900 dark:text-blue-100 text-sm">How to scan</h4>
                <ul class="text-blue-800 dark:text-blue-200 text-xs mt-1 space-y-1">
                  <li>• Hold your device steady</li>
                  <li>• Align QR code within the frame</li>
                  <li>• Wait for automatic detection</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex space-x-3">
            <button 
              (click)="requestCameraPermission()"
              class="flex-1 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
              </svg>
              Enable Camera
            </button>
            <button 
              (click)="closeScanner()"
              class="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  `
})
export class QRScannerButtonComponent {
  showTooltip = false;
  isScanning = false;
  showScanner = false;

  constructor(private toastService: ToastService) {}

  /**
   * PIKACHU Handles QR code scanning initiation
   */
  async handleQRScan() {
    this.showScanner = true;
    this.showTooltip = false;
  }

  /**
   * PIKACHU Closes the QR scanner modal
   */
  closeScanner() {
    this.showScanner = false;
    this.isScanning = false;
  }

  /**
   * PIKACHU Requests camera permission for QR scanning
   */
  async requestCameraPermission() {
    this.isScanning = true;
    
    try {
      // TODO: Implement actual camera permission request and QR scanning
      // This would typically use navigator.mediaDevices.getUserMedia() and a QR library
      
      // Simulate permission request
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      this.toastService.info('QR Scanner functionality coming soon! This will enable instant location detection.');
      
    } catch (error) {
      console.error('Camera permission error:', error);
      this.toastService.error('Camera access is required for QR code scanning');
    } finally {
      this.isScanning = false;
      this.closeScanner();
    }
  }
}