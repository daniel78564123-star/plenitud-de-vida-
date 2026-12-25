import { Component, signal, OnInit, OnDestroy, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-preloader',
  standalone: true,
  imports: [],
  template: `
    @if (shouldRender()) {
      <div
        class="preloader-overlay"
        [class.fade-out]="isFadingOut()"
        role="status"
        aria-label="Cargando IDD Plenitud de Vida"
      >
        <div class="preloader-aura" aria-hidden="true"></div>

        <div class="intro-content">
          <div class="logo-frame">
            <span class="logo-orbit outer" aria-hidden="true"></span>
            <span class="logo-orbit inner" aria-hidden="true"></span>
            <img
              src="img/logo.png"
              alt="IDD Plenitud de Vida"
              class="intro-logo"
              width="86"
              height="86"
            >
          </div>

          <div class="brand-copy">
            <span class="intro-title">IDD Plenitud de Vida</span>
            <span class="intro-sub">Armenia · Quindío</span>
          </div>

          <div class="progress-track" aria-hidden="true">
            <span class="progress-bar"></span>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .preloader-overlay {
      position: fixed;
      inset: 0;
      z-index: 9999;
      background: var(--bg-primary);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      transition: opacity 550ms var(--ease-premium), visibility 550ms var(--ease-premium);
    }

    .preloader-overlay.fade-out {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .preloader-aura {
      position: absolute;
      width: 440px;
      height: 440px;
      border-radius: 50%;
      background: radial-gradient(circle, var(--orb-1) 0%, var(--orb-2) 45%, transparent 72%);
      filter: blur(42px);
      pointer-events: none;
    }

    .intro-content {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-6);
      text-align: center;
      padding: var(--space-6);
    }

    .logo-frame {
      position: relative;
      width: 112px;
      height: 112px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .intro-logo {
      position: relative;
      z-index: 2;
      width: 86px;
      height: 86px;
      border-radius: var(--radius-full);
      object-fit: cover;
      border: 1px solid var(--accent-border);
      box-shadow: var(--shadow-glow);
      animation: logoIn 650ms var(--ease-premium) both;
    }

    .logo-orbit {
      position: absolute;
      border-radius: var(--radius-full);
      pointer-events: none;
    }

    .logo-orbit.inner {
      inset: 2px;
      border: 1px solid var(--accent-border);
      border-top-color: var(--accent);
      animation: spinOrbit 2.4s linear infinite;
    }

    .logo-orbit.outer {
      inset: -10px;
      border: 1px dashed var(--border-strong);
      opacity: 0.65;
      animation: spinOrbitReverse 4.5s linear infinite;
    }

    .brand-copy {
      display: flex;
      flex-direction: column;
      gap: 0.3rem;
      animation: textUp 550ms 180ms var(--ease-premium) both;
    }

    .intro-title {
      font-family: var(--font-display);
      font-size: clamp(1.4rem, 2.5vw, 1.8rem);
      font-weight: 600;
      color: var(--text-primary);
      letter-spacing: -0.02em;
    }

    .intro-sub {
      font-family: var(--font-sans);
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.16em;
      color: var(--accent);
    }

    .progress-track {
      width: 156px;
      height: 3px;
      background: var(--border);
      border-radius: var(--radius-full);
      overflow: hidden;
    }

    .progress-bar {
      display: block;
      width: 100%;
      height: 100%;
      background: var(--beam-gradient);
      transform-origin: left center;
      animation: barFill 1.35s var(--ease-premium) forwards;
    }

    @keyframes logoIn {
      from { opacity: 0; transform: scale(0.86); }
      to { opacity: 1; transform: scale(1); }
    }

    @keyframes spinOrbit {
      to { transform: rotate(360deg); }
    }

    @keyframes spinOrbitReverse {
      to { transform: rotate(-360deg); }
    }

    @keyframes textUp {
      from { opacity: 0; transform: translateY(8px); }
      to { opacity: 1; transform: translateY(0); }
    }

    @keyframes barFill {
      from { transform: scaleX(0); }
      to { transform: scaleX(1); }
    }
  `]
})
export class PreloaderComponent implements OnInit, OnDestroy {
  private readonly storageKey = 'idd_plenitud_intro_shown';

  shouldRender = signal(false);
  isFadingOut = signal(false);

  private fadeTimer?: ReturnType<typeof setTimeout>;
  private removeTimer?: ReturnType<typeof setTimeout>;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (this.computeShouldShow()) {
      this.shouldRender.set(true);
    }
  }

  ngOnInit(): void {
    if (!this.shouldRender()) return;

    this.fadeTimer = setTimeout(() => {
      this.isFadingOut.set(true);
    }, 1450);

    this.removeTimer = setTimeout(() => {
      this.shouldRender.set(false);
    }, 2050);
  }

  ngOnDestroy(): void {
    if (this.fadeTimer) clearTimeout(this.fadeTimer);
    if (this.removeTimer) clearTimeout(this.removeTimer);
  }

  private computeShouldShow(): boolean {
    if (!isPlatformBrowser(this.platformId)) return false;

    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }

      const navEntries = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
      const isReload = navEntries.length > 0 && navEntries[0].type === 'reload';
      const alreadyShownInTab = sessionStorage.getItem(this.storageKey) === '1';

      if (isReload || alreadyShownInTab) {
        return false;
      }

      sessionStorage.setItem(this.storageKey, '1');
      return true;
    } catch {
      return false;
    }
  }
}
