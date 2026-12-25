import { Component, signal, ElementRef, ViewChild, effect, HostListener } from '@angular/core';

interface ChatMessage {
  text: string;
  isUser: boolean;
}

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [],
  template: `
    <button
      type="button"
      class="assistant-trigger"
      (click)="toggleChat()"
      [class.hidden]="isOpen()"
      [attr.aria-expanded]="isOpen()"
      aria-controls="assistant-panel"
      aria-label="Abrir asistente de IDD Plenitud de Vida"
    >
      <span class="trigger-dot" aria-hidden="true"></span>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
      <span class="trigger-label">Ayuda</span>
    </button>

    <section
      id="assistant-panel"
      class="assistant-panel"
      [class.open]="isOpen()"
      [attr.aria-hidden]="!isOpen()"
      aria-label="Asistente de IDD Plenitud de Vida"
    >
      <header class="panel-header">
        <div class="header-copy">
          <h3>Asistente Plenitud</h3>
          <span>Horarios, ubicación y oración</span>
        </div>
        <button
          type="button"
          class="close-btn"
          (click)="toggleChat()"
          aria-label="Cerrar asistente"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </header>

      <div class="panel-messages" #scrollContainer aria-live="polite">
        <div class="msg ai">
          <p>Hola, bienvenido a IDD Plenitud de Vida. ¿Cómo podemos ayudarte hoy?</p>
        </div>

        @if (showSuggestions()) {
          <div class="suggestions">
            <button type="button" class="chip" (click)="selectSuggestion('horarios')">Horarios de reunión</button>
            <button type="button" class="chip" (click)="selectSuggestion('ubicacion')">Dirección y cómo llegar</button>
            <button type="button" class="chip" (click)="selectSuggestion('oracion')">Necesito oración</button>
          </div>
        }

        @for (msg of messages(); track $index) {
          <div class="msg" [class.user]="msg.isUser" [class.ai]="!msg.isUser">
            <p [innerHTML]="msg.text"></p>
          </div>
        }

        @if (isTyping()) {
          <div class="msg ai typing" aria-label="Escribiendo respuesta">
            <span></span>
            <span></span>
            <span></span>
          </div>
        }
      </div>

      <form class="panel-input" (submit)="onSubmit($event)">
        <label for="assistant-input" class="sr-only">Escribe tu pregunta</label>
        <input
          id="assistant-input"
          type="text"
          name="userInput"
          placeholder="Escribe tu consulta..."
          [value]="userInput()"
          (input)="onInput($event)"
          [disabled]="isTyping()"
          autocomplete="off"
        >
        <button
          type="submit"
          class="send-btn"
          [disabled]="isTyping() || userInput().trim().length === 0"
          aria-label="Enviar mensaje"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </form>
    </section>
  `,
  styles: [`
    .assistant-trigger {
      position: fixed;
      right: 1.5rem;
      bottom: 1.5rem;
      z-index: 950;
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
      min-height: 48px;
      padding: 0 1.2rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--accent-border);
      background: var(--bg-elevated);
      backdrop-filter: blur(18px);
      -webkit-backdrop-filter: blur(18px);
      color: var(--text-primary);
      font: 600 var(--text-sm)/1 var(--font-sans);
      cursor: pointer;
      box-shadow: var(--specular-top), var(--shadow-md);
      transition: transform var(--trans-fast), opacity var(--trans-fast), border-color var(--trans-fast), box-shadow var(--trans-fast);
    }

    .trigger-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent);
      box-shadow: 0 0 10px var(--accent);
    }

    .assistant-trigger:hover {
      border-color: var(--accent);
      transform: translateY(-2px);
      box-shadow: var(--specular-top), var(--shadow-glow);
    }

    .assistant-trigger.hidden { opacity: 0; pointer-events: none; transform: scale(0.92); }

    .assistant-panel {
      position: fixed;
      right: 1.5rem;
      bottom: 1.5rem;
      width: 368px;
      max-width: calc(100vw - 2rem);
      height: 470px;
      max-height: calc(100dvh - 6rem);
      background: var(--bg-card-solid);
      border: 1px solid var(--accent-border);
      border-radius: var(--radius-xl);
      box-shadow: var(--specular-top), var(--shadow-lg);
      z-index: 960;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      opacity: 0;
      transform: translateY(14px) scale(0.98);
      pointer-events: none;
      transition: opacity var(--trans-suave), transform var(--trans-suave);
    }

    .assistant-panel.open { opacity: 1; transform: translateY(0) scale(1); pointer-events: auto; }

    .panel-header {
      position: relative;
      padding: var(--space-4) var(--space-5);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      background: var(--bg-secondary);
    }

    .panel-header::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--accent-gradient);
    }

    .header-copy h3 { font-size: var(--text-base); margin: 0; }
    .header-copy span { font-size: var(--text-xs); color: var(--accent); font-weight: 500; }

    .close-btn, .send-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background-color var(--trans-fast), color var(--trans-fast), opacity var(--trans-fast);
    }

    .close-btn {
      width: 34px;
      height: 34px;
      border-radius: var(--radius-full);
      border: 1px solid var(--border);
      background: var(--bg-subtle);
      color: var(--text-secondary);
    }
    .close-btn:hover { border-color: var(--accent-border); color: var(--text-primary); }

    .panel-messages {
      flex: 1;
      padding: var(--space-4) var(--space-5);
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
      overscroll-behavior: contain;
    }

    .msg {
      max-width: 88%;
      padding: 0.75rem 0.95rem;
      border-radius: var(--radius-md);
      font-size: var(--text-sm);
      line-height: 1.55;
    }
    .msg p { margin: 0; font-size: inherit; color: inherit; }
    .msg.ai { align-self: flex-start; background: var(--bg-secondary); border: 1px solid var(--border); color: var(--text-primary); }
    .msg.user { align-self: flex-end; background: var(--accent-gradient); color: var(--accent-contrast); }
    :host ::ng-deep .msg.ai a { color: var(--accent); font-weight: 600; text-decoration: underline; text-underline-offset: 2px; }

    .suggestions { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-2); margin-top: var(--space-1); }
    .chip {
      background: var(--bg-subtle);
      border: 1px solid var(--border-strong);
      color: var(--text-primary);
      padding: 0.5rem 0.9rem;
      border-radius: var(--radius-full);
      font: 500 var(--text-xs)/1.2 var(--font-sans);
      cursor: pointer;
      transition: border-color var(--trans-fast), background-color var(--trans-fast), color var(--trans-fast);
    }
    .chip:hover { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }

    .typing { display: inline-flex; align-items: center; gap: 5px; padding: 0.75rem 1rem; }
    .typing span { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); animation: bounce 1.2s infinite ease-in-out; }
    .typing span:nth-child(2) { animation-delay: 0.15s; }
    .typing span:nth-child(3) { animation-delay: 0.3s; }
    @keyframes bounce {
      0%, 80%, 100% { opacity: 0.3; transform: translateY(0); }
      40% { opacity: 1; transform: translateY(-3px); }
    }

    .panel-input {
      padding: var(--space-3) var(--space-4);
      border-top: 1px solid var(--border);
      display: flex;
      align-items: center;
      gap: var(--space-2);
      background: var(--bg-secondary);
    }
    .panel-input input {
      flex: 1;
      min-height: 42px;
      padding: 0 0.9rem;
      border-radius: var(--radius-full);
      border: 1px solid var(--border-strong);
      background: var(--bg-primary);
      color: var(--text-primary);
      font: 400 var(--text-sm)/1.4 var(--font-sans);
    }
    .panel-input input::placeholder { color: var(--text-muted); }

    .send-btn {
      width: 42px;
      height: 42px;
      border-radius: var(--radius-full);
      border: 0;
      background: var(--accent-gradient);
      color: var(--accent-contrast);
    }
    .send-btn:hover:not(:disabled) { transform: scale(1.04); }
    .send-btn:disabled { opacity: 0.4; cursor: not-allowed; }

    @media (max-width: 540px) {
      .assistant-trigger, .assistant-panel { right: 1rem; bottom: 1rem; }
      .assistant-panel { width: calc(100vw - 2rem); }
    }
  `]
})
export class AiAssistantComponent {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;

