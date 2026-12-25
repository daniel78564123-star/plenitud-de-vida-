import { Component } from '@angular/core';
import { HeroComponent } from './components/hero/hero.component';
import { MeetingsComponent } from './components/meetings/meetings.component';
import { AboutComponent } from './components/about/about.component';
import { MinistriesComponent } from './components/ministries/ministries.component';
import { NextStepsComponent } from './components/next-steps/next-steps.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from '../../core/components/footer/footer.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    MeetingsComponent,
    AboutComponent,
    MinistriesComponent,
    NextStepsComponent,
    ContactComponent,
    FooterComponent
  ],
  template: `
    <main id="contenido-principal" class="home-main">
      <app-hero></app-hero>

      <section id="reuniones" class="home-section alt">
        <app-meetings></app-meetings>
      </section>

      <section id="nosotros" class="home-section">
        <app-about></app-about>
      </section>

      <section id="ministerios" class="home-section alt">
        <app-ministries></app-ministries>
      </section>

      <section id="proximos-pasos" class="home-section">
        <app-next-steps></app-next-steps>
      </section>

      <section id="contacto" class="home-section alt">
        <app-contact></app-contact>
      </section>

      <app-footer></app-footer>
    </main>
  `,
  styles: [`
    .home-main {
      overflow-x: clip;
    }

    .home-section {
      position: relative;
      background-color: var(--bg-primary);
      border-top: 1px solid var(--border);
    }

    .home-section::before {
      content: '';
      position: absolute;
      top: -1px;
      left: 50%;
      transform: translateX(-50%);
      width: min(560px, 68%);
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--accent-border), transparent);
      pointer-events: none;
    }

    .home-section.alt {
      background-color: var(--bg-secondary);
    }
  `]
})
export class HomeComponent {}
