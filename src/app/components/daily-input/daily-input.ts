import { Component, inject, input } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RatingModule } from 'primeng/rating';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DataService } from '../../services/data';

@Component({
  selector: 'app-daily-input',
  standalone: true,
  imports: [ReactiveFormsModule, RatingModule, TextareaModule, ButtonModule, CardModule],
  templateUrl: './daily-input.html',
  styleUrl: './daily-input.scss'
})
export class DailyInputComponent {
  private fb = inject(FormBuilder);
  private dataService = inject(DataService);
  
  date = input.required<string>();

  form = this.fb.group({
    mood: [3, Validators.required],
    notes: ['', Validators.required]
  });

  save() {
    if (this.form.valid) {
      this.dataService.addEntry({
        date: this.date(),
        mood: this.form.value.mood!,
        notes: this.form.value.notes!
      });
    }
  }
}
