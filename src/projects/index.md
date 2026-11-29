---
title: Proyek — Rony Herdian
description: Beberapa proyek, eksperimen, dan produk digital yang sedang saya bangun.
layout: layouts/base
---

<section class="page-intro container">
  <p class="eyebrow">Pilihan karya</p>
  <h1>Proyek yang sedang saya <em>bangun.</em></h1>
  <p class="lead">Kumpulan produk, sistem, dan eksperimen. Sebagian masih dalam pengembangan, sebagian lainnya masih berupa eksplorasi ide.</p>
</section>

<section class="container">
  <ul class="project-list">
    {% for project in collections.projects %}
    <li>
      <div>
        <a href="{{ project.url }}">{{ project.data.title }}</a>
        <p>{{ project.data.description }}</p>
      </div>
      <span class="eyebrow">{{ project.data.status }}</span>
    </li>
    {% endfor %}
  </ul>
</section>