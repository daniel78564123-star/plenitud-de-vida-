import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  template: `
    <div class="about-section">
      <div class="container">
        <!-- Liderazgo e Identidad -->
        <div class="about-intro">
          <div class="pastor-showcase">
            <div class="pastor-aura" aria-hidden="true"></div>
            <figure class="pastor-figure">
              <div class="pastor-media">
                <img
                  src="img/pastor.png"
                  alt="Pastor Alexander García"
                  loading="lazy"
                  width="420"
                  height="480"
                >
                <figcaption class="pastor-plate">
                  <strong>Alexander García</strong>
                  <span>Pastor · IDD Plenitud de Vida</span>
                </figcaption>
              </div>
            </figure>
          </div>

          <div class="about-copy">
            <span class="section-eyebrow">Nosotros</span>
            <h2>Una comunidad familiar, acogedora y bíblica</h2>
            <p class="pastor-bio">
              Escuchó el Evangelio a sus 17 años, pero no fue sino hasta los 34 que decidió
              seguir a Jesús y servirle; esa decisión llevó a que su familia también lo hiciera.
              Todos juntos comenzaron a servir y conocer la manera en la que eran útiles para Dios.
              Ahora lleva 2 años ejerciendo el pastorado junto con su esposa, liderando una iglesia
              familiar, acogedora y bíblica, con el fin de llegar a muchos hogares y transformar sus
              vidas a través de la Palabra de Dios.
            </p>

            <div class="mv-grid">
              <article class="mv-card">
                <div class="mv-head">
                  <span class="mv-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </span>
                  <h3>Visión</h3>
                </div>
                <p>
                  Soñamos con una iglesia saludable, que viva en plenitud, que crezca y se
                  multiplique mediante líderes preparados y comprometidos con Dios y su misión.
                </p>
              </article>

              <article class="mv-card">
                <div class="mv-head">
                  <span class="mv-icon" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
                    </svg>
                  </span>
                  <h3>Misión</h3>
                </div>
                <p>
                  Equipar, empoderar y acompañar a la iglesia en su proceso de vivir y compartir
                  el evangelio en su comunidad.
                </p>
              </article>
            </div>
          </div>
        </div>

        <!-- Pilares Fundamentales -->
        <div class="pillars-row">
          <article class="pillar-card">
            <span class="pillar-num" aria-hidden="true">01</span>
            <h3>Fe Bíblica</h3>
            <p>La Biblia es la Palabra de Dios, nuestra brújula y verdad absoluta.</p>
          </article>

          <article class="pillar-card">
            <span class="pillar-num" aria-hidden="true">02</span>
            <h3>Restauración Familiar</h3>
            <p>Creemos en la sanidad de los matrimonios y el acompañamiento generacional.</p>
          </article>

          <article class="pillar-card">
            <span class="pillar-num" aria-hidden="true">03</span>
            <h3>Servicio Compasivo</h3>
            <p>El amor de Cristo nos impulsa a servir a nuestra comunidad con excelencia.</p>
          </article>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .about-section {
      padding: var(--section-py) 0;
    }

    .about-intro {
      display: grid;
      grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
      gap: clamp(2.5rem, 5vw, 4.5rem);
      align-items: center;
      margin-bottom: clamp(3rem, 5vw, 4.25rem);
    }

    .pastor-showcase {
      position: relative;
    }

    .pastor-aura {
      position: absolute;
      inset: -14px;
      border-radius: var(--radius-xl);
      background: radial-gradient(circle at 40% 30%, var(--orb-1), var(--orb-2), transparent 72%);
      filter: blur(28px);
      pointer-events: none;
    }

    .pastor-figure {
      position: relative;
      z-index: 1;
      margin: 0;
      padding: 10px;
      border-radius: var(--radius-xl);
      background: var(--bg-elevated);
      border: 1px solid var(--border-strong);
      box-shadow: var(--specular-top), var(--shadow-md);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }

    .pastor-media {
      position: relative;
      border-radius: var(--radius-lg);
      overflow: hidden;
      background: var(--bg-secondary);
    }

    .pastor-media img {
      width: 100%;
      aspect-ratio: 4 / 5;
      object-fit: cover;
      object-position: top center;
    }

    .pastor-plate {
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 12px;
      padding: 0.75rem 1rem;
      border-radius: var(--radius-md);
      background: rgba(7, 10, 18, 0.74);
      border: 1px solid rgba(255, 255, 255, 0.16);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      display: flex;
      flex-direction: column;
      gap: 0.12rem;
    }

    .pastor-plate strong {
      font-family: var(--font-display);
      font-size: var(--text-base);
      font-weight: 600;
      color: #f4f7fb;
    }

    .pastor-plate span {
      font-size: 0.75rem;
      font-weight: 500;
      color: #e7bf6e;
      letter-spacing: 0.03em;
    }

    .about-copy h2 {
      margin-bottom: var(--space-5);
    }

    .pastor-bio {
      line-height: 1.75;
      margin-bottom: var(--space-8);
      max-width: 60ch;
    }

    .mv-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-4);
    }

    .mv-card {
      padding: var(--space-6);
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: var(--specular-top), var(--shadow-xs);
      transition: border-color var(--trans-fast), transform var(--trans-fast);
    }

    .mv-card:hover {
      border-color: var(--accent-border);
      transform: translateY(-2px);
    }

    .mv-head {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      margin-bottom: var(--space-3);
    }

    .mv-icon {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-sm);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .mv-card h3 {
      font-family: var(--font-sans);
      font-size: 0.8rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent);
      margin: 0;
    }

    .mv-card p {
      font-size: var(--text-sm);
      line-height: 1.65;
      margin: 0;
    }

    /* Pilares Fundamentales */
    .pillars-row {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--space-5);
    }

    .pillar-card {
      padding: var(--space-6) var(--space-8);
      border-radius: var(--radius-lg);
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: var(--specular-top), var(--shadow-xs);
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      transition: transform var(--trans-suave), border-color var(--trans-suave), box-shadow var(--trans-suave);
    }

    .pillar-card:hover {
      transform: translateY(-3px);
      border-color: var(--accent-border);
      box-shadow: var(--specular-top), var(--shadow-md);
    }

    .pillar-num {
      font-family: var(--font-sans);
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: var(--accent-2);
      margin-bottom: var(--space-1);
    }

    .pillar-card h3 {
      font-size: var(--text-lg);
      color: var(--text-primary);
    }

    .pillar-card p {
      font-size: var(--text-sm);
      line-height: 1.65;
      color: var(--text-secondary);
      margin: 0;
    }

    @media (max-width: 900px) {
      .about-intro,
      .pillars-row {
        grid-template-columns: 1fr;
      }

      .pastor-media img {
        max-height: 460px;
        aspect-ratio: 4 / 3;
      }
    }

    @media (max-width: 560px) {
      .mv-grid {
        grid-template-columns: 1fr;
      }

      .pillar-card {
        padding: var(--space-6);
      }
    }
  `]
})
export class AboutComponent {}
