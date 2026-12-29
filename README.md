# Angélica Solís · Portafolio

CV online en español construido con React, Vite, Tailwind CSS y Lucide. Incluye proyectos en producción, demos públicos de GitHub y el CV en PDF.

## Desarrollo local

Con Node.js 24, desde la raíz del repositorio:

```sh
npm ci
npm run dev
```

Para revisar la compilación estática:

```sh
npm run build
npm run preview
```

## Estructura

```text
.github/workflows/pages.yml    Compilación y publicación en GitHub Pages
public/
  capturas/                   Capturas WebP de proyectos y demos
  retrato-angelica.webp        Retrato optimizado con fondo transparente
  CV-ING.ANGELICA.SOLIS_.pdf    CV descargable
  favicon-angelica-32.png      Favicon de la caricatura (32 px)
  favicon-angelica-64.png      Favicon y caricatura de la barra de navegación
src/
  english.js                   Traducciones al inglés
  main.jsx                     Componentes y secciones de la página
  profile.js                   Proyectos, demos, trayectoria y enlaces
  styles.css                   Tailwind y estilos del portafolio
index.html                     HTML base y metadatos
package.json                   Dependencias y comandos
package-lock.json              Versiones reproducibles
vite.config.js                 Plugins y rutas relativas para Pages
```

## GitHub Pages

En el repositorio, abre **Settings → Pages → Build and deployment** y selecciona **GitHub Actions** como fuente. El flujo publica `dist/` con cada push a `main`. Si ya subiste el código, también puedes iniciar el flujo manualmente desde **Actions → Publicar en GitHub Pages**. Consulta la [configuración oficial de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

La URL prevista es [adsh30.github.io/CV-PORTAFOLIO](https://adsh30.github.io/CV-PORTAFOLIO/). Para cambiar los textos o los enlaces de proyectos y demos, edita `src/profile.js`.
