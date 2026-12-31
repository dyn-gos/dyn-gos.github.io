# Web de Dyngos

Código de <https://dyn-gos.github.io>. GitHub Pages la compila con Jekyll desde la rama `master`; no hay flujos propios.

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Titular y texto de la portada | `index.md` |
| Los cuatro objetivos | `_data/mision.yml` |
| Personas del equipo | `_data/equipo.yml` |
| Texto de «Quiénes somos» | `pages/about.md` |
| Publicaciones | `pages/publications.md` |
| Los juegos | `_portfolio/`, un archivo por juego |
| Correo, YouTube, GitHub y menú | `_config.yml` |
| Colores y diseño | `assets/css/dyngos.css` |

Para añadir un juego, copia un archivo de `_portfolio/`, cambia sus datos y guarda su logo (900 × 650) en `assets/img/juegos/`. Aparecerá solo en la portada y en la página de juegos.

## Verla en tu ordenador

```bash
bundle install
bundle exec jekyll serve
```

## Privacidad

La web no usa cookies ni carga nada de terceros. Los vídeos se piden a `youtube-nocookie.com` solo cuando alguien pulsa la carátula.

## Licencias

- Fuente Lexend: SIL Open Font License 1.1 (`assets/fonts/lexend/OFL.txt`).
- Hasta 2026 la web usó el tema [Type on Strap](https://github.com/sylhare/Type-on-Strap), de Sylhare, con licencia MIT. Se conserva su `LICENSE`, que cubre el código de ese tema en el historial del repositorio.
