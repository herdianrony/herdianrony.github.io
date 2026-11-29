---
title: Catatan — Rony Herdian
description: Catatan singkat tentang proses membangun produk dan belajar teknologi.
layout: layouts/base
---

<section class="page-intro container">
  <p class="eyebrow">Tulisan & pemikiran</p>
  <h1>Catatan dari proses <em>membangun.</em></h1>
  <p class="lead">Hal-hal yang saya pelajari, pertanyaan yang sedang saya pikirkan, dan ide yang ingin saya simpan.</p>
</section>

<section class="container">
  <ul class="note-list">
    {% for note in collections.notes %}
    <li>
      <div>
        <a href="{{ note.url }}">{{ note.data.title }}</a>
        <p>{{ note.date | date: "%d %B %Y" }}</p>
      </div>
    </li>
    {% endfor %}
  </ul>
</section>