import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="site-footer">
      <div class="footer-glow" aria-hidden="true"></div>

      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="brand-lockup">
              <img src="img/logo.png" alt="Logo IDD Plenitud de Vida" width="32" height="32" loading="lazy">
              <span class="brand-title">IDD Plenitud de Vida</span>
            </div>
            <p>
              Una comunidad apasionada por Jesús, comprometida con la verdad bíblica
              y la transformación familiar en Armenia, Quindío.
            </p>
          </div>

          <div class="footer-col">
            <h4>Navegación</h4>
            <ul>
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#reuniones">Horarios</a></li>
              <li><a href="#nosotros">Nosotros</a></li>
              <li><a href="#ministerios">Ministerios</a></li>
              <li><a href="#contacto">Contacto</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h4>Visítanos</h4>
            <p class="footer-info">
              Domingos · 10:30 AM<br>
              Calle 22 #30-42, Barrio Las Américas<br>
              Armenia, Quindío
            </p>
            <a
              href="https://wa.me/573113421284?text=%C2%A1Dios%20le%20bendiga%20Pastor!%20Deseo%20conocer%20m%C3%A1s%20sobre%20la%20iglesia%20IDD%20Plenitud%20de%20Vida.%20Vengo%20desde%20su%20sitio%20web."
              target="_blank"
              rel="noopener noreferrer"
              class="footer-link-accent"
            >
              WhatsApp directo ↗
            </a>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© {{ currentYear }} Iglesia IDD Plenitud de Vida. Todos los derechos reservados.</p>
          <span class="footer-loc">Armenia, Quindío · Colombia</span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .site-footer {
      position: relative;
      background: var(--bg-primary);
      border-top: 1px solid var(--border);
      padding-top: var(--space-16);
      overflow: hidden;
    }

    .footer-glow {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: min(640px, 85%);
      height: 1px;
      background: var(--beam-gradient);
      box-shadow: 0 0 24px var(--accent-glow);
      pointer-events: none;
    }

    .footer-grid {
      display: grid;
      grid-template-columns: 1.4fr 0.75fr 1fr;
      gap: var(--space-10);
      padding-bottom: var(--space-12);
    }

    .brand-lockup {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      margin-bottom: var(--space-4);
    }

    .brand-lockup img {
      width: 32px;
      height: 32px;
      border-radius: var(--radius-full);
      object-fit: cover;
      border: 1px solid var(--accent-border);
    }

    .brand-title {
      font-family: var(--font-display);
      font-size: var(--text-lg);
      font-weight: 600;
      color: var(--text-primary);
    }

    .footer-brand p {
      font-size: var(--text-sm);
      color: var(--text-secondary);
      max-width: 38ch;
      line-height: 1.65;
    }

    .footer-col h4 {
      font-family: var(--font-sans);
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent);
      margin-bottom: var(--space-4);
    }

    .footer-col ul {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .footer-col a {
      font-size: var(--text-sm);
      color: var(--text-secondary);
      text-decoration: none;
      transition: color var(--trans-fast);
    }

    .footer-col a:hover {
      color: var(--text-primary);
    }

    .footer-info {
      font-size: var(--text-sm);
      line-height: 1.7;
      color: var(--text-secondary);
      margin-bottom: var(--space-4);
    }

    .footer-link-accent {
      display: inline-flex;
      align-items: center;
      color: var(--accent) !important;
      font-weight: 600;
    }

    .footer-link-accent:hover {
      color: var(--accent-hover) !important;
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .footer-bottom {
      border-top: 1px solid var(--border);
      padding: var(--space-6) 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: var(--space-3);
    }

    .footer-bottom p,
    .footer-loc {
      font-size: var(--text-xs);
      color: var(--text-muted);
    }

    @media (max-width: 780px) {
      .footer-grid {
        grid-template-columns: 1fr;
        gap: var(--space-8);
      }
    }
  `]
})
export class FooterComponent {
  currentYear = new Date().getFullYear();
}
