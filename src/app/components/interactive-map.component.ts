import { Component, EventEmitter, Input, Output, OnInit, OnDestroy, AfterViewInit, Inject, PLATFORM_ID, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { ButtonComponent } from '../../lib/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../lib/ui/card.component';
import { ToastService } from '../../lib/services/toast.service';

declare var fabric: any;

interface StoreData {
  name: string;
  left: number;
  top: number;
  width: number;
  height: number;
  color: string;
  type: string;
  category: string;
  floor: string;
  hours: string;
  phone: string;
  website: string;
  rating: number;
  stars: string;
  status: string;
  description: string;
  icon: string;
  iconSvg?: string;
}

interface Point {
  x: number;
  y: number;
}

class Node {
  x: number;
  y: number;
  g: number = 0;
  h: number = 0;
  f: number = 0;
  isObstacle: boolean = false;
  parent: Node | null = null;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
}

/**
 * PIKACHU InteractiveMapComponent - Fullscreen mall navigation with A* pathfinding
 * Features fabric.js canvas, store information, and turn-by-turn navigation
 */
@Component({
  selector: 'app-interactive-map',
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    ButtonComponent, 
    CardComponent,
    CardContentComponent,
    CardHeaderComponent,
    CardTitleComponent
  ],
  template: `
    <div *ngIf="isOpen" class="fixed flex flex-col inset-0 z-50 bg-white dark:bg-gray-900">
      <!-- Header -->
      <div class="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 shadow-lg">
        <div class="flex justify-between items-center max-w-7xl mx-auto">
          <div class="flex items-center space-x-3">
            <div class="p-2 bg-white/20 rounded-lg">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
              </svg>
            </div>
            <div>
              <h1 class="text-2xl font-bold">Mall Navigator Pro</h1>
              <p class="text-white/80 text-sm">Click on the map to set your start and end points</p>
            </div>
          </div>
          <button 
            (click)="onClose.emit()"
            class="p-2 hover:bg-white/20 rounded-full transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Controls -->
      <div class="bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
        <div class="max-w-7xl mx-auto flex flex-wrap gap-4 items-center">
          <!-- Pathfinding Mode Toggle -->
          <ui-button 
            (click)="togglePathfindingMode()"
            [className]="isPathfindingMode ? 'bg-green-600 hover:bg-green-700' : 'bg-purple-600 hover:bg-purple-700'">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
            </svg>
            {{ isPathfindingMode ? 'Exit Pathfinding' : 'Start Pathfinding' }}
          </ui-button>

          <!-- Pathfinding Controls (only show when in pathfinding mode) -->
          <div *ngIf="isPathfindingMode" class="flex gap-2">
            <ui-button 
              (click)="setStartPointMode()"
              [className]="isSettingStart ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-600 hover:bg-gray-700'"
              size="sm">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
              </svg>
              Set Start
            </ui-button>
            
            <ui-button 
              (click)="setEndPointMode()"
              [className]="!isSettingStart ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-600 hover:bg-gray-700'"
              size="sm">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"></path>
              </svg>
              Set End
            </ui-button>
          </div>
          
          <ui-button 
            (click)="clearPath()"
            variant="outline"
            className="border-gray-300 dark:border-gray-600">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
            </svg>
            Clear Path
          </ui-button>
          
          <ui-button 
            variant="outline"
            (click)="resetAll()"
            className="border-gray-300 dark:border-gray-600">
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
            </svg>
            Reset All
          </ui-button>

          <div class="flex-1 min-w-64">
            <div class="flex items-center space-x-2 bg-white dark:bg-gray-700 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600">
              <div class="flex items-center space-x-2">
                <div 
                  class="w-3 h-3 rounded-full"
                  [class.bg-green-500]="isPathfindingMode && isSettingStart"
                  [class.bg-red-500]="isPathfindingMode && !isSettingStart"
                  [class.bg-blue-500]="!isPathfindingMode"
                  [class.animate-pulse]="isPathfindingMode">
                </div>
                <span class="text-sm font-medium text-gray-700 dark:text-gray-300" id="status">
                  {{ statusMessage }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Canvas Container -->
      <div class="flex-1 overflow-hidden bg-gray-100 dark:bg-gray-900 p-4">
        <div class="h-full w-full bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 flex items-center justify-center">
          <canvas 
            id="mallCanvas" 
            class="rounded-xl max-w-full max-h-full"
            #canvasRef>
          </canvas>
        </div>
      </div>

      <!-- Legend -->
      <div class="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4">
        <div class="max-w-7xl mx-auto">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            Map Legend
          </h3>
          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div class="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="w-6 h-6 rounded border-2 border-gray-300" style="background: #FFE4B5;"></div>
              <div class="text-sm">
                <div class="font-medium text-gray-900 dark:text-white">Retail Stores</div>
                <div class="text-gray-500 dark:text-gray-400">Click to navigate</div>
              </div>
            </div>
            <div class="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="w-6 h-6 rounded border-2 border-gray-300" style="background: #98FB98;"></div>
              <div class="text-sm">
                <div class="font-medium text-gray-900 dark:text-white">Food Court</div>
                <div class="text-gray-500 dark:text-gray-400">Dining area</div>
              </div>
            </div>
            <div class="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="w-6 h-6 rounded border-2 border-gray-300" style="background: #87CEEB;"></div>
              <div class="text-sm">
                <div class="font-medium text-gray-900 dark:text-white">Department Stores</div>
                <div class="text-gray-500 dark:text-gray-400">Large stores</div>
              </div>
            </div>
            <div class="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="w-6 h-6 rounded border-2 border-gray-300" style="background: #DDA0DD;"></div>
              <div class="text-sm">
                <div class="font-medium text-gray-900 dark:text-white">Services</div>
                <div class="text-gray-500 dark:text-gray-400">Restrooms, Info</div>
              </div>
            </div>
            <div class="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="w-6 h-6 rounded border-2 border-gray-300" style="background: #F0F0F0;"></div>
              <div class="text-sm">
                <div class="font-medium text-gray-900 dark:text-white">Walkways</div>
                <div class="text-gray-500 dark:text-gray-400">Corridors</div>
              </div>
            </div>
            <div class="flex items-center space-x-3 p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <div class="w-6 h-6 rounded border-2 border-gray-300" style="background: #FFD700;"></div>
              <div class="text-sm">
                <div class="font-medium text-gray-900 dark:text-white">Entrances</div>
                <div class="text-gray-500 dark:text-gray-400">Mall entrances</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Store Info Modal -->
    <div 
      *ngIf="showStoreModal" 
      class="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      (click)="closeStoreModal()">
      <div class="w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto" (click)="$event.stopPropagation()">
        <ui-card className="bg-white dark:bg-gray-900 shadow-2xl">
          <ui-card-header className="border-b border-gray-200 dark:border-gray-700">
            <div class="flex justify-between items-center">
              <div class="flex items-center space-x-3">
                <div class="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <div [innerHTML]="getSanitizedSvg(selectedStore?.iconSvg)" class="text-purple-600 dark:text-purple-400"></div>
                </div>
                <ui-card-title className="text-2xl font-bold text-gray-900 dark:text-white">
                  {{ selectedStore?.name }}
                </ui-card-title>
              </div>
              <button 
                (click)="closeStoreModal()"
                class="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <svg class="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
            </div>
          </ui-card-header>
          
          <ui-card-content className="p-6 space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Store Information -->
              <div class="space-y-4">
                <div class="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border-l-4 border-purple-600">
                  <div class="space-y-3">
                    <div class="flex justify-between">
                      <span class="font-medium text-gray-700 dark:text-gray-300">Type:</span>
                      <span class="text-gray-900 dark:text-white">{{ selectedStore?.type }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="font-medium text-gray-700 dark:text-gray-300">Category:</span>
                      <span class="text-gray-900 dark:text-white">{{ selectedStore?.category }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="font-medium text-gray-700 dark:text-gray-300">Floor:</span>
                      <span class="text-gray-900 dark:text-white">{{ selectedStore?.floor }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="font-medium text-gray-700 dark:text-gray-300">Hours:</span>
                      <span class="text-gray-900 dark:text-white">{{ selectedStore?.hours }}</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Contact & Rating -->
              <div class="space-y-4">
                <div class="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg border-l-4 border-blue-600">
                  <div class="space-y-3">
                    <div class="flex justify-between">
                      <span class="font-medium text-gray-700 dark:text-gray-300">Phone:</span>
                      <span class="text-gray-900 dark:text-white">{{ selectedStore?.phone }}</span>
                    </div>
                    <div class="flex justify-between">
                      <span class="font-medium text-gray-700 dark:text-gray-300">Website:</span>
                      <span class="text-gray-900 dark:text-white text-sm">{{ selectedStore?.website }}</span>
                    </div>
                    <div class="flex justify-between items-center">
                      <span class="font-medium text-gray-700 dark:text-gray-300">Rating:</span>
                      <div class="flex items-center space-x-2">
                        <span class="text-yellow-500 text-lg">{{ selectedStore?.stars }}</span>
                        <span class="text-gray-900 dark:text-white">{{ selectedStore?.rating }}/5</span>
                      </div>
                    </div>
                    <div class="flex justify-between">
                      <span class="font-medium text-gray-700 dark:text-gray-300">Status:</span>
                      <span 
                        class="px-2 py-1 rounded-full text-xs font-medium"
                        [class.bg-green-100]="selectedStore?.status === 'Open'"
                        [class.text-green-800]="selectedStore?.status === 'Open'"
                        [class.bg-red-100]="selectedStore?.status !== 'Open'"
                        [class.text-red-800]="selectedStore?.status !== 'Open'">
                        {{ selectedStore?.status }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Description -->
            <div class="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <div class="flex items-start space-x-3">
                <svg class="w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <div>
                  <h4 class="font-medium text-gray-900 dark:text-white mb-2">Description</h4>
                  <p class="text-gray-700 dark:text-gray-300">{{ selectedStore?.description }}</p>
                </div>
              </div>
            </div>


            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
              <ui-button 
                (click)="navigateToStore()"
                [disabled]="!startPoint"
                className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed">
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"></path>
                </svg>
                {{ startPoint ? 'Navigate Here' : 'Set Start Point First' }}
              </ui-button>
              <ui-button 
                variant="outline"
                (click)="closeStoreModal()"
                className="flex-1 border-gray-300 dark:border-gray-600">
                Close
              </ui-button>
            </div>
          </ui-card-content>
        </ui-card>
      </div>
    </div>
  `
})
export class InteractiveMapComponent implements OnInit, AfterViewInit, OnDestroy, OnChanges {
  @Input() isOpen = false;
  @Output() onClose = new EventEmitter<void>();
  @Output() onStoreSelected = new EventEmitter<StoreData>();
  @Output() onNavigationStarted = new EventEmitter<{store: StoreData, path: Point[]}>();

