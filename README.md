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
| Correo, YouTube y GitHub | `_config.yml` |
| Colores y diseño | `assets/css/dyngos.css` |

Para añadir un juego, copia un archivo de `_portfolio/` y otro de `_portfolio_en/`, cambia sus datos y guarda su logo (900 × 650) en `assets/img/juegos/`. Aparecerá solo en la portada y en la página de juegos.

## Los dos idiomas

La web está en español (`/`) y en inglés (`/en/`). Cada página enlaza con su traducción. **Al cambiar algo en un idioma, cámbialo también en el otro:**

| Español | Inglés |
|---|---|
| `index.md`, `pages/` | `en/` |
| `_portfolio/` | `_portfolio_en/` (mismo nombre de archivo) |
| `_data/mision.yml`, `_data/equipo.yml` | mismo archivo, campos acabados en `_en` |
| `_data/textos.yml` (menú, botones, títulos), bloque `es` | mismo archivo, bloque `en` |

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
