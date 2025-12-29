import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnboardingService } from '../../services/onboarding';
import { DataService } from '../../services/data';
import { TutorialComponent } from '../tutorial/tutorial';
import { DailyInputComponent } from '../daily-input/daily-input';
import { StatisticsComponent } from '../statistics/statistics';
import { CalendarComponent } from '../calendar/calendar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, TutorialComponent, DailyInputComponent, StatisticsComponent, CalendarComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {
  private onboardingService = inject(OnboardingService);
  private dataService = inject(DataService);

  isFirstTime = this.onboardingService.isFirstTime;
  
  today = new Date().toISOString().split('T')[0];
  
  hasEntryForToday = computed(() => this.dataService.hasEntryForDate(this.today));

  greeting = computed(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning ☀️';
    if (hour < 18) return 'Good Afternoon 🌤️';
    return 'Good Evening 🌙';
  });
}
