---
layout: archive
title: "Projects"
permalink: /projects/
author_profile: true
---

<div id="github-project-directory">
  {% for project in site.data.github_projects %}
  <section>
    <h2><a href="https://github.com/{{ project.slug | escape }}">{{ project.name | escape }}</a> <img src="https://img.shields.io/github/stars/{{ project.slug | escape }}?label=stars&amp;logo=github&amp;color=409ba5" alt="{{ project.name | escape }} GitHub stars" loading="lazy"></h2>
    <p>{{ project.description | escape }}</p>
  </section>
  {% endfor %}
</div>

[Browse public repositories on GitHub](https://github.com/BDeMo?tab=repositories)

<script defer src="{{ '/assets/js/most-starred-projects.js' | relative_url }}?v={{ site.github.build_revision }}"></script>
