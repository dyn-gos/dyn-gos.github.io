---
layout: pagina
title: Juegos
permalink: /juegos/
description: "Los juegos de Dyngos para aprender ciencia: Mendelius, Science's Up! y Territory."
entrada: En esta web puedes encontrar todos los juegos que hemos desarrollado hasta el momento.
fichas: genetica fisica-y-quimica botanica-y-ecologia
---

<ul class="lista-juegos" role="list">
{%- for juego in site.portfolio %}
<li>
  <img src="{{ juego.logo | relative_url }}" alt="" width="900" height="650"{% unless forloop.first %} loading="lazy"{% endunless %}>
  <div>
    <h2><a href="{{ juego.url | relative_url }}">{{ juego.title }}</a></h2>
    <p class="frase">{{ juego.frase }}</p>
    <p>{{ juego.resumen }}</p>
    <span class="boton oscuro" aria-hidden="true">Ver el juego</span>
  </div>
</li>
{%- endfor %}
</ul>
