import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  isDarkMode = signal<boolean>(this.getInitialTheme());

  constructor() {
    effect(() => {
      const dark = this.isDarkMode();
      if (typeof document !== 'undefined') {
        document.body.classList.toggle('dark-mode', dark);
      }
      try {
        localStorage.setItem('theme', dark ? 'dark' : 'light');
      } catch {
        // Ignorar si localStorage no está disponible
      }
    });
  }

  toggleTheme() {
    this.isDarkMode.update(v => !v);
  }

  private getInitialTheme(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
    } catch {
      // Ignorar si localStorage está bloqueado
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
