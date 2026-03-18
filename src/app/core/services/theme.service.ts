import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, signal } from '@angular/core';

export type ThemeMode = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly storageKey = 'portfolio-theme';
  readonly theme = signal<ThemeMode>('dark');

  constructor(@Inject(DOCUMENT) private readonly document: Document) {
    const savedTheme = this.readSavedTheme();
    this.applyTheme(savedTheme);
  }

  toggleTheme(): void {
    const nextTheme: ThemeMode = this.theme() === 'light' ? 'dark' : 'light';
    this.applyTheme(nextTheme);
  }

  private readSavedTheme(): ThemeMode {
    const saved = localStorage.getItem(this.storageKey);
    return saved === 'light' ? 'light' : 'dark';
  }

  private applyTheme(theme: ThemeMode): void {
    this.theme.set(theme);
    if (theme === 'light') {
      this.document.documentElement.setAttribute('data-theme', 'light');
    } else {
      this.document.documentElement.removeAttribute('data-theme');
    }
    localStorage.setItem(this.storageKey, theme);
  }
}
