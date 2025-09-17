import { Component, Input, OnInit, OnDestroy, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../lib/ui/button.component';
import { CardComponent, CardContentComponent, CardHeaderComponent, CardTitleComponent } from '../../lib/ui/card.component';
import { SelectComponent, SelectOptionComponent } from '../../lib/ui/select.component';

@Component({
  selector: 'app-voice-guidance',
  standalone: true,
  imports: [
    CommonModule,
    ButtonComponent,
    CardComponent,
    CardContentComponent,
    CardHeaderComponent,
    CardTitleComponent,
    SelectComponent,
    SelectOptionComponent
  ],
  template: `
    <ui-card className="bg-gradient-to-br from-green-600/10 to-emerald-600/10 border-green-600/20 backdrop-blur-sm">
      <ui-card-header>
        <ui-card-title className="flex items-center gap-2 text-white">
          <span class="text-2xl">🔊</span>
          Voice Guidance
        </ui-card-title>
      </ui-card-header>
      
      <ui-card-content className="space-y-6">
        <!-- Voice Controls -->
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-3">
            <ui-button
              (click)="toggleVoice()"
              [variant]="isEnabled ? 'default' : 'outline'"
              size="sm"
              className="flex items-center gap-2"
            >
              <span class="text-lg">{{ isEnabled ? '🔊' : '🔇' }}</span>
              {{ isEnabled ? 'Enabled' : 'Disabled' }}
            </ui-button>
            
            <ui-button
              *ngIf="isEnabled && currentInstruction"
              (click)="togglePlayback()"
              variant="outline"
              size="sm"
              className="flex items-center gap-2"
            >
              <span class="text-lg">{{ isPlaying ? '⏸️' : '▶️' }}</span>
              {{ isPlaying ? 'Pause' : 'Play' }}
            </ui-button>
          </div>
          
          <div class="flex items-center gap-2">
            <div [class]="getStatusIndicatorClass()"></div>
            <span class="text-sm text-gray-400">{{ getStatusText() }}</span>
          </div>
        </div>

        <!-- Current Instruction -->
        <div *ngIf="currentInstruction" class="bg-white/5 rounded-lg p-4 border border-white/10">
          <div class="flex items-start gap-3">
            <div class="w-8 h-8 bg-green-600/20 rounded-lg flex items-center justify-center flex-shrink-0">
              <span class="text-sm">💬</span>
            </div>
            <div class="flex-1">
              <div class="text-xs text-green-400 mb-1">CURRENT INSTRUCTION</div>
              <div class="text-white font-medium leading-relaxed">{{ currentInstruction }}</div>
              <div class="text-xs text-gray-400 mt-2">
                {{ isPlaying ? 'Speaking...' : 'Ready to speak' }}
              </div>
            </div>
          </div>
        </div>

        <!-- Voice Settings -->
        <div class="bg-white/5 rounded-lg p-4 border border-white/10 space-y-4">
          <h3 class="font-medium text-white flex items-center gap-2">
            <span>⚙️</span>
            Voice Settings
          </h3>
          
          <!-- Voice Selection -->
          <div>
            <label class="block text-sm text-gray-400 mb-2">Voice</label>
            <ui-select
              [value]="selectedVoice"
              (valueChange)="onVoiceChange($event)"
              placeholder="Select a voice"
              className="bg-white/5 border-white/20 text-white"
            >
              <ui-select-option *ngFor="let voice of availableVoices" [value]="voice.name">
                {{ voice.name }} ({{ voice.lang }})
              </ui-select-option>
            </ui-select>
          </div>

          <!-- Speech Rate -->
          <div>
            <label class="block text-sm text-gray-400 mb-2">
              Speech Rate: {{ speechRate }}x
            </label>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              [value]="speechRate"
              (input)="onRateChange($event)"
              class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
            />
            <div class="flex justify-between text-xs text-gray-500 mt-1">
              <span>0.5x</span>
              <span>Normal</span>
              <span>2x</span>
            </div>
          </div>

          <!-- Volume -->
          <div>
            <label class="block text-sm text-gray-400 mb-2">
              Volume: {{ Math.round(volume * 100) }}%
            </label>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              [value]="volume"
              (input)="onVolumeChange($event)"
              class="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
            />
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="grid grid-cols-2 gap-3">
          <ui-button
            (click)="repeatInstruction()"
            variant="outline"
            size="sm"
            [disabled]="!currentInstruction"
            className="flex items-center gap-2 border-white/20 text-white hover:bg-white/10"
          >
            <span>🔄</span>
            Repeat
          </ui-button>
          
          <ui-button
            (click)="testVoice()"
            variant="outline"
            size="sm"
            className="flex items-center gap-2 border-white/20 text-white hover:bg-white/10"
          >
            <span>🧪</span>
            Test
          </ui-button>
        </div>

        <!-- Statistics -->
        <div class="bg-gradient-to-r from-green-600/10 to-blue-600/10 rounded-lg p-4 border border-green-600/20">
          <h4 class="text-sm font-medium text-white mb-3 flex items-center gap-2">
            <span>📊</span>
            Session Stats
          </h4>
          
          <div class="grid grid-cols-3 gap-4 text-xs">
            <div class="text-center">
              <div class="text-lg font-bold text-green-400">{{ instructionsSpoken }}</div>
              <div class="text-gray-400">Instructions</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-bold text-blue-400">{{ Math.round(totalSpeechTime) }}s</div>
              <div class="text-gray-400">Speech Time</div>
            </div>
            <div class="text-center">
              <div class="text-lg font-bold text-purple-400">{{ Math.round(averageInstructionLength) }}</div>
              <div class="text-gray-400">Avg Length</div>
            </div>
          </div>
        </div>
      </ui-card-content>
    </ui-card>
  `,
  styles: [`
    .slider::-webkit-slider-thumb {
      appearance: none;
      height: 16px;
      width: 16px;
      border-radius: 50%;
      background: #10b981;
      cursor: pointer;
      border: 2px solid #065f46;
    }

    .slider::-moz-range-thumb {
      height: 16px;
      width: 16px;
      border-radius: 50%;
      background: #10b981;
      cursor: pointer;
      border: 2px solid #065f46;
    }
  `]
})
export class VoiceGuidanceComponent implements OnInit, OnDestroy, OnChanges {
  @Input() isActive = false;
  @Input() currentInstruction = '';

  isEnabled = true;
  isPlaying = false;
  selectedVoice = '';
  availableVoices: SpeechSynthesisVoice[] = [];
  speechRate = 1.0;
  volume = 1.0;

  // Statistics
  instructionsSpoken = 0;
  totalSpeechTime = 0;
  averageInstructionLength = 0;

  private currentUtterance?: SpeechSynthesisUtterance;
  private speechStartTime = 0;
  
  // Expose Math for template
  Math = Math;

  ngOnInit() {
    this.loadVoices();
    if ('speechSynthesis' in window) {
      speechSynthesis.addEventListener('voiceschanged', () => this.loadVoices());
    }
  }

  ngOnDestroy() {
    this.stopSpeaking();
    if ('speechSynthesis' in window) {
      speechSynthesis.removeEventListener('voiceschanged', () => this.loadVoices());
    }
  }

  ngOnChanges() {
    if (this.isActive && this.isEnabled && this.currentInstruction) {
      this.speakInstruction(this.currentInstruction);
    }
  }

  private loadVoices() {
    if ('speechSynthesis' in window) {
      this.availableVoices = speechSynthesis.getVoices();
      
      // Auto-select English voice
      const preferredVoice = this.availableVoices.find(voice => 
        voice.lang.startsWith("en")
      ) || this.availableVoices[0];
      
      if (preferredVoice && !this.selectedVoice) {
        this.selectedVoice = preferredVoice.name;
      }
    }
  }

  speakInstruction(text: string) {
    if (!this.isEnabled || !('speechSynthesis' in window)) return;

    this.stopSpeaking();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set voice
    const voice = this.availableVoices.find(v => v.name === this.selectedVoice);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.rate = this.speechRate;
    utterance.volume = this.volume;

    utterance.onstart = () => {
      this.isPlaying = true;
      this.speechStartTime = Date.now();
    };

    utterance.onend = () => {
      this.isPlaying = false;
      const speechDuration = (Date.now() - this.speechStartTime) / 1000;
      this.totalSpeechTime += speechDuration;
      this.instructionsSpoken++;
      this.averageInstructionLength = this.totalSpeechTime / this.instructionsSpoken;
    };

    utterance.onerror = () => {
      this.isPlaying = false;
    };

    this.currentUtterance = utterance;
    speechSynthesis.speak(utterance);
  }

  stopSpeaking() {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      this.isPlaying = false;
    }
  }

  toggleVoice() {
    this.isEnabled = !this.isEnabled;
    if (!this.isEnabled) {
      this.stopSpeaking();
    }
  }

  togglePlayback() {
    if ('speechSynthesis' in window) {
      if (this.isPlaying) {
        speechSynthesis.pause();
        this.isPlaying = false;
      } else if (speechSynthesis.paused) {
        speechSynthesis.resume();
        this.isPlaying = true;
      } else if (this.currentInstruction) {
        this.speakInstruction(this.currentInstruction);
      }
    }
  }

  repeatInstruction() {
    if (this.currentInstruction) {
      this.speakInstruction(this.currentInstruction);
    }
  }

  testVoice() {
    const testMessage = "Hello! This is a test of the voice guidance system. You can adjust the voice, speed, and volume settings to customize your experience.";
    this.speakInstruction(testMessage);
  }

  onVoiceChange(voiceName: string) {
    this.selectedVoice = voiceName;
  }

  onRateChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.speechRate = parseFloat(target.value);
  }

  onVolumeChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.volume = parseFloat(target.value);
  }

  getStatusIndicatorClass(): string {
    const baseClass = 'w-2 h-2 rounded-full';
    if (!this.isEnabled) return `${baseClass} bg-gray-500`;
    if (this.isPlaying) return `${baseClass} bg-green-500 animate-pulse`;
    return `${baseClass} bg-blue-500`;
  }

  getStatusText(): string {
    if (!this.isEnabled) return 'Disabled';
    if (this.isPlaying) return 'Speaking';
    return 'Ready';
  }
}
