# IDD Plenitud de Vida — Sitio Web Oficial

Sitio web oficial de la iglesia **IDD Plenitud de Vida** (Armenia, Quindío, Colombia), construido con **Angular 18** (componentes standalone) con soporte completo para modo claro y modo oscuro, SEO local y diseño responsive.

## Desarrollo local

```bash
npm install
npm start
```

Abre `http://localhost:4200/` en tu navegador.

## Compilar para producción

```bash
npm run build
```

Los archivos finales de producción se generan en:

```text
dist/idd-plenitud-web/browser/
```

## Despliegue

### Opción A — Hostinger (Hosting compartido)
1. Ejecuta `npm run build` en tu terminal.
2. Sube **todo el contenido** de `dist/idd-plenitud-web/browser/` dentro de `public_html/` (incluyendo el archivo oculto `.htaccess`, que ya configura HTTPS, caché, GZIP y rutas SPA).

### Opción B — Vercel
1. Conecta el repositorio en Vercel (o ejecuta `vercel --prod`).
2. `vercel.json` ya está configurado con `npm run build`, carpeta de salida `dist/idd-plenitud-web/browser`, caché de imágenes y cabeceras de seguridad.

## Al conectar el dominio definitivo

Reemplaza `https://iddplenitud.org` por tu dominio real en:
- `src/index.html` (`canonical`, `og:url`, `og:image`, `twitter:image` y Schema.org `url`/`image`)
- `public/robots.txt`
- `public/sitemap.xml`
