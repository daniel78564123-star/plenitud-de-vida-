import { Component, HostListener, inject, signal, computed } from '@angular/core';
import { VisitPlannerService } from '../../../core/services/visit-planner.service';
import { ChurchScheduleService } from '../../../core/services/church-schedule.service';

@Component({
  selector: 'app-visit-planner-modal',
  standalone: true,
  imports: [],
  template: `
    @if (planner.isOpen()) {
      <div
        class="modal-backdrop"
        (click)="onBackdropClick($event)"
        role="dialog"
        aria-modal="true"
        aria-labelledby="visit-modal-title"
      >
        <div class="modal-card">
          <header class="modal-header">
            <div>
              <span class="modal-eyebrow">Primera visita</span>
              <h3 id="visit-modal-title">Te esperamos {{ schedule.nextSundayDateLabel() }}</h3>
            </div>
            <button type="button" class="close-btn" (click)="planner.close()" aria-label="Cerrar ventana">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </header>

          <p class="modal-sub">
            10:30 AM · Calle 22 #30-42, Barrio Las Américas, Armenia. Cuéntanos lo básico para recibirte bien.
          </p>

          <div class="form-fields">
            <div class="field">
              <label for="visitor-name">Tu nombre (opcional)</label>
              <input
                id="visitor-name"
                type="text"
                placeholder="Tu nombre"
                [value]="visitorName()"
                (input)="onNameInput($event)"
                autocomplete="given-name"
              >
            </div>

            <fieldset class="field">
              <legend>¿Cómo nos visitas?</legend>
              <div class="segmented">
                <label class="seg-option" [class.active]="groupType() === 'solo'">
                  <input type="radio" name="groupType" value="solo" [checked]="groupType() === 'solo'" (change)="groupType.set('solo')">
                  <span>Solo</span>
                </label>
                <label class="seg-option" [class.active]="groupType() === 'familia'">
                  <input type="radio" name="groupType" value="familia" [checked]="groupType() === 'familia'" (change)="groupType.set('familia')">
                  <span>En familia</span>
                </label>
                <label class="seg-option" [class.active]="groupType() === 'amigos'">
                  <input type="radio" name="groupType" value="amigos" [checked]="groupType() === 'amigos'" (change)="groupType.set('amigos')">
                  <span>Con amigos</span>
                </label>
              </div>
            </fieldset>

            <label class="check-row">
              <input
                type="checkbox"
                [checked]="withKids()"
                (change)="onKidsChange($event)"
              >
              <span>Vengo con niños (preparar bienvenida en PleniKids)</span>
            </label>
          </div>

          <div class="modal-actions">
            <a
              [href]="whatsappUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary"
              (click)="planner.close()"
            >
              Confirmar por WhatsApp
            </a>
            <a
              [href]="schedule.getGoogleCalendarUrl()"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary"
            >
              Guardar en Google Calendar
            </a>
          </div>

          <p class="ics-row">
            ¿Usas Apple Calendar u Outlook?
            <a href="#" (click)="onDownloadIcs($event)">Descargar recordatorio (.ics)</a>
          </p>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 1200;
      background: rgba(7, 10, 18, 0.66);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-4);
    }

    .modal-card {
      position: relative;
      width: 100%;
      max-width: 470px;
      background: var(--bg-card-solid);
      border: 1px solid var(--accent-border);
      border-radius: var(--radius-xl);
      padding: var(--space-6) var(--space-8);
      box-shadow: var(--specular-top), var(--shadow-lg);
      display: flex;
      flex-direction: column;
      gap: var(--space-5);
      overflow: hidden;
    }

    .modal-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--accent-gradient);
    }

    .modal-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--space-3);
    }

    .modal-eyebrow {
      display: block;
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent);
      margin-bottom: var(--space-1);
    }

    .modal-header h3 {
      font-size: var(--text-xl);
    }

    .close-btn {
      width: 36px;
      height: 36px;
      border: 1px solid var(--border);
      border-radius: var(--radius-full);
      background: var(--bg-subtle);
      color: var(--text-secondary);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: border-color var(--trans-fast), color var(--trans-fast);
    }

    .close-btn:hover {
      border-color: var(--accent-border);
      color: var(--text-primary);
    }

    .modal-sub {
      font-size: var(--text-sm);
      color: var(--text-secondary);
      margin: 0;
    }

    .form-fields {
      display: flex;
      flex-direction: column;
      gap: var(--space-4);
    }

    .field {
      border: 0;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .field label,
    .field legend {
      font-size: var(--text-xs);
      font-weight: 600;
      color: var(--text-primary);
    }

    .field input[type="text"] {
      min-height: 44px;
      padding: 0 0.9rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-strong);
      background: var(--bg-primary);
      color: var(--text-primary);
      font: 400 var(--text-sm)/1.4 var(--font-sans);
    }

    .segmented {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-2);
    }

    .seg-option {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 42px;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-strong);
      background: var(--bg-primary);
      font-size: var(--text-xs);
      font-weight: 500;
      color: var(--text-secondary);
      cursor: pointer;
      transition: border-color var(--trans-fast), background-color var(--trans-fast), color var(--trans-fast);
    }

    .seg-option input {
      position: absolute;
      opacity: 0;
      pointer-events: none;
    }

    .seg-option.active {
      border-color: var(--accent);
      background: var(--accent-soft);
      color: var(--accent);
      font-weight: 600;
    }

    .check-row {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      font-size: var(--text-sm);
      color: var(--text-secondary);
      cursor: pointer;
    }

    .check-row input {
      width: 18px;
      height: 18px;
      accent-color: var(--accent);
      flex-shrink: 0;
    }

    .modal-actions {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .modal-actions .btn {
      width: 100%;
    }

    .ics-row {
      text-align: center;
      font-size: var(--text-xs);
      color: var(--text-muted);
      margin: 0;
    }

    .ics-row a {
      color: var(--accent);
      text-decoration: none;
      font-weight: 600;
    }

    .ics-row a:hover {
      text-decoration: underline;
    }

    @media (max-width: 540px) {
      .modal-card {
        padding: var(--space-6);
      }
    }
  `]
})
export class VisitPlannerModalComponent {
  readonly planner = inject(VisitPlannerService);
  readonly schedule = inject(ChurchScheduleService);

  visitorName = signal('');
  groupType = signal<'solo' | 'familia' | 'amigos'>('familia');
  withKids = signal(false);

  whatsappUrl = computed(() => {
    const name = this.visitorName().trim();
    const greeting = name ? `¡Dios le bendiga Pastor! Soy ${name}.` : '¡Dios le bendiga Pastor!';
    const groupText =
      this.groupType() === 'solo'
        ? 'Planeo visitarlos por mi cuenta'
        : this.groupType() === 'amigos'
          ? 'Planeo visitarlos con amigos'
          : 'Planeo visitarlos en familia';
    const kidsText = this.withKids() ? ' También vengo con niños para PleniKids.' : '';
    const dateText = this.schedule.nextSundayDateLabel();
    const message = `${greeting} ${groupText} el ${dateText} a las 10:30 AM en IDD Plenitud de Vida.${kidsText}`;

    return `https://wa.me/573113421284?text=${encodeURIComponent(message)}`;
  });

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.planner.isOpen()) {
      this.planner.close();
    }
  }

  onNameInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.visitorName.set(target.value);
  }

  onKidsChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.withKids.set(target.checked);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.planner.close();
    }
  }

  onDownloadIcs(event: Event): void {
    event.preventDefault();
    this.schedule.downloadIcsFile();
  }
}
