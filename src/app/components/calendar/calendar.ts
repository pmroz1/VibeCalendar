import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatePickerModule } from 'primeng/datepicker';
import { CardModule } from 'primeng/card';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data';
import { StatisticsComponent } from '../statistics/statistics';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule, DatePickerModule, CardModule, FormsModule, StatisticsComponent],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss'
})
export class CalendarComponent {
  private dataService = inject(DataService);
  
  selectedDate = signal<Date | null>(null);
  
  // Helper to format date as YYYY-MM-DD
  get formattedDate(): string | null {
    const d = this.selectedDate();
    if (!d) return null;
    // Adjust for timezone offset to get local YYYY-MM-DD
    const offset = d.getTimezoneOffset();
    const local = new Date(d.getTime() - (offset*60*1000));
    return local.toISOString().split('T')[0];
  }

  hasEntry(date: string): boolean {
      return this.dataService.hasEntryForDate(date);
  }
}
