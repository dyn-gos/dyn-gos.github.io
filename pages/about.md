---
layout: pagina
title: Quiénes somos
permalink: /about/
description: "El equipo de Dyngos: docentes e investigadores de distintas ciencias que crean juegos para aprender."
entrada: Dyngos crea juegos para aprender ciencia, dentro y fuera del aula.
fichas: geologia fisica-y-quimica genetica botanica-y-ecologia biologia informatica
---

<section class="fila descripcion" markdown="1">
## La red

<div markdown="1">
Esta red surge de la inquietud por crear recursos docentes de calidad de un grupo de docentes pertenecientes a distintas áreas de las Ciencias Experimentales. Nos une nuestra amistad, forjada en las aulas y los laboratorios de la Universidad de Granada, y nuestra pasión por la innovación docente, la divulgación científica, los juegos de mesa y la ludificación de la ciencia.

DyNGoS (Dynamic Network for Gamification of Science) es una red interdisciplinar que diseña, difunde y valida juegos para la enseñanza y la divulgación de las ciencias.
</div>
</section>

<section class="fila">
<h2>El equipo</h2>
<ul class="equipo" role="list">
{%- for p in site.data.equipo %}
<li>
  {% include ficha.html ficha=p.ficha fondo="claro" %}
  <div>
    <h3>{{ p.nombre }}</h3>
    <p class="especialidad">{{ p.especialidad }}</p>
    {{ p.afiliacion | markdownify | strip }}
    {% if p.web %}<p><a href="{{ p.web }}" target="_blank" rel="noopener">{{ p.web | remove: "https://" | remove: "http://" | remove: "www." | remove: "/" }}</a></p>{% endif %}
  </div>
</li>
{%- endfor %}
</ul>
</section>
