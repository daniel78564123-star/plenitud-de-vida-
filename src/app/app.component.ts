import { Component } from '@angular/core';
import { PreloaderComponent } from './core/components/preloader/preloader.component';
import { HeaderComponent } from './core/components/header/header.component';
import { HomeComponent } from './features/home/home.component';
import { AiAssistantComponent } from './shared/components/ai-assistant/ai-assistant.component';
import { VisitPlannerModalComponent } from './shared/components/visit-planner-modal/visit-planner-modal.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    PreloaderComponent,
    HeaderComponent,
    HomeComponent,
    AiAssistantComponent,
    VisitPlannerModalComponent
  ],
  template: `
    <app-preloader></app-preloader>
    <a class="skip-link" href="#contenido-principal">Saltar al contenido principal</a>
    <app-header></app-header>
    <app-home></app-home>
    <app-ai-assistant></app-ai-assistant>
    <app-visit-planner-modal></app-visit-planner-modal>
  `,
  styles: [`
    .skip-link {
      position: absolute;
      top: -100px;
      left: 1rem;
      z-index: 2000;
      padding: 0.75rem 1.25rem;
      background: var(--accent);
      color: var(--accent-contrast);
      border-radius: var(--radius-sm);
      font-size: var(--text-sm);
      font-weight: 600;
      text-decoration: none;
      transition: top var(--trans-fast);
    }

    .skip-link:focus {
      top: 1rem;
    }
  `]
})
export class AppComponent {}