  canvas: any;
  isSettingStart = true;
  isPathfindingMode = false;
  startPoint: Point | null = null;
  endPoint: Point | null = null;
  pathLine: any = null;
  startMarker: any = null;
  endMarker: any = null;
  stores: any[] = [];
  globalStoreData: StoreData[] = [];
  statusMessage = 'Click on stores to view information and navigate.';
  showStoreModal = false;
  selectedStore: StoreData | null = null;
  currentNavigationPath: Point[] = [];

  private readonly GRID_SIZE = 20;
  private GRID_WIDTH = 0;
  private GRID_HEIGHT = 0;
  private grid: Node[][] = [];

  constructor(
    private toastService: ToastService,
    private sanitizer: DomSanitizer,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    // Only initialize in browser environment
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    // Load fabric.js if not already loaded
    if (typeof fabric === 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.0/fabric.min.js';
      script.onload = () => {
        setTimeout(() => this.initializeCanvas(), 100);
      };
      document.head.appendChild(script);
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['isOpen'] && changes['isOpen'].currentValue && !changes['isOpen'].previousValue) {
      // Modal just opened, initialize canvas
      setTimeout(() => {
        if (typeof fabric !== 'undefined') {
          this.initializeCanvas();
        }
      }, 200);
    }
  }

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    
    if (typeof fabric !== 'undefined' && this.isOpen) {
      setTimeout(() => this.initializeCanvas(), 100);
    }
  }

  ngOnDestroy() {
    if (this.canvas) {
      this.canvas.dispose();
    }
  }

  /**
   * PIKACHU Initializes the fabric.js canvas and sets up the mall layout
   */
  private initializeCanvas() {
    if (!this.isOpen || !isPlatformBrowser(this.platformId)) return;

    const canvasElement = document.getElementById('mallCanvas') as HTMLCanvasElement;
    if (!canvasElement) {
      setTimeout(() => this.initializeCanvas(), 100);
      return;
    }

    // Calculate canvas size based on available space
    const container = canvasElement.parentElement;
    if (!container) {
      setTimeout(() => this.initializeCanvas(), 100);
      return;
    }

    // Get container dimensions and account for padding/margins
    const containerRect = container.getBoundingClientRect();
    const canvasWidth = Math.max(800, containerRect.width - 32); // Min 800px, subtract padding
    const canvasHeight = Math.max(500, containerRect.height - 32); // Min 500px, subtract padding

    this.canvas = new fabric.Canvas('mallCanvas', {
      width: canvasWidth,
      height: canvasHeight,
      backgroundColor: '#FFFFFF'
    });

    this.GRID_WIDTH = this.canvas.width / this.GRID_SIZE;
    this.GRID_HEIGHT = this.canvas.height / this.GRID_SIZE;

    this.createMallLayout();
    this.setupCanvasEvents();
  }

  /**
   * PIKACHU Creates the complete mall layout with stores, walkways, and grid
   */
  private createMallLayout() {
    this.initializeGrid();
    this.createStoreData();
    this.createWalkways();
    this.createStores();
    this.updateObstacleGrid();
  }

  /**
   * PIKACHU Initializes the pathfinding grid
   */
  private initializeGrid() {
    this.grid = [];
    for (let i = 0; i < this.GRID_WIDTH; i++) {
      this.grid[i] = [];
      for (let j = 0; j < this.GRID_HEIGHT; j++) {
        this.grid[i][j] = new Node(i, j);
      }
    }
  }

  /**
   * PIKACHU Creates store data with comprehensive information
   */
  private createStoreData() {
    // Scale factor based on canvas size (original design was 1100x700)
    const scaleX = this.canvas.width / 1100;
    const scaleY = this.canvas.height / 700;

    this.globalStoreData = [
      { 
        name: 'Apple Store', 
        left: Math.round(50 * scaleX), 
        top: Math.round(50 * scaleY), 
        width: Math.round(250 * scaleX), 
        height: Math.round(150 * scaleY), 
        color: '#87CEEB',
        type: 'Electronics Store', category: 'Technology', floor: 'Ground Floor',
        hours: '10:00 AM - 10:00 PM', phone: '(555) 123-4567', website: 'www.apple.com',
        rating: 4.9, stars: '★★★★★', status: 'Open',
        description: 'Discover the latest Apple products including iPhone, iPad, Mac, and accessories.',
        icon: '🍎',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>'
      },
      { 
        name: 'Fashion Hub', 
        left: Math.round(425 * scaleX), 
        top: Math.round(50 * scaleY), 
        width: Math.round(250 * scaleX), 
        height: Math.round(150 * scaleY), 
        color: '#FFE4B5',
        type: 'Fashion Store', category: 'Clothing', floor: 'Ground Floor',
        hours: '10:00 AM - 9:00 PM', phone: '(555) 234-5678', website: 'www.fashionhub.com',
        rating: 4.6, stars: '★★★★☆', status: 'Open',
        description: 'Trendy fashion for men and women. Latest collections from top designers.',
        icon: '👗',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>'
      },
      { 
        name: 'Electronics Plus', 
        left: Math.round(750 * scaleX), 
        top: Math.round(50 * scaleY), 
        width: Math.round(250 * scaleX), 
        height: Math.round(150 * scaleY), 
        color: '#87CEEB',
        type: 'Electronics Store', category: 'Technology', floor: 'Ground Floor',
        hours: '10:00 AM - 10:00 PM', phone: '(555) 345-6789', website: 'www.electronicsplus.com',
        rating: 4.4, stars: '★★★★☆', status: 'Open',
        description: 'Complete electronics store with TVs, computers, gaming, and home appliances.',
        icon: '📱',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>'
      },
      { 
        name: 'Cafe Corner', 
        left: Math.round(50 * scaleX), 
        top: Math.round(250 * scaleY), 
        width: Math.round(150 * scaleX), 
        height: Math.round(200 * scaleY), 
        color: '#98FB98',
        type: 'Restaurant', category: 'Food & Beverage', floor: 'Ground Floor',
        hours: '7:00 AM - 11:00 PM', phone: '(555) 456-7890', website: 'www.cafecorner.com',
        rating: 4.7, stars: '★★★★☆', status: 'Open',
        description: 'Cozy cafe serving premium coffee, pastries, and light meals.',
        icon: '☕',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 11a7 7 0 0114 0v4a1 1 0 01-1 1H6a1 1 0 01-1-1v-4z"></path></svg>'
      },
      { 
        name: 'Restrooms', 
        left: Math.round(250 * scaleX), 
        top: Math.round(250 * scaleY), 
        width: Math.round(100 * scaleX), 
        height: Math.round(100 * scaleY), 
        color: '#DDA0DD',
        type: 'Facility', category: 'Services', floor: 'Ground Floor',
        hours: '24/7', phone: 'N/A', website: 'N/A',
        rating: 4.2, stars: '★★★★☆', status: 'Open',
        description: 'Clean and accessible restroom facilities for mall visitors.',
        icon: '🚻',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>'
      },
      { 
        name: 'Information Desk', 
        left: Math.round(750 * scaleX), 
        top: Math.round(250 * scaleY), 
        width: Math.round(100 * scaleX), 
        height: Math.round(100 * scaleY), 
        color: '#DDA0DD',
        type: 'Service Desk', category: 'Services', floor: 'Ground Floor',
        hours: '9:00 AM - 9:00 PM', phone: '(555) 567-8901', website: 'www.mallinfo.com',
        rating: 4.8, stars: '★★★★★', status: 'Open',
        description: 'Customer service desk providing mall information and assistance.',
        icon: 'ℹ️',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>'
      },
      { 
        name: 'Designer Boutique', 
        left: Math.round(900 * scaleX), 
        top: Math.round(250 * scaleY), 
        width: Math.round(150 * scaleX), 
        height: Math.round(200 * scaleY), 
        color: '#FFE4B5',
        type: 'Fashion Store', category: 'Clothing', floor: 'Ground Floor',
        hours: '10:00 AM - 9:00 PM', phone: '(555) 678-9012', website: 'www.boutique.com',
        rating: 4.5, stars: '★★★★☆', status: 'Open',
        description: 'Exclusive boutique featuring designer clothing and accessories.',
        icon: '💎',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>'
      },
      { 
        name: 'Food Court', 
        left: Math.round(50 * scaleX), 
        top: Math.round(500 * scaleY), 
        width: Math.round(300 * scaleX), 
        height: Math.round(150 * scaleY), 
        color: '#98FB98',
        type: 'Dining Area', category: 'Food & Beverage', floor: 'Ground Floor',
        hours: '10:00 AM - 10:00 PM', phone: '(555) 789-0123', website: 'www.foodcourt.com',
        rating: 4.3, stars: '★★★★☆', status: 'Open',
        description: 'Diverse dining options with various cuisines and quick service restaurants.',
        icon: '🍽️',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 11a7 7 0 0114 0v4a1 1 0 01-1 1H6a1 1 0 01-1-1v-4zM5 11V9a2 2 0 012-2h10a2 2 0 012 2v2"></path></svg>'
      },
      { 
        name: 'Cinema Complex', 
        left: Math.round(400 * scaleX), 
        top: Math.round(500 * scaleY), 
        width: Math.round(300 * scaleX), 
        height: Math.round(150 * scaleY), 
        color: '#87CEEB',
        type: 'Entertainment', category: 'Entertainment', floor: 'Ground Floor',
        hours: '12:00 PM - 11:00 PM', phone: '(555) 890-1234', website: 'www.cinema.com',
        rating: 4.6, stars: '★★★★☆', status: 'Open',
        description: 'State-of-the-art movie theater with the latest films and comfortable seating.',
        icon: '🎬',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 4V2a1 1 0 011-1h8a1 1 0 011 1v2m-9 3v10a2 2 0 002 2h6a2 2 0 002-2V7M7 7h10M9 11h6m-6 4h6"></path></svg>'
      },
      { 
        name: 'Gaming Zone', 
        left: Math.round(750 * scaleX), 
        top: Math.round(500 * scaleY), 
        width: Math.round(300 * scaleX), 
        height: Math.round(150 * scaleY), 
        color: '#FFE4B5',
        type: 'Entertainment', category: 'Gaming', floor: 'Ground Floor',
        hours: '10:00 AM - 12:00 AM', phone: '(555) 901-2345', website: 'www.gamingzone.com',
        rating: 4.7, stars: '★★★★☆', status: 'Open',
        description: 'Ultimate gaming experience with latest consoles, VR, and arcade games.',
        icon: '🎮',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.5a2.5 2.5 0 015 0H17M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>'
      },
      { 
        name: 'Main Entrance', 
        left: Math.round(0 * scaleX), 
        top: Math.round(300 * scaleY), 
        width: Math.round(50 * scaleX), 
        height: Math.round(100 * scaleY), 
        color: '#FFD700',
        type: 'Entrance', category: 'Access', floor: 'Ground Floor',
        hours: '24/7', phone: 'N/A', website: 'N/A',
        rating: 4.5, stars: '★★★★☆', status: 'Open',
        description: 'Main entrance to the mall with parking access and security.',
        icon: '🚪',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>'
      },
      { 
        name: 'Side Entrance', 
        left: Math.round((this.canvas.width - 50) * scaleX), 
        top: Math.round(300 * scaleY), 
        width: Math.round(50 * scaleX), 
        height: Math.round(100 * scaleY), 
        color: '#FFD700',
        type: 'Entrance', category: 'Access', floor: 'Ground Floor',
        hours: '24/7', phone: 'N/A', website: 'N/A',
        rating: 4.5, stars: '★★★★☆', status: 'Open',
        description: 'Secondary entrance to the mall with direct street access.',
        icon: '🚪',
        iconSvg: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>'
      }
    ];
  }

  /**
   * PIKACHU Creates walkway areas on the canvas
   */
  private createWalkways() {
    // Scale factor based on canvas size (original design was 1100x700)
    const scaleX = this.canvas.width / 1100;
    const scaleY = this.canvas.height / 700;

    const walkways = [
      { left: 0, top: Math.round(200 * scaleY), width: this.canvas.width, height: Math.round(50 * scaleY), color: '#F0F0F0' },
      { left: 0, top: Math.round(450 * scaleY), width: this.canvas.width, height: Math.round(50 * scaleY), color: '#F0F0F0' },
      { left: Math.round(350 * scaleX), top: 0, width: Math.round(50 * scaleX), height: this.canvas.height, color: '#F0F0F0' },
      { left: Math.round(700 * scaleX), top: 0, width: Math.round(50 * scaleX), height: this.canvas.height, color: '#F0F0F0' },
      { left: Math.round(200 * scaleX), top: Math.round(250 * scaleY), width: Math.round(60 * scaleX), height: Math.round(200 * scaleY), color: '#F0F0F0' },
      { left: Math.round(840 * scaleX), top: Math.round(250 * scaleY), width: Math.round(60 * scaleX), height: Math.round(200 * scaleY), color: '#F0F0F0' }
    ];

    // walkways.forEach(walkway => {
    //   const rect = new fabric.Rect({
    //     left: walkway.left, 
    //     top: walkway.top, 
    //     width: walkway.width,
    //     height: walkway.height, 
    //     fill: walkway.color, 
    //     selectable: false,
    //     evented: false, 
    //     isWalkable: true
    //   });
    //   this.canvas.add(rect);
    // });
  }

  /**
   * PIKACHU Creates store rectangles and labels on the canvas
   */
  private createStores() {
    this.stores = [];
    this.globalStoreData.forEach(store => {
      const rect = new fabric.Rect({
        left: store.left, 
        top: store.top, 
        width: store.width, 
        height: store.height,
        fill: store.color, 
        stroke: '#666', 
        strokeWidth: 2, 
        selectable: false,
        hoverCursor: 'pointer', 
        storeData: store
      });

      const text = new fabric.Text(store.name, {
        left: store.left + store.width / 2, 
        top: store.top + store.height / 2,
        fontSize: 14, 
        fontWeight: 'bold', 
        fill: '#333', 
        originX: 'center',
        originY: 'center', 
        selectable: false, 
        evented: false
      });

      this.canvas.add(rect);
      this.canvas.add(text);
      this.stores.push(rect);
    });
  }

  /**
   * PIKACHU Updates the grid to mark store areas as obstacles
   */
  private updateObstacleGrid() {
    this.stores.forEach(store => {
      const storeData = store.storeData;
      const startX = Math.floor(storeData.left / this.GRID_SIZE);
      const startY = Math.floor(storeData.top / this.GRID_SIZE);
      const endX = Math.floor((storeData.left + storeData.width) / this.GRID_SIZE);
      const endY = Math.floor((storeData.top + storeData.height) / this.GRID_SIZE);

      for (let x = startX; x <= endX; x++) {
        for (let y = startY; y <= endY; y++) {
          if (x >= 0 && x < this.GRID_WIDTH && y >= 0 && y < this.GRID_HEIGHT) {
            this.grid[x][y].isObstacle = true;
          }
        }
      }
    });
  }

  /**
   * PIKACHU Sets up canvas event listeners for interaction
   */
  private setupCanvasEvents() {
    // Store hover effects
    this.canvas.on('mouse:over', (options: any) => {
      if (options.target && options.target.storeData) {
        options.target.set('opacity', 0.8);
        this.canvas.renderAll();
      }
    });

    this.canvas.on('mouse:out', (options: any) => {
      if (options.target && options.target.storeData) {
        options.target.set('opacity', 1);
        this.canvas.renderAll();
      }
    });

    // Click handler for store selection and pathfinding
    this.canvas.on('mouse:down', (options: any) => {
      const pointer = this.canvas.getPointer(options.e);
      const point: Point = { x: pointer.x, y: pointer.y };

      // Always check for store clicks first
      const clickedStore = this.stores.find(store => {
        const storeData = store.storeData;
        return point.x >= storeData.left && 
               point.x <= storeData.left + storeData.width &&
               point.y >= storeData.top && 
               point.y <= storeData.top + storeData.height;
      });

      if (clickedStore) {
        console.log('mtav store');
        this.showStoreInfo(clickedStore.storeData);
        return;
      }

      // Only handle pathfinding if in pathfinding mode
      if (this.isPathfindingMode) {
        this.handlePathfindingClick(point);
      }
    });
  }

  /**
   * PIKACHU Handles pathfinding point setting logic
   */
  private handlePathfindingClick(point: Point) {
    if (this.isSettingStart) {
      if (this.startMarker) { 
        this.canvas.remove(this.startMarker); 
      }
      this.startPoint = point;
      this.startMarker = this.createMarker(point, true);
      this.canvas.add(this.startMarker);
      this.isSettingStart = false;
      this.statusMessage = 'Click to set end point';
    } else {
      if (this.endMarker) { 
        this.canvas.remove(this.endMarker); 
      }
      this.endPoint = point;
      this.endMarker = this.createMarker(point, false);
      this.canvas.add(this.endMarker);
      
      if (this.startPoint && this.endPoint) {
        const path = this.findPath(this.startPoint, this.endPoint);
        this.currentNavigationPath = path;
        this.drawPath(path);
        this.statusMessage = 'Path calculated! Click "Clear Path" to set new points';
      }
      this.isSettingStart = true;
    }
    this.canvas.renderAll();
  }

  /**
   * PIKACHU Creates visual markers for start and end points
   */
  private createMarker(point: Point, isStart: boolean): any {
    const color = isStart ? '#00FF00' : '#FF0000';
    const label = isStart ? 'START' : 'END';
    
    const circle = new fabric.Circle({
      left: point.x - 15, 
      top: point.y - 15, 
      radius: 15, 
      fill: color,
      stroke: '#FFFFFF', 
      strokeWidth: 3, 
      selectable: false, 
      evented: false,
      shadow: new fabric.Shadow({ 
        color: 'rgba(0,0,0,0.3)', 
        blur: 10, 
        offsetX: 2, 
        offsetY: 2 
      })
    });

    const text = new fabric.Text(label, {
      left: point.x, 
      top: point.y, 
      fontSize: 10, 
      fontWeight: 'bold', 
      fill: '#FFFFFF',
      originX: 'center', 
      originY: 'center', 
      selectable: false, 
      evented: false
    });

    return new fabric.Group([circle, text], { 
      selectable: false, 
      evented: false 
    });
  }

  /**
   * PIKACHU A* pathfinding algorithm implementation
   */
  private findPath(start: Point, end: Point): Point[] {
    let startNode = this.grid[Math.floor(start.x / this.GRID_SIZE)][Math.floor(start.y / this.GRID_SIZE)];
    let endNode = this.grid[Math.floor(end.x / this.GRID_SIZE)][Math.floor(end.y / this.GRID_SIZE)];
    
    // Find walkable points if start or end is on obstacle
    if (startNode.isObstacle) {
      const walkableStart = this.findWalkablePoint(startNode);
      if (!walkableStart) return [];
      startNode = walkableStart;
      this.startPoint = { 
        x: startNode.x * this.GRID_SIZE + this.GRID_SIZE / 2, 
        y: startNode.y * this.GRID_SIZE + this.GRID_SIZE / 2 
      };
      this.canvas.remove(this.startMarker);
      this.startMarker = this.createMarker(this.startPoint, true);
      this.canvas.add(this.startMarker);
    }

    if (endNode.isObstacle) {
      const walkableEnd = this.findWalkablePoint(endNode);
      if (!walkableEnd) return [];
      endNode = walkableEnd;
      this.endPoint = { 
        x: endNode.x * this.GRID_SIZE + this.GRID_SIZE / 2, 
        y: endNode.y * this.GRID_SIZE + this.GRID_SIZE / 2 
      };
      this.canvas.remove(this.endMarker);
      this.endMarker = this.createMarker(this.endPoint, false);
      this.canvas.add(this.endMarker);
    }

    // Reset grid for pathfinding
    for(let x = 0; x < this.GRID_WIDTH; x++) {
      for(let y = 0; y < this.GRID_HEIGHT; y++) {
        this.grid[x][y].g = 0;
        this.grid[x][y].h = 0;
        this.grid[x][y].f = 0;
        this.grid[x][y].parent = null;
      }
    }

    const openList: Node[] = [];
    const closedList: Node[] = [];
    
    openList.push(startNode);

    while (openList.length > 0) {
      // Find node with lowest f score
      let currentNode = openList[0];
      let currentIndex = 0;
      for (let i = 1; i < openList.length; i++) {
        if (openList[i].f < currentNode.f) {
          currentNode = openList[i];
          currentIndex = i;
        }
      }

      openList.splice(currentIndex, 1);
      closedList.push(currentNode);

      // Found the goal
      if (currentNode === endNode) {
        const path: Point[] = [];
        let current: Node | null = currentNode;
        while (current !== null) {
          path.push({ 
            x: current.x * this.GRID_SIZE + this.GRID_SIZE / 2, 
            y: current.y * this.GRID_SIZE + this.GRID_SIZE / 2 
          });
          current = current.parent;
        }
        return path.reverse();
      }

      // Check neighbors
      const neighbors = this.getNeighbors(currentNode);
      for (let neighbor of neighbors) {
        if (closedList.includes(neighbor) || neighbor.isObstacle) {
          continue;
        }

        const gScore = currentNode.g + 1;
        let newPath = false;

        if (!openList.includes(neighbor)) {
          newPath = true;
          openList.push(neighbor);
        } else if (gScore < neighbor.g) {
          newPath = true;
        }

        if (newPath) {
          neighbor.g = gScore;
          neighbor.h = Math.abs(neighbor.x - endNode.x) + Math.abs(neighbor.y - endNode.y);
          neighbor.f = neighbor.g + neighbor.h;
          neighbor.parent = currentNode;
        }
      }
    }

    return []; // No path found
  }

  /**
   * PIKACHU Finds the nearest walkable point using BFS
   */
  private findWalkablePoint(startNode: Node): Node | null {
    const queue: Node[] = [startNode];
    const visited = new Set<string>();
    visited.add(`${startNode.x},${startNode.y}`);

    while (queue.length > 0) {
      const currentNode = queue.shift()!;

      if (!currentNode.isObstacle) {
        return currentNode;
      }

      const neighbors = this.getNeighbors(currentNode);
      for (let neighbor of neighbors) {
        const id = `${neighbor.x},${neighbor.y}`;
        if (!visited.has(id)) {
          visited.add(id);
          queue.push(neighbor);
        }
      }
    }
    return null;
  }

  /**
   * PIKACHU Gets valid neighboring nodes for pathfinding
   */
  private getNeighbors(node: Node): Node[] {
    const neighbors: Node[] = [];
    const x = node.x;
    const y = node.y;
    const possibleMoves = [
      { dx: 0, dy: -1 }, { dx: 0, dy: 1 },
      { dx: -1, dy: 0 }, { dx: 1, dy: 0 }
    ];

    possibleMoves.forEach(move => {
      const newX = x + move.dx;
      const newY = y + move.dy;
      if (newX >= 0 && newX < this.GRID_WIDTH && newY >= 0 && newY < this.GRID_HEIGHT) {
        neighbors.push(this.grid[newX][newY]);
      }
    });

    return neighbors;
  }

  /**
   * PIKACHU Draws the calculated path on the canvas with animation
   */
  private drawPath(points: Point[]) {
    if (this.pathLine) { 
      this.canvas.remove(this.pathLine); 
    }
    
    if (points.length < 2) {
      this.statusMessage = 'No path found! Try different points.';
      this.toastService.error('No path found! Try different points.');
      return;
    }

    const simplifiedPoints = this.simplifyPath(points);
    this.pathLine = new fabric.Polyline(simplifiedPoints, {
      fill: '', 
      stroke: '#FF4444', 
      strokeWidth: 4, 
      strokeLineCap: 'round',
      strokeLineJoin: 'round', 
      strokeDashArray: [10, 5], 
      selectable: false, 
      evented: false
    });
    
    this.canvas.add(this.pathLine);
    this.animatePath();
    
    this.toastService.success(`Path found! Distance: ${points.length} steps`);
  }

  /**
   * PIKACHU Simplifies path by removing redundant points
   */
  private simplifyPath(path: Point[]): Point[] {
    if (path.length < 3) return path;
    
    const simplified = [path[0]];
    let lastDirection = { 
      dx: path[1].x - path[0].x, 
      dy: path[1].y - path[0].y 
    };
    
    for (let i = 2; i < path.length; i++) {
      const currentDirection = { 
        dx: path[i].x - path[i-1].x, 
        dy: path[i].y - path[i-1].y 
      };
      
      if (currentDirection.dx !== lastDirection.dx || currentDirection.dy !== lastDirection.dy) {
        simplified.push(path[i-1]);
        lastDirection = currentDirection;
      }
    }
    
    simplified.push(path[path.length - 1]);
    return simplified;
  }

  /**
   * PIKACHU Animates the path with moving dashes
   */
  private animatePath() {
    if (!this.pathLine) return;
    
    let offset = 0;
    const animate = () => {
      if (!this.pathLine || !this.isOpen) return;
      
      offset += 1;
      if (offset > 15) offset = 0;
      this.pathLine.set('strokeDashOffset', -offset);
      this.canvas.renderAll();
      requestAnimationFrame(animate);
    };
    animate();
  }

  /**
   * PIKACHU Shows store information modal and notifies parent component
   */
  private showStoreInfo(storeData: StoreData) {
    console.log('open store')
    this.selectedStore = storeData;
    this.showStoreModal = true;
    this.onStoreSelected.emit(storeData);
  }

  /**
   * PIKACHU Closes the store information modal
   */
  closeStoreModal() {
    console.log('close store')
    this.showStoreModal = false;
    this.selectedStore = null;
  }

  /**
   * PIKACHU Navigates to the selected store
   */
  navigateToStore() {
    if (!this.startPoint || !this.selectedStore) {
      this.toastService.error('Please set a start point first!');
      return;
    }
    
    const closestPoint = this.findClosestWalkablePointToStore(this.selectedStore);
    if (!closestPoint) {
      this.toastService.error('No walkable path found to this store!');
      this.closeStoreModal();
      return;
    }
    
    // Set the store's closest point as end point
    if (this.endMarker) { 
      this.canvas.remove(this.endMarker); 
    }
    this.endPoint = closestPoint;
    this.endMarker = this.createMarker(this.endPoint, false);
    this.canvas.add(this.endMarker);
    
    // Build path from start to end
    const path = this.findPath(this.startPoint, this.endPoint);
    this.currentNavigationPath = path;
    this.drawPath(path);
    this.statusMessage = `Path to ${this.selectedStore.name} calculated!`;
    
    // Emit navigation started event to parent (navigation dashboard)
    this.onNavigationStarted.emit({
      store: this.selectedStore,
      path: path
    });
    
    this.toastService.success(`Navigation started to ${this.selectedStore.name}!`);
    this.closeStoreModal();
    
    // Close the interactive map and return to navigation dashboard
    this.onClose.emit();
  }

  /**
   * PIKACHU Finds the closest walkable point to a store
   */
  private findClosestWalkablePointToStore(storeData: StoreData): Point | null {
    const searchRadius = 100;
    const centerX = storeData.left + storeData.width / 2;
    const centerY = storeData.top + storeData.height / 2;
    
    let closestPoint: Point | null = null;
    let bestScore = Infinity;
    const hasStartPoint = this.startPoint !== null;
    
    // Search in expanding circles around the store
    for (let radius = 5; radius <= searchRadius; radius += 5) {
      for (let angle = 0; angle < 360; angle += 15) {
        const rad = (angle * Math.PI) / 180;
        const x = centerX + Math.cos(rad) * radius;
        const y = centerY + Math.sin(rad) * radius;
        
        if (x < 0 || x >= this.canvas.width || y < 0 || y >= this.canvas.height) {
          continue;
        }
        
        const gridX = Math.floor(x / this.GRID_SIZE);
        const gridY = Math.floor(y / this.GRID_SIZE);
        
        if (gridX < 0 || gridX >= this.GRID_WIDTH || gridY < 0 || gridY >= this.GRID_HEIGHT) {
          continue;
        }
        
        if (!this.grid[gridX][gridY].isObstacle) {
          let score: number;
          
          if (hasStartPoint && this.startPoint) {
            const distanceToStore = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
            const distanceToStart = Math.sqrt((x - this.startPoint.x) ** 2 + (y - this.startPoint.y) ** 2);
            score = (distanceToStore * 0.7) + (distanceToStart * 0.3);
          } else {
            score = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
          }
          
          if (score < bestScore) {
            bestScore = score;
            closestPoint = { x: x, y: y };
          }
        }
      }
      
      if (closestPoint && !hasStartPoint) {
        break;
      }
    }
    
    return closestPoint;
  }

  /**
   * PIKACHU Clears the current path and markers
   */
  clearPath() {
    if (this.pathLine) { 
      this.canvas.remove(this.pathLine); 
      this.pathLine = null; 
    }
    if (this.startMarker) { 
      this.canvas.remove(this.startMarker); 
      this.startMarker = null; 
    }
    if (this.endMarker) { 
      this.canvas.remove(this.endMarker); 
      this.endMarker = null; 
    }
    
    this.startPoint = null; 
    this.endPoint = null; 
    this.currentNavigationPath = [];
    this.isSettingStart = true;
    this.isPathfindingMode = false;
    this.statusMessage = 'Click on stores to view information and navigate.';
    this.canvas.renderAll();
    
    this.toastService.info('Path cleared. Click on stores to navigate.');
  }

  /**
   * PIKACHU Resets the entire canvas and recreates the mall layout
   */
  resetAll() {
    this.canvas.clear();
    this.createMallLayout();
    this.startPoint = null; 
    this.endPoint = null; 
    this.currentNavigationPath = [];
    this.isSettingStart = true;
    this.isPathfindingMode = false;
    this.statusMessage = 'Click on stores to view information and navigate.';
    
    this.toastService.info('Map reset. Ready to navigate!');
  }

  /**
   * PIKACHU Gets current navigation instruction for voice guidance
   */
  getNavigationInstruction(): string {
    if (!this.selectedStore || this.currentNavigationPath.length === 0) {
      return '';
    }
    
    return `Navigate to ${this.selectedStore.name}. Path calculated with ${this.currentNavigationPath.length} waypoints.`;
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
   * PIKACHU Toggles pathfinding mode on/off
   */
  togglePathfindingMode() {
    this.isPathfindingMode = !this.isPathfindingMode;
    
    if (this.isPathfindingMode) {
      this.statusMessage = 'Pathfinding mode active. Click "Set Start" then click on the map.';
      this.isSettingStart = true;
    } else {
      this.statusMessage = 'Click on stores to view information and navigate.';
    }
    
    this.toastService.info(
      this.isPathfindingMode 
        ? 'Pathfinding mode activated. Use the buttons to set start and end points.'
        : 'Pathfinding mode disabled. Click stores to view information.'
    );
  }

  /**
   * PIKACHU Sets mode to set start point
   */
  setStartPointMode() {
    this.isSettingStart = true;
    this.statusMessage = 'Click on the map to set your start point.';
  }

  /**
   * PIKACHU Sets mode to set end point
   */
  setEndPointMode() {
    this.isSettingStart = false;
    this.statusMessage = 'Click on the map to set your destination.';
  }
}