  private readonly whatsappUrl =
    'https://wa.me/573113421284?text=%C2%A1Dios%20le%20bendiga%20Pastor!%20Vengo%20desde%20el%20sitio%20web%20de%20IDD%20Plenitud%20de%20Vida.';
  private readonly mapsUrl =
    'https://www.google.com/maps/dir/?api=1&destination=4.5425285,-75.6842187';

  isOpen = signal(false);
  showSuggestions = signal(true);
  messages = signal<ChatMessage[]>([]);
  userInput = signal('');
  isTyping = signal(false);

  constructor() {
    effect(() => {
      this.messages();
      this.isTyping();
      this.isOpen();
      setTimeout(() => this.scrollToBottom(), 40);
    });
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }

  toggleChat() {
    this.isOpen.update(v => !v);
  }

  selectSuggestion(type: 'horarios' | 'ubicacion' | 'oracion') {
    const prompts: Record<'horarios' | 'ubicacion' | 'oracion', string> = {
      horarios: '¿A qué hora son las reuniones?',
      ubicacion: '¿Dónde están ubicados?',
      oracion: 'Necesito oración'
    };

    this.showSuggestions.set(false);
    this.messages.update(m => [...m, { text: prompts[type], isUser: true }]);
    this.isTyping.set(true);

    setTimeout(() => {
      const reply = this.generateResponse(prompts[type]);
      this.messages.update(m => [...m, { text: reply, isUser: false }]);
      this.isTyping.set(false);
    }, 550);
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.userInput.set(target.value);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.sendMessage();
  }

