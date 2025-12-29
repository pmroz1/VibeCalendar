import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OnboardingService {
  private readonly STORAGE_KEY = 'vibe_calendar_onboarding_completed';
  
  private isFirstTimeSignal = signal<boolean>(!localStorage.getItem(this.STORAGE_KEY));
  
  readonly isFirstTime = this.isFirstTimeSignal.asReadonly();

  completeOnboarding() {
    localStorage.setItem(this.STORAGE_KEY, 'true');
    this.isFirstTimeSignal.set(false);
  }
}
