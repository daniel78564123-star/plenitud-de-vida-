import { Component, inject } from '@angular/core';
import { VisitPlannerService } from '../../../../core/services/visit-planner.service';

@Component({
  selector: 'app-next-steps',
  standalone: true,
  imports: [],
  template: `
    <div class="steps-section">
      <div class="steps-orb" aria-hidden="true"></div>

      <div class="container steps-inner">
        <div class="steps-top">
          <div class="section-header">
            <span class="section-eyebrow">Tu próximo paso</span>
            <h2>Un camino sencillo para crecer en comunidad</h2>
            <p>
              No tienes que recorrer tu fe solo. Sea tu primera vez o lleves años caminando con Dios,
              siempre hay un siguiente paso claro para ti.
            </p>
          </div>

          <button type="button" class="btn btn-primary steps-cta" (click)="visitPlanner.open()">
            <span>Dar mi primer paso</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
            </svg>
          </button>
        </div>

        <div class="steps-track">
          <div class="track-line" aria-hidden="true"></div>

          <ol class="steps-grid">
            <li class="step-card">
              <div class="step-node" aria-hidden="true">
                <span>01</span>
              </div>
              <h3>Visítanos un domingo</h3>
              <p>
                Acompáñanos a las 10:30 AM sin presiones ni formalidades. Queremos conocerte,
                recibir a tu familia y compartir la Palabra contigo.
              </p>
            </li>

            <li class="step-card">
              <div class="step-node" aria-hidden="true">
                <span>02</span>
              </div>
              <h3>Conecta en un Grupo de Vida</h3>
              <p>
                La iglesia crece mejor alrededor de la mesa. Únete a un grupo cercano en casas para
                hacer amigos genuinos, orar y estudiar la Biblia juntos.
              </p>
            </li>

            <li class="step-card">
              <div class="step-node" aria-hidden="true">
                <span>03</span>
              </div>
              <h3>Sirve con propósito</h3>
              <p>
                Dios ha puesto dones únicos en ti. Involúcrate en PleniKids, Jóvenes, Adoración o
                Bienvenida y sé parte activa de transformar hogares.
              </p>
            </li>
          </ol>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .steps-section {
      position: relative;
      padding: var(--section-py) 0;
      overflow: hidden;
    }

    .steps-orb {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 640px;
      height: 320px;
      border-radius: 50%;
      background: radial-gradient(circle, var(--orb-1) 0%, var(--orb-2) 50%, transparent 75%);
      filter: blur(60px);
      pointer-events: none;
    }

    .steps-inner {
      position: relative;
      z-index: 1;
    }

    .steps-top {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--space-8);
      margin-bottom: var(--space-12);
    }

    .steps-top .section-header {
      margin-bottom: 0;
    }

    .steps-cta {
      flex-shrink: 0;
    }

    .steps-track {
      position: relative;
    }

    .track-line {
      position: absolute;
      top: 52px;
      left: 48px;
      right: 48px;
      height: 2px;
      background: var(--beam-gradient);
      opacity: 0.45;
      pointer-events: none;
      z-index: 0;
    }

    .steps-grid {
      position: relative;
      z-index: 1;
      list-style: none;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--space-6);
    }

    .step-card {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: var(--space-8);
      display: flex;
      flex-direction: column;
      gap: var(--space-3);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: var(--specular-top), var(--shadow-xs);
      transition: transform var(--trans-suave), border-color var(--trans-suave), box-shadow var(--trans-suave);
    }

    .step-card:hover {
      transform: translateY(-4px);
      border-color: var(--accent-border);
      box-shadow: var(--specular-top), var(--shadow-md);
    }

    .step-node {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-md);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: var(--space-2);
      box-shadow: 0 0 20px var(--accent-glow);
    }

    .step-node span {
      font-family: var(--font-sans);
      font-size: 0.9rem;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: var(--accent);
    }

    .step-card h3 {
      font-size: var(--text-xl);
      color: var(--text-primary);
    }

    .step-card p {
      font-size: var(--text-sm);
      line-height: 1.65;
      color: var(--text-secondary);
      margin: 0;
    }

    @media (max-width: 900px) {
      .steps-top {
        flex-direction: column;
        align-items: flex-start;
        gap: var(--space-5);
      }

      .track-line {
        display: none;
      }

      .steps-grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 640px) {
      .step-card {
        padding: var(--space-6);
      }
    }
  `]
})
export class NextStepsComponent {
  readonly visitPlanner = inject(VisitPlannerService);
}
