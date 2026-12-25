import { Component, signal, inject } from '@angular/core';
import { WeeklyVerseService } from '../../../core/services/weekly-verse.service';

@Component({
  selector: 'app-weekly-verse',
  standalone: true,
  imports: [],
  template: `
    <article class="verse-card">
      <img
        [src]="imageSrc()"
        (error)="onImageError()"
        class="verse-bg"
        alt=""
        aria-hidden="true"
        loading="lazy"
      >
      <div class="verse-scrim" aria-hidden="true"></div>

      <div class="verse-top">
        <span class="verse-label">Versículo de la semana · {{ verse().book }}</span>
      </div>

      <div class="verse-body">
        <blockquote class="verse-text">
          “{{ verse().text }}”
        </blockquote>

        <div class="verse-footer">
          <cite class="verse-ref">— {{ verse().reference }}</cite>

          <a
            href="#"
            class="share-link"
            (click)="shareVerse($event)"
            aria-label="Compartir versículo de la semana"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="3"/>
              <circle cx="6" cy="12" r="3"/>
              <circle cx="18" cy="19" r="3"/>
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
            </svg>
            <span>{{ shareFeedback() }}</span>
          </a>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .verse-card {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: 100%;
      min-height: 420px;
      border-radius: var(--radius-xl);
      overflow: hidden;
      border: 1px solid var(--border-strong);
      background: #0c111d;
      box-shadow: var(--shadow-md);
      transition: transform var(--trans-suave), border-color var(--trans-suave), box-shadow var(--trans-suave);
    }

    .verse-card:hover {
      border-color: var(--accent-border);
      box-shadow: var(--shadow-lg);
    }

    .verse-bg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center;
      z-index: 0;
      transition: transform 700ms var(--ease-premium);
    }

    .verse-card:hover .verse-bg {
      transform: scale(1.035);
    }

    .verse-scrim {
      position: absolute;
      inset: 0;
      z-index: 1;
      background: linear-gradient(
        to top,
        rgba(7, 10, 18, 0.94) 0%,
        rgba(7, 10, 18, 0.72) 52%,
        rgba(7, 10, 18, 0.36) 100%
      );
    }

    .verse-top {
      position: relative;
      z-index: 2;
      padding: var(--space-6) var(--space-8) 0;
    }

    .verse-label {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.35rem 0.85rem;
      border-radius: var(--radius-full);
      background: rgba(7, 11, 18, 0.68);
      border: 1px solid rgba(231, 191, 110, 0.36);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      font-size: 0.72rem;
      font-weight: 600;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: #e7bf6e;
    }

    .verse-body {
      position: relative;
      z-index: 2;
      width: 100%;
      padding: var(--space-8);
    }

    .verse-text {
      font-family: var(--font-display);
      font-size: clamp(1.4rem, 2.3vw, 1.9rem);
      font-weight: 500;
      line-height: 1.35;
      color: #f4f7fb;
      margin: 0 0 var(--space-6) 0;
      letter-spacing: -0.015em;
    }

    .verse-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: var(--space-3);
      padding: 0.75rem 1rem;
      border-radius: var(--radius-md);
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.14);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

    .verse-ref {
      font-family: var(--font-sans);
      font-style: normal;
      font-size: var(--text-sm);
      font-weight: 600;
      color: rgba(244, 247, 251, 0.94);
    }

    .share-link {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      padding: 0.35rem 0.75rem;
      border-radius: var(--radius-full);
      background: rgba(56, 189, 248, 0.16);
      border: 1px solid rgba(125, 211, 252, 0.3);
      font-size: 0.76rem;
      font-weight: 600;
      color: #7dd3fc;
      text-decoration: none;
      transition: background-color var(--trans-fast), color var(--trans-fast);
    }

    .share-link:hover {
      background: rgba(56, 189, 248, 0.28);
      color: #ffffff;
    }

    @media (max-width: 640px) {
      .verse-card { min-height: 340px; }
      .verse-top { padding: var(--space-5) var(--space-6) 0; }
      .verse-body { padding: var(--space-6); }
    }
  `]
})
export class WeeklyVerseComponent {
  private verseService = inject(WeeklyVerseService);

  verse = this.verseService.currentVerse;
  imageSrc = signal<string>(this.verse().imageUrl);
  shareFeedback = signal('Compartir');

  onImageError(): void {
    if (this.imageSrc() !== 'assets/images/weekly-verse.jpg') {
      this.imageSrc.set('assets/images/weekly-verse.jpg');
    }
  }

  async shareVerse(event: Event): Promise<void> {
    event.preventDefault();
    const current = this.verse();
    const text = `“${current.text}” — ${current.reference} (IDD Plenitud de Vida)`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `Versículo de la semana · ${current.reference}`,
          text
        });
        return;
      } catch {
        // User cancelled or share unavailable
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        this.shareFeedback.set('Copiado');
        setTimeout(() => this.shareFeedback.set('Compartir'), 2200);
        return;
      } catch {
        // Ignore clipboard denial
      }
    }

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }
}
