import { Component } from '@angular/core';

@Component({
  selector: 'app-meetings',
  standalone: true,
  imports: [],
  template: `
    <div class="meetings-section">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">Horarios</span>
          <h2>Nuestros encuentros semanales</h2>
          <p>
            Ven tal como eres. Espacios diseñados para que toda tu familia pueda conectar con Dios
            y fortalecer su fe durante la semana.
          </p>
        </div>

        <div class="meetings-grid">
          <article class="meeting-card featured">
            <div class="card-top">
              <span class="day-label">Domingos · Principal</span>
              <span class="card-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </span>
            </div>
            <h3>Reunión General</h3>
            <p class="meeting-time">10:30 AM</p>
            <p class="meeting-desc">
              Nuestro encuentro principal para la adoración en comunidad y una enseñanza bíblica
              práctica para tu semana.
            </p>
            <p class="meeting-note">Santa Cena el primer domingo de cada mes</p>
          </article>

          <article class="meeting-card">
            <div class="card-top">
              <span class="day-label">Miércoles y Viernes</span>
              <span class="card-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
              </span>
            </div>
            <h3>Culto y Estudios</h3>
            <p class="meeting-time">6:00 PM</p>
            <p class="meeting-desc">
              Miércoles de Culto General y Viernes de Estudios Bíblicos profundos para crecer
              acompañados.
            </p>
            <p class="meeting-note">Martes 5:00 AM · Oración por Zoom</p>
          </article>

          <article class="meeting-card">
            <div class="card-top">
              <span class="day-label">Grupos y Generaciones</span>
              <span class="card-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </span>
            </div>
            <h3>Niños, Jóvenes y Grupos</h3>
            <p class="meeting-time">Sábados 4:30 PM</p>
            <p class="meeting-desc">
              PleniKids y Jóvenes Plenos cada sábado. Además, encuentros mensuales diseñados para
              crecer y compartir en comunidad.
            </p>
            <p class="meeting-note">
              Varones: 1.er miércoles (6:00 PM) · Mujeres: 1.er viernes (6:00 PM)
            </p>
          </article>
        </div>

        <!-- Tu Primera Visita (junto a Horarios para resolver dudas al instante) -->
        <div class="first-visit">
          <div class="visit-header">
            <span class="section-eyebrow">Tu primera visita</span>
            <h3>Todo lo que necesitas saber</h3>
            <p>
              Sabemos que visitar una iglesia por primera vez puede generar dudas.
              Aquí encuentras lo esencial para sentirte como en casa.
            </p>
          </div>

          <div class="faq-list">
            <details class="faq-item" open>
              <summary>
                <span>¿Cómo debo ir vestido?</span>
                <span class="chevron-wrap" aria-hidden="true">
                  <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </span>
              </summary>
              <p>Ven como te sientas cómodo. No tenemos código de vestimenta, somos una familia.</p>
            </details>

            <details class="faq-item">
              <summary>
                <span>¿Cuánto dura el servicio?</span>
                <span class="chevron-wrap" aria-hidden="true">
                  <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </span>
              </summary>
              <p>Nuestros servicios duran aproximadamente 90 minutos llenos de alabanza y enseñanza práctica.</p>
            </details>

            <details class="faq-item">
              <summary>
                <span>¿Qué hay para mis hijos?</span>
                <span class="chevron-wrap" aria-hidden="true">
                  <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </span>
              </summary>
              <p>Tenemos PleniKids, un espacio seguro y divertido para ellos mientras tú disfrutas del servicio.</p>
            </details>

            <details class="faq-item">
              <summary>
                <span>¿Cómo es el ambiente al terminar?</span>
                <span class="chevron-wrap" aria-hidden="true">
                  <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="6 9 12 15 18 9"/>
                  </svg>
                </span>
              </summary>
              <p>Al terminar el servicio, nos encantaría saludarte, conocerte y compartir juntos un rico café en un ambiente cercano.</p>
            </details>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .meetings-section {
      padding: var(--section-py) 0;
    }

    .meetings-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--space-6);
    }

    .meeting-card {
      position: relative;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: var(--space-8);
      display: flex;
      flex-direction: column;
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: var(--specular-top), var(--shadow-xs);
      overflow: hidden;
      transition: transform var(--trans-suave), border-color var(--trans-suave), box-shadow var(--trans-suave);
    }

    .meeting-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--border-strong), transparent);
      transition: background var(--trans-suave);
    }

    .meeting-card:hover {
      transform: translateY(-4px);
      border-color: var(--accent-border);
      box-shadow: var(--specular-top), var(--shadow-md);
    }

    .meeting-card:hover::before {
      background: var(--accent-gradient);
    }

    .meeting-card.featured {
      border-color: var(--gold-border);
      box-shadow: var(--specular-top), var(--shadow-sm);
    }

    .meeting-card.featured::before {
      height: 3px;
      background: var(--beam-gradient);
    }

    .card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      margin-bottom: var(--space-5);
    }

    .day-label {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: var(--accent);
    }

    .card-icon {
      width: 38px;
      height: 38px;
      border-radius: var(--radius-md);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .meeting-card h3 {
      font-size: var(--text-xl);
      margin-bottom: var(--space-2);
    }

    .meeting-time {
      font-family: var(--font-display);
      font-size: 1.75rem;
      font-weight: 600;
      letter-spacing: -0.025em;
      font-variant-numeric: tabular-nums;
      background: var(--accent-text-gradient);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      margin-bottom: var(--space-4);
    }

    .meeting-desc {
      font-size: var(--text-sm);
      line-height: 1.65;
      color: var(--text-secondary);
      margin-bottom: var(--space-6);
      flex: 1;
    }

    .meeting-note {
      font-size: var(--text-xs);
      font-weight: 500;
      color: var(--text-muted);
      padding-top: var(--space-4);
      border-top: 1px solid var(--border);
    }

    /* Tu Primera Visita */
    .first-visit {
      margin-top: clamp(3.5rem, 6vw, 5.25rem);
      padding-top: clamp(3.5rem, 6vw, 5rem);
      border-top: 1px solid var(--border);
      display: grid;
      grid-template-columns: minmax(0, 0.82fr) minmax(0, 1.18fr);
      gap: clamp(2rem, 5vw, 4.5rem);
      align-items: start;
    }

    .visit-header h3 {
      font-size: var(--text-2xl);
      margin-bottom: var(--space-3);
    }

    .visit-header p {
      font-size: var(--text-sm);
      line-height: 1.7;
      max-width: 42ch;
    }

    .faq-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }

    .faq-item {
      border-radius: var(--radius-md);
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      box-shadow: var(--specular-top);
      transition: border-color var(--trans-fast), box-shadow var(--trans-fast);
    }

    .faq-item[open] {
      border-color: var(--accent-border);
      box-shadow: var(--specular-top), var(--shadow-sm);
    }

    .faq-item summary {
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-4);
      padding: var(--space-4) var(--space-5);
      min-height: 58px;
      cursor: pointer;
      font-family: var(--font-display);
      font-size: var(--text-base);
      font-weight: 600;
      color: var(--text-primary);
      transition: color var(--trans-fast);
    }

    .faq-item summary::-webkit-details-marker {
      display: none;
    }

    .faq-item summary:hover {
      color: var(--accent);
    }

    .chevron-wrap {
      width: 30px;
      height: 30px;
      border-radius: var(--radius-full);
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      color: var(--text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: background-color var(--trans-fast), border-color var(--trans-fast), color var(--trans-fast);
    }

    .chevron {
      transition: transform var(--trans-fast);
    }

    .faq-item[open] .chevron-wrap {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
    }

    .faq-item[open] .chevron {
      transform: rotate(180deg);
    }

    .faq-item p {
      padding: 0 var(--space-5) var(--space-5);
      font-size: var(--text-sm);
      line-height: 1.68;
      color: var(--text-secondary);
      max-width: 58ch;
    }

    @media (max-width: 960px) {
      .meetings-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .first-visit {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 640px) {
      .meetings-grid {
        grid-template-columns: 1fr;
      }

      .meeting-card {
        padding: var(--space-6);
      }
    }
  `]
})
export class MeetingsComponent {}
