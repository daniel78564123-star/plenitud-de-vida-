import { Component, HostListener, signal, inject, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ThemeService } from '../../services/theme.service';
import { VisitPlannerService } from '../../services/visit-planner.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  template: `
    <header class="site-header" [class.scrolled]="isScrolled()">
      <div class="scroll-beam" [style.transform]="'scaleX(' + scrollProgress() + ')'" aria-hidden="true"></div>

      <div class="container header-inner">
        <a href="#inicio" class="brand" (click)="closeMenu()">
          <span class="brand-logo-wrap">
            <img
              src="img/logo.png"
              alt="Logo IDD Plenitud de Vida"
              class="brand-logo"
              width="36"
              height="36"
            >
          </span>
          <span class="brand-name">IDD Plenitud de Vida</span>
        </a>

        <nav class="desktop-nav" aria-label="Navegación principal">
          <a href="#inicio" [class.active]="activeSection() === 'inicio'">Inicio</a>
          <a href="#reuniones" [class.active]="activeSection() === 'reuniones'">Horarios</a>
          <a href="#nosotros" [class.active]="activeSection() === 'nosotros'">Nosotros</a>
          <a href="#ministerios" [class.active]="activeSection() === 'ministerios'">Ministerios</a>
          <a href="#contacto" [class.active]="activeSection() === 'contacto'">Contacto</a>
        </nav>

        <div class="header-actions">
          <button
            type="button"
            class="theme-pill"
            (click)="themeService.toggleTheme()"
            [attr.aria-label]="themeService.isDarkMode() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
            [attr.title]="themeService.isDarkMode() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
          >
            @if (!themeService.isDarkMode()) {
              <svg
                class="theme-icon moon"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            } @else {
              <svg
                class="theme-icon sun"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            }
            <span class="theme-label">{{ themeService.isDarkMode() ? 'Claro' : 'Oscuro' }}</span>
          </button>

          <button type="button" class="btn btn-primary header-cta" (click)="openVisitPlanner()">
            Visítanos
          </button>

          <button
            type="button"
            class="icon-btn menu-toggle"
            (click)="toggleMenu()"
            [attr.aria-expanded]="isMenuOpen()"
            aria-controls="mobile-navigation"
            [attr.aria-label]="isMenuOpen() ? 'Cerrar menú' : 'Abrir menú'"
          >
            @if (!isMenuOpen()) {
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
                <line x1="4" y1="7" x2="20" y2="7"/>
                <line x1="4" y1="12" x2="20" y2="12"/>
                <line x1="4" y1="17" x2="20" y2="17"/>
              </svg>
            } @else {
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            }
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        class="mobile-nav"
        [class.open]="isMenuOpen()"
        aria-label="Menú móvil"
      >
        <div class="container mobile-nav-inner">
          <a href="#inicio" [class.active]="activeSection() === 'inicio'" (click)="closeMenu()">Inicio</a>
          <a href="#reuniones" [class.active]="activeSection() === 'reuniones'" (click)="closeMenu()">Horarios</a>
          <a href="#nosotros" [class.active]="activeSection() === 'nosotros'" (click)="closeMenu()">Nosotros</a>
          <a href="#ministerios" [class.active]="activeSection() === 'ministerios'" (click)="closeMenu()">Ministerios</a>
          <a href="#contacto" [class.active]="activeSection() === 'contacto'" (click)="closeMenu()">Contacto</a>
          <button type="button" class="btn btn-primary mobile-cta" (click)="openVisitPlanner()">
            Planear mi visita
          </button>
        </div>
      </nav>
    </header>
  `,
  styles: [`
    .site-header {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      height: 76px;
      background: var(--header-bg);
      backdrop-filter: blur(20px) saturate(160%);
      -webkit-backdrop-filter: blur(20px) saturate(160%);
      border-bottom: 1px solid transparent;
      transition: border-color var(--trans-suave), background-color var(--trans-suave), box-shadow var(--trans-suave);
    }

    .site-header.scrolled {
      border-bottom-color: var(--border);
      box-shadow: var(--shadow-sm);
    }

    .scroll-beam {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background: var(--beam-gradient);
      transform-origin: left center;
      will-change: transform;
      pointer-events: none;
      box-shadow: 0 0 12px var(--accent-glow);
    }

    .header-inner {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-4);
    }

    .brand {
      display: inline-flex;
      align-items: center;
      gap: var(--space-3);
      text-decoration: none;
      color: var(--text-primary);
      flex-shrink: 0;
    }

    .brand-logo-wrap {
      display: inline-flex;
      padding: 2px;
      border-radius: var(--radius-full);
      background: linear-gradient(135deg, var(--accent-border), transparent);
    }

    .brand-logo {
      width: 34px;
      height: 34px;
      border-radius: var(--radius-full);
      object-fit: cover;
      border: 1px solid var(--border);
    }

    .brand-name {
      font-family: var(--font-display);
      font-weight: 600;
      font-size: 1.05rem;
      letter-spacing: -0.02em;
      color: var(--text-primary);
    }

    .desktop-nav {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.3rem;
      border-radius: var(--radius-full);
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      box-shadow: var(--specular-top);
    }

    .desktop-nav a {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-secondary);
      text-decoration: none;
      padding: 0.45rem 0.95rem;
      border-radius: var(--radius-full);
      transition: color var(--trans-fast), background-color var(--trans-fast), box-shadow var(--trans-fast);
    }

    .desktop-nav a:hover {
      color: var(--text-primary);
      background: var(--bg-elevated);
    }

    .desktop-nav a.active {
      color: var(--accent);
      background: var(--bg-card-solid);
      box-shadow: var(--shadow-xs);
      font-weight: 600;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }

    .theme-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      min-height: 40px;
      padding: 0 0.9rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--border-strong);
      background: var(--bg-elevated);
      color: var(--text-primary);
      font-family: var(--font-sans);
      font-size: var(--text-xs);
      font-weight: 600;
      cursor: pointer;
      box-shadow: var(--specular-top);
      transition: border-color var(--trans-fast), background-color var(--trans-fast), transform var(--trans-fast);
    }

    .theme-pill:hover {
      border-color: var(--accent-border);
      background: var(--accent-soft);
      transform: translateY(-1px);
    }

    .theme-icon.sun { color: #f59e0b; }
    .theme-icon.moon { color: var(--accent); }

    .header-cta {
      min-height: 40px;
      padding: 0.55rem 1.2rem;
      font-size: 0.875rem;
    }

    .icon-btn {
      width: 42px;
      height: 42px;
      border-radius: var(--radius-full);
      border: 1px solid var(--border-strong);
      background: var(--bg-elevated);
      color: var(--text-primary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background-color var(--trans-fast), border-color var(--trans-fast);
    }

    .icon-btn:hover {
      border-color: var(--accent-border);
    }

    .menu-toggle {
      display: none;
    }

    .mobile-nav {
      display: none;
      background: var(--bg-card-solid);
      border-bottom: 1px solid var(--border);
      box-shadow: var(--shadow-lg);
    }

    .mobile-nav-inner {
      display: flex;
      flex-direction: column;
      padding-top: var(--space-4);
      padding-bottom: var(--space-6);
      gap: var(--space-1);
    }

    .mobile-nav a:not(.btn) {
      display: flex;
      align-items: center;
      min-height: 46px;
      font-size: var(--text-base);
      font-weight: 500;
      color: var(--text-secondary);
      text-decoration: none;
      border-radius: var(--radius-md);
      padding: 0 var(--space-3);
      transition: color var(--trans-fast), background-color var(--trans-fast);
    }

    .mobile-nav a:not(.btn):hover,
    .mobile-nav a:not(.btn).active {
      color: var(--accent);
      background: var(--accent-soft);
    }

    .mobile-cta {
      margin-top: var(--space-4);
      width: 100%;
    }

    @media (max-width: 960px) {
      .desktop-nav,
      .header-cta {
        display: none;
      }

      .menu-toggle {
        display: inline-flex;
      }

      .mobile-nav.open {
        display: block;
      }
    }

    @media (max-width: 420px) {
      .brand-name { font-size: 0.94rem; }
      .theme-pill { padding: 0 0.7rem; }
    }
  `]
})
export class HeaderComponent implements OnInit {
  isScrolled = signal(false);
  isMenuOpen = signal(false);
  scrollProgress = signal(0);
  activeSection = signal('inicio');

  private visitPlanner = inject(VisitPlannerService);
  private readonly sectionIds = ['inicio', 'reuniones', 'nosotros', 'ministerios', 'contacto'];

  constructor(
    public themeService: ThemeService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.updateScrollState();
    }
  }

  openVisitPlanner() {
    this.closeMenu();
    this.visitPlanner.open();
  }

  @HostListener('window:scroll')
  onWindowScroll() {
    this.updateScrollState();
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isMenuOpen()) {
      this.isMenuOpen.set(false);
    }
  }

  toggleMenu() {
    this.isMenuOpen.update(v => !v);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  private updateScrollState(): void {
    const scrollY = window.scrollY;
    this.isScrolled.set(scrollY > 12);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
    this.scrollProgress.set(progress);

    let current = 'inicio';
    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160) {
          current = id;
        }
      }
    }
    this.activeSection.set(current);
  }
}
