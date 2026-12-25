import { Component, inject } from '@angular/core';
import { ChurchScheduleService } from '../../../../core/services/church-schedule.service';
import { VisitPlannerService } from '../../../../core/services/visit-planner.service';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  template: `
    <section id="inicio" class="hero-section">
      <div class="hero-grid-bg" aria-hidden="true"></div>
      <div class="hero-orb orb-left" aria-hidden="true"></div>
      <div class="hero-orb orb-right" aria-hidden="true"></div>

      <div class="container hero-grid">
        <div class="hero-content">
          <span class="section-eyebrow">IDD Plenitud de Vida · Armenia, Quindío</span>

          <h1 class="hero-title">
            Experimenta a Dios en <span class="accent-text">otra dimensión.</span>
          </h1>

          <p class="hero-description">
            Encuentra un lugar donde pertenecer, crecer y transformar tu vida.
            Te esperamos cada domingo en una comunidad familiar y acogedora.
          </p>

          <blockquote class="hero-verse">
            <p>“Yo he venido para que tengan vida, y para que la tengan en abundancia.”</p>
            <cite>Juan 10:10</cite>
          </blockquote>

          <div class="hero-actions">
            <button type="button" class="btn btn-primary" (click)="visitPlanner.open()">
              <span>Planear mi visita</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"/>
                <path d="m12 5 7 7-7 7"/>
              </svg>
            </button>
            <a href="#reuniones" class="btn btn-secondary">
              Ver horarios
            </a>
          </div>

          <dl class="hero-meta">
            <div class="meta-tile">
              <dt>Próxima reunión</dt>
              <dd class="live-meta">
                @if (schedule.isLiveNow()) {
                  <span class="live-dot" aria-hidden="true"></span>
                }
                <span>{{ schedule.nextServiceLabel() }}</span>
                @if (schedule.isLiveNow()) {
                  <a
                    href="https://www.facebook.com/share/1DYChq5x6y/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="live-link"
                  >
                    Ver en vivo ↗
                  </a>
                }
              </dd>
            </div>
            <div class="meta-tile">
              <dt>Ubicación</dt>
              <dd>Calle 22 #30-42, Las Américas</dd>
            </div>
          </dl>
        </div>

        <div class="hero-media">
          <div class="media-aura" aria-hidden="true"></div>
          <figure class="media-bezel">
            <div class="media-frame">
              <img
                src="img/domingos.jpg"
                alt="Comunidad reunida en el servicio dominical de IDD Plenitud de Vida"
                width="640"
                height="480"
                fetchpriority="high"
              >
              <div class="media-vignette" aria-hidden="true"></div>
              <figcaption class="media-hud">
                <span class="hud-dot" aria-hidden="true"></span>
                <span>Reunión dominical · 10:30 AM</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-section {
      position: relative;
      padding: clamp(7.25rem, 11vw, 9.5rem) 0 clamp(4.75rem, 7.5vw, 6.75rem);
      background: var(--bg-primary);
      overflow: hidden;
    }

    .hero-grid-bg {
      position: absolute;
      inset: 0;
      background-image: radial-gradient(var(--grid-dot) 1px, transparent 1px);
      background-size: 28px 28px;
      mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%);
      -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, #000 35%, transparent 100%);
      pointer-events: none;
    }

    .hero-orb {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      pointer-events: none;
      opacity: 0.9;
    }

    .orb-left {
      top: -120px;
      left: -90px;
      width: 480px;
      height: 480px;
      background: radial-gradient(circle, var(--orb-1) 0%, transparent 70%);
    }

    .orb-right {
      bottom: -140px;
      right: -80px;
      width: 520px;
      height: 520px;
      background: radial-gradient(circle, var(--orb-2) 0%, transparent 70%);
    }

    .hero-grid {
      position: relative;
      z-index: 1;
      display: grid;
      grid-template-columns: minmax(0, 1.12fr) minmax(0, 0.88fr);
      gap: clamp(2.5rem, 5vw, 4.5rem);
      align-items: center;
    }

    .hero-content {
      max-width: 600px;
    }

    .hero-title {
      margin-bottom: var(--space-5);
      color: var(--text-primary);
    }

    .accent-text {
      display: inline-block;
      font-style: italic;
      background: var(--accent-text-gradient);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      padding-right: 0.08em;
    }

    .hero-description {
      font-size: var(--text-lg);
      line-height: 1.6;
      color: var(--text-secondary);
      margin-bottom: var(--space-6);
      max-width: 50ch;
    }

    .hero-verse {
      margin: 0 0 var(--space-8) 0;
      padding: var(--space-4) var(--space-5);
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-left: 3px solid var(--accent);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: var(--specular-top), var(--shadow-xs);
      max-width: 50ch;
    }

    .hero-verse p {
      font-size: var(--text-sm);
      line-height: 1.6;
      color: var(--text-primary);
      margin: 0;
    }

    .hero-verse cite {
      display: inline-block;
      margin-top: 0.35rem;
      font-style: normal;
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--accent);
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3);
      margin-bottom: var(--space-8);
    }

    .hero-meta {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-3);
    }

    .meta-tile {
      padding: var(--space-4) var(--space-5);
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: var(--specular-top), var(--shadow-xs);
    }

    .meta-tile dt {
      font-size: 0.72rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: var(--text-muted);
      margin-bottom: 0.3rem;
    }

    .meta-tile dd {
      font-size: var(--text-sm);
      font-weight: 600;
      color: var(--text-primary);
      font-variant-numeric: tabular-nums;
    }

    .live-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.45rem;
    }

    .live-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 10px rgba(34, 197, 94, 0.8);
      flex-shrink: 0;
    }

    .live-link {
      color: var(--accent);
      text-decoration: none;
      font-weight: 600;
    }

    .live-link:hover {
      text-decoration: underline;
    }

    .hero-media {
      position: relative;
    }

    .media-aura {
      position: absolute;
      inset: -18px;
      border-radius: var(--radius-xl);
      background: linear-gradient(135deg, var(--orb-1), var(--orb-2));
      filter: blur(32px);
      pointer-events: none;
      z-index: 0;
    }

    .media-bezel {
      position: relative;
      z-index: 1;
      margin: 0;
      padding: 10px;
      border-radius: var(--radius-xl);
      background: var(--bg-elevated);
      border: 1px solid var(--border-strong);
      box-shadow: var(--specular-top), var(--shadow-lg);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
    }

    .media-frame {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      background: var(--bg-secondary);
      aspect-ratio: 4 / 3;
    }

    .media-frame img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 600ms var(--ease-premium);
    }

    .media-bezel:hover .media-frame img {
      transform: scale(1.025);
    }

    .media-vignette {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(7, 10, 18, 0.56) 0%, transparent 42%);
      pointer-events: none;
    }

    .media-hud {
      position: absolute;
      left: 14px;
      bottom: 14px;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.45rem 0.85rem;
      border-radius: var(--radius-full);
      background: rgba(7, 10, 18, 0.72);
      border: 1px solid rgba(255, 255, 255, 0.16);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      color: #f4f7fb;
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.02em;
    }

    .hud-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #e7bf6e;
      box-shadow: 0 0 10px #e7bf6e;
    }

    @media (max-width: 920px) {
      .hero-grid {
        grid-template-columns: 1fr;
        gap: var(--space-10);
      }

      .hero-content {
        max-width: 100%;
      }
    }

    @media (max-width: 540px) {
      .hero-meta {
        grid-template-columns: 1fr;
      }

      .hero-actions .btn {
        flex: 1 1 auto;
      }
    }
  `]
})
export class HeroComponent {
  readonly schedule = inject(ChurchScheduleService);
  readonly visitPlanner = inject(VisitPlannerService);
}