  sendMessage() {
    const text = this.userInput().trim();
    if (!text || this.isTyping()) return;

    this.userInput.set('');
    this.showSuggestions.set(false);
    this.messages.update(m => [...m, { text, isUser: true }]);
    this.isTyping.set(true);

    setTimeout(() => {
      const reply = this.generateResponse(text);
      this.messages.update(m => [...m, { text: reply, isUser: false }]);
      this.isTyping.set(false);
    }, 650);
  }

  private generateResponse(input: string): string {
    const text = input.toLowerCase();

    if (text.includes('hola') || text.includes('buen') || text.includes('saludo') || text.includes('hey')) {
      return 'Hola, qué alegría saludarte. Puedes preguntarme por nuestros horarios, ubicación o cómo compartir una petición de oración.';
    }

    if (
      text.includes('horario') || text.includes('hora') || text.includes('culto') ||
      text.includes('servicio') || text.includes('reunion') || text.includes('reunión') ||
      text.includes('domingo') || text.includes('miercoles') || text.includes('miércoles') ||
      text.includes('sabado') || text.includes('sábado')
    ) {
      return `Nuestros encuentros son:<br><br><strong>Domingos · 10:30 AM:</strong> Reunión General (Santa Cena el 1.er domingo).<br><strong>Miércoles y Viernes · 6:00 PM:</strong> Culto y Estudios Bíblicos.<br><strong>Sábados · 4:30 PM:</strong> Niños y Jóvenes.<br><strong>Martes · 5:00 AM:</strong> Oración por Zoom.<br><strong>Mensuales (6:00 PM):</strong> Varones (1.er miércoles) y Mujeres (1.er viernes).`;
    }

    if (
      text.includes('donde') || text.includes('dónde') || text.includes('direccion') ||
      text.includes('dirección') || text.includes('ubicacion') || text.includes('ubicación') ||
      text.includes('ubicado') || text.includes('mapa') || text.includes('llegar')
    ) {
      return `Estamos en <strong>Calle 22 #30-42, Barrio Las Américas, Armenia, Quindío</strong>.<br><br><a href="${this.mapsUrl}" target="_blank" rel="noopener noreferrer">Abrir ruta en Google Maps ↗</a>`;
    }

    if (
      text.includes('oracion') || text.includes('oración') || text.includes('orar') ||
      text.includes('peticion') || text.includes('petición') || text.includes('ayuda') ||
      text.includes('triste') || text.includes('enfermo') || text.includes('necesidad')
    ) {
      return `Nos encantaría orar contigo. Puedes enviarnos tu petición de forma directa y confidencial con el Pastor Alexander por <a href="${this.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a>.`;
    }

    if (
      text.includes('contacto') || text.includes('telefono') || text.includes('teléfono') ||
      text.includes('whatsapp') || text.includes('pastor') || text.includes('facebook')
    ) {
      return `Puedes escribirnos directamente por <a href="${this.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp (+57 311 342 1284) ↗</a> o llamarnos al <strong>+57 322 220 6138</strong>.`;
    }

    if (text.includes('gracias') || text.includes('amen') || text.includes('amén') || text.includes('bendiciones')) {
      return 'Con mucho gusto. Que Dios bendiga tu semana y te esperamos pronto en casa.';
    }

    return `Gracias por escribirnos. Para darte una atención cercana, puedes conversar directamente con nuestro equipo pastoral por <a href="${this.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a> o revisar la sección de contacto.`;
  }

  private scrollToBottom() {
    if (this.scrollContainer) {
      const el = this.scrollContainer.nativeElement;
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }
}
