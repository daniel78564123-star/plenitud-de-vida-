import { Component, signal, computed } from '@angular/core';
import { WeeklyVerseComponent } from '../../../../shared/components/weekly-verse/weekly-verse.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [WeeklyVerseComponent],
  template: `
    <div class="contact-section">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">Contacto</span>
          <h2>Estemos en conexión</h2>
          <p>
            ¿Tienes una petición de oración o deseas planear tu primera visita?
            Estamos aquí para escucharte y acompañarte.
          </p>
        </div>

        <div class="contact-grid">
          <div class="verse-column">
            <app-weekly-verse></app-weekly-verse>
          </div>

          <div class="contact-panel">
            <div class="panel-header">
              <h3>Habla con nosotros</h3>
              <p>Atención directa con el Pastor Alexander García y nuestro equipo.</p>
            </div>

            <div class="contact-actions">
              <a
                href="https://wa.me/573113421284?text=%C2%A1Dios%20le%20bendiga%20Pastor!%20Deseo%20conocer%20m%C3%A1s%20sobre%20la%20iglesia%20IDD%20Plenitud%20de%20Vida.%20Vengo%20desde%20su%20sitio%20web."
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                </svg>
                <span>Escribir por WhatsApp</span>
              </a>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=4.5425285,-75.6842187"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Cómo llegar</span>
              </a>
            </div>

            <!-- Divulgación progresiva: Petición de oración -->
            <details class="prayer-box">
              <summary>
                <span>Compartir una petición de oración</span>
                <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </summary>

              <div class="prayer-body">
                <label for="prayer-text" class="sr-only">Escribe tu petición de oración</label>
                <textarea
                  id="prayer-text"
                  rows="3"
                  placeholder="Cuéntanos por qué podemos orar contigo..."
                  [value]="prayerText()"
                  (input)="onPrayerInput($event)"
                ></textarea>

                <label class="prayer-check">
                  <input
                    type="checkbox"
                    [checked]="isConfidential()"
                    (change)="onConfidentialChange($event)"
                  >
                  <span>Tratar de forma confidencial (solo equipo pastoral)</span>
                </label>

                <a
                  [href]="prayerWhatsappUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-secondary prayer-submit"
                  [class.disabled]="prayerText().trim().length === 0"
                  [attr.aria-disabled]="prayerText().trim().length === 0"
                  (click)="onPrayerSubmit($event)"
                >
                  Enviar petición al Pastor
                </a>
              </div>
            </details>

            <dl class="contact-details">
              <div class="detail-row">
                <dt>Dirección</dt>
                <dd>Calle 22 #30-42, Barrio Las Américas, Armenia, Quindío</dd>
              </div>
              <div class="detail-row">
                <dt>WhatsApp</dt>
                <dd>
                  <a
                    href="https://wa.me/573113421284?text=%C2%A1Dios%20le%20bendiga%20Pastor!%20Deseo%20conocer%20m%C3%A1s%20sobre%20la%20iglesia%20IDD%20Plenitud%20de%20Vida.%20Vengo%20desde%20su%20sitio%20web."
                    target="_blank"
                    rel="noopener noreferrer"
                    class="detail-link"
                  >
                    +57 311 342 1284
                  </a>
                </dd>
              </div>
              <div class="detail-row">
                <dt>Teléfono</dt>
                <dd>
                  <a href="tel:+573222206138" class="detail-link">+57 322 220 6138</a>
                </dd>
              </div>
              <div class="detail-row">
                <dt>Comunidad</dt>
                <dd>
                  <a
                    href="https://www.facebook.com/share/1DYChq5x6y/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="detail-link"
                  >
                    Facebook Oficial ↗
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div class="map-shell">
          <div class="map-bar">
            <span class="map-loc">
              <span class="loc-dot" aria-hidden="true"></span>
              Calle 22 #30-42 · Barrio Las Américas, Armenia
            </span>
            <span class="map-coords">4.5425° N, 75.6842° W</span>
          </div>
          <div class="map-frame">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d992.4006082540893!2d-75.6842187!3d4.5425285!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e38f509f2bbf58f%3A0xb78b2113569ad0de!2sCl.+22+%2330-42%2C+Armenia%2C+Quind%C3%ADo!5e0!3m2!1ses!2sco!4v1700000000000!5m2!1ses!2sco"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              title="Ubicación de IDD Plenitud de Vida — Calle 22 #30-42, Armenia, Quindío"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .contact-section {
      padding: var(--section-py) 0;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
      gap: var(--space-8);
      align-items: stretch;
    }

    .verse-column {
      display: flex;
    }

    .verse-column app-weekly-verse {
      width: 100%;
      display: flex;
    }

    .contact-panel {
      position: relative;
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: var(--radius-xl);
      padding: var(--space-8);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: var(--space-6);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      box-shadow: var(--specular-top), var(--shadow-sm);
      overflow: hidden;
    }

    .contact-panel::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--beam-gradient);
    }

    .panel-header h3 {
      margin-bottom: var(--space-2);
    }

    .panel-header p {
      font-size: var(--text-sm);
      margin: 0;
    }

    .contact-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3);
    }

    .contact-actions .btn {
      flex: 1 1 180px;
    }

    .prayer-box {
      border-radius: var(--radius-md);
      background: var(--bg-subtle);
      border: 1px solid var(--border);
      padding: var(--space-3) var(--space-4);
      transition: border-color var(--trans-fast);
    }

    .prayer-box[open] {
      border-color: var(--accent-border);
    }

    .prayer-box summary {
      list-style: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      font-size: var(--text-sm);
      font-weight: 600;
      color: var(--accent);
      cursor: pointer;
      min-height: 36px;
    }

    .prayer-box summary::-webkit-details-marker {
      display: none;
    }

    .prayer-box .chevron {
      transition: transform var(--trans-fast);
    }

    .prayer-box[open] .chevron {
      transform: rotate(180deg);
    }

    .prayer-body {
      margin-top: var(--space-3);
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
    }

    .prayer-body textarea {
      width: 100%;
      padding: 0.75rem 0.9rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-strong);
      background: var(--bg-card-solid);
      color: var(--text-primary);
      font: 400 var(--text-sm)/1.5 var(--font-sans);
      resize: vertical;
    }

    .prayer-check {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--text-xs);
      color: var(--text-secondary);
      cursor: pointer;
    }

    .prayer-check input {
      accent-color: var(--accent);
    }

    .prayer-submit.disabled {
      opacity: 0.45;
      pointer-events: none;
    }

    .contact-details {
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
      padding-top: var(--space-5);
      border-top: 1px solid var(--border);
    }

    .detail-row {
      display: grid;
      grid-template-columns: 105px 1fr;
      gap: var(--space-3);
      align-items: baseline;
    }

    .detail-row dt {
      font-size: 0.74rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text-muted);
    }

    .detail-row dd {
      font-size: var(--text-sm);
      color: var(--text-primary);
    }

    .detail-link {
      color: var(--accent);
      text-decoration: none;
      font-weight: 600;
      transition: color var(--trans-fast);
    }

    .detail-link:hover {
      color: var(--accent-hover);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .map-shell {
      margin-top: var(--space-8);
      border-radius: var(--radius-xl);
      overflow: hidden;
      border: 1px solid var(--border-strong);
      background: var(--bg-elevated);
      box-shadow: var(--specular-top), var(--shadow-md);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }

    .map-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: var(--space-3);
      padding: 0.85rem var(--space-6);
      border-bottom: 1px solid var(--border);
    }

    .map-loc {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      font-size: var(--text-xs);
      font-weight: 600;
      color: var(--text-primary);
    }

    .loc-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 10px var(--accent);
    }

    .map-coords {
      font-size: 0.75rem;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      color: var(--text-muted);
    }

    .map-frame {
      height: 300px;
      background: var(--bg-secondary);
    }

    .map-frame iframe {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }

    @media (max-width: 900px) {
      .contact-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 540px) {
      .contact-panel {
        padding: var(--space-6);
      }

      .detail-row {
        grid-template-columns: 1fr;
        gap: var(--space-1);
      }

      .map-bar {
        padding: 0.75rem var(--space-4);
      }
    }
  `]
})
export class ContactComponent {
  prayerText = signal('');
  isConfidential = signal(true);

  prayerWhatsappUrl = computed(() => {
    const text = this.prayerText().trim();
    const prefix = this.isConfidential()
      ? '¡Dios le bendiga Pastor! Comparto una petición de oración confidencial:'
      : '¡Dios le bendiga Pastor! Comparto una petición de oración:';
    return `https://wa.me/573113421284?text=${encodeURIComponent(`${prefix} ${text}`)}`;
  });

  onPrayerInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this.prayerText.set(target.value);
  }

  onConfidentialChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.isConfidential.set(target.checked);
  }

  onPrayerSubmit(event: Event): void {
    if (this.prayerText().trim().length === 0) {
      event.preventDefault();
    }
  }
}
