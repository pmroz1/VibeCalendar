import { Injectable, signal, effect } from '@angular/core';

export interface DailyEntry {
  date: string; // YYYY-MM-DD
  mood: number; // 1-5
  notes: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private readonly STORAGE_KEY = 'vibe_calendar_entries';
  
  // Signal to hold all entries
  private entriesSignal = signal<DailyEntry[]>(this.loadEntries());

  // Public read-only signal
  readonly entries = this.entriesSignal.asReadonly();

  constructor() {
    // Effect to save to localStorage whenever entries change
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.entriesSignal()));
    });
  }

  private loadEntries(): DailyEntry[] {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  addEntry(entry: DailyEntry) {
    this.entriesSignal.update(entries => {
      // Remove existing entry for the same date if any
      const filtered = entries.filter(e => e.date !== entry.date);
      return [...filtered, entry];
    });
  }

  getEntry(date: string): DailyEntry | undefined {
    return this.entriesSignal().find(e => e.date === date);
  }

  hasEntryForDate(date: string): boolean {
    return !!this.getEntry(date);
  }
}
