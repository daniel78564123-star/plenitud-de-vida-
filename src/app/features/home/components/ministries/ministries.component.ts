import { Component } from '@angular/core';

interface Ministry {
  tag: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

@Component({
  selector: 'app-ministries',
  standalone: true,
  imports: [],
  template: `
    <div class="ministries-section">
      <div class="container">
        <div class="section-header">
          <span class="section-eyebrow">Ministerios</span>
          <h2>Un lugar para cada etapa</h2>
          <p>
            Espacios pensados para crecer en comunidad, servir con propósito y fortalecer tu fe
            junto a personas en tu misma etapa de vida.
          </p>
        </div>

        <div class="ministries-grid">
          @for (item of visualMinistries; track item.title) {
            <article class="ministry-card">
              <div class="card-media">
                <img [src]="item.image" [alt]="item.alt" loading="lazy" width="540" height="340">
                <div class="media-overlay" aria-hidden="true"></div>
                <span class="card-pill">{{ item.tag }}</span>
              </div>
              <div class="card-body">
                <h3>{{ item.title }}</h3>
                <p>{{ item.description }}</p>
              </div>
            </article>
          }
        </div>

        <article class="groups-banner">
          <div class="groups-glow" aria-hidden="true"></div>
          <div class="groups-icon" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div class="groups-copy">
            <span class="groups-tag">Comunidad en casas</span>
            <h3>Grupos de Vida</h3>
            <p>
              El cuidado mutuo sucede en las casas. Encuentra una familia espiritual cerca de ti
              para compartir la Palabra y caminar acompañados.
            </p>
          </div>
        </article>
      </div>
    </div>
  `,
  styles: [`
    .ministries-section {
      padding: var(--section-py) 0;
    }

    .ministries-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--space-6);
      margin-bottom: var(--space-6);
    }

    .ministry-card {
      background: var(--bg-elevated);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: var(--specular-top), var(--shadow-xs);
      transition: transform var(--trans-suave), border-color var(--trans-suave), box-shadow var(--trans-suave);
    }

    .ministry-card:hover {
      transform: translateY(-4px);
      border-color: var(--accent-border);
      box-shadow: var(--specular-top), var(--shadow-md);
    }

    .card-media {
      position: relative;
      aspect-ratio: 16 / 10;
      overflow: hidden;
      background: var(--bg-secondary);
      border-bottom: 1px solid var(--border);
    }

    .card-media img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 550ms var(--ease-premium);
    }

    .ministry-card:hover .card-media img {
      transform: scale(1.045);
    }

    .media-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(7, 10, 18, 0.45) 0%, transparent 48%);
      pointer-events: none;
    }

    .card-pill {
      position: absolute;
      top: 14px;
      left: 14px;
      padding: 0.35rem 0.8rem;
      border-radius: var(--radius-full);
      background: rgba(7, 10, 18, 0.68);
      border: 1px solid rgba(255, 255, 255, 0.18);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      font-size: 0.72rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: #7dd3fc;
    }

    .card-body {
      padding: var(--space-6) var(--space-8);
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .card-body h3,
    .groups-copy h3 {
      font-size: var(--text-xl);
      color: var(--text-primary);
    }

    .card-body p,
    .groups-copy p {
      font-size: var(--text-sm);
      line-height: 1.65;
      color: var(--text-secondary);
      margin: 0;
    }

    .groups-banner {
      position: relative;
      overflow: hidden;
      background: var(--bg-elevated);
      border: 1px solid var(--accent-border);
      border-radius: var(--radius-xl);
      padding: var(--space-8);
      display: flex;
      align-items: center;
      gap: var(--space-6);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      box-shadow: var(--specular-top), var(--shadow-sm);
    }

    .groups-glow {
      position: absolute;
      right: -80px;
      top: -80px;
      width: 280px;
      height: 280px;
      border-radius: 50%;
      background: radial-gradient(circle, var(--orb-1) 0%, transparent 70%);
      filter: blur(28px);
      pointer-events: none;
    }

    .groups-icon {
      position: relative;
      z-index: 1;
      width: 56px;
      height: 56px;
      border-radius: var(--radius-md);
      background: var(--accent-soft);
      border: 1px solid var(--accent-border);
      color: var(--accent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 0 24px var(--accent-glow);
    }

    .groups-copy {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: var(--space-1);
    }

    .groups-tag {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--accent);
    }

    .groups-copy p {
      max-width: 68ch;
      margin-top: var(--space-1);
    }

    @media (max-width: 820px) {
      .ministries-grid {
        grid-template-columns: 1fr;
      }

      .card-body {
        padding: var(--space-6);
      }

      .groups-banner {
        flex-direction: column;
        align-items: flex-start;
        padding: var(--space-6);
      }
    }
  `]
})
export class MinistriesComponent {
  readonly visualMinistries: Ministry[] = [
    {
      tag: 'Infantil',
      title: 'PleniKids',
      description: 'No somos una guardería, somos una iglesia para niños. Enseñamos a los pequeños a amar a Dios de forma creativa y segura mientras disfrutas del servicio.',
      image: 'img/kids.jpg',
      alt: 'Ministerio infantil PleniKids'
    },
    {
      tag: 'Próxima generación',
      title: 'Juventud Plena',
      description: 'Espacio para adolescentes y universitarios con respuestas bíblicas para los retos actuales, amistades genuinas y formación de nuevos líderes.',
      image: 'img/juventud.jpg',
      alt: 'Ministerio de jóvenes Juventud Plena'
    },
    {
      tag: 'Familia',
      title: 'Matrimonios y Hogar',
      description: 'Mentoría, talleres de crianza, consejería prematrimonial y espacios de restauración para fortalecer el núcleo familiar con principios bíblicos.',
      image: 'img/matrimonios.jpg',
      alt: 'Ministerio de matrimonios y familias'
    },
    {
      tag: 'Adoración',
      title: 'Worship & Artes',
      description: 'Expresando nuestra fe con excelencia creativa, sensibilidad y servicio en cada encuentro.',
      image: 'img/IDDarmenia.jpg',
      alt: 'Equipo de alabanza Worship y Artes'
    }
  ];
}
