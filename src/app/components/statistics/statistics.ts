import { Component, inject, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [CommonModule, CardModule, RatingModule, FormsModule],
  templateUrl: './statistics.html',
  styleUrl: './statistics.scss'
})
export class StatisticsComponent {
  private dataService = inject(DataService);
  
  date = input.required<string>();
  
  entry = computed(() => this.dataService.getEntry(this.date()));

  getMoodLabel(mood: number): string {
    switch (mood) {
      case 1: return 'Rough Day 😔';
      case 2: return 'Not Great 😕';
      case 3: return 'Okay 😐';
      case 4: return 'Good 🙂';
      case 5: return 'Amazing! 🤩';
      default: return '';
    }
  }

  getMoodColor(mood: number): string {
    switch (mood) {
      case 1: return '#ff3b30'; // Red
      case 2: return '#ff9500'; // Orange
      case 3: return '#ffcc00'; // Yellow
      case 4: return '#34c759'; // Green
      case 5: return '#007aff'; // Blue
      default: return '#8e8e93';
    }
  }
}
