---
layout: archive
title: "CV"
permalink: /cv/
author_profile: true
redirect_from:
  - /resume
---

{% include base_path %}

[Download my academic CV (PDF)](https://drive.google.com/file/d/1Ay1hWzACDLNuKZuzFZQ2OoxA0Ae9coiR/view?usp=sharing) · [GitHub copy](https://github.com/BDeMo/Academic-Resume/raw/refs/heads/main/Mingjia_Shi_CV.pdf)

Education
======
* Ph.D. in Computer Engineering, University of Virginia, 2025–present
* M.Eng. in Artificial Intelligence, Sichuan University, 2021–2024
* B.Eng. in Computer Science, Sichuan University, 2015–2019

Research and Industry Experience
======
* May–August 2026: AI R&D Intern, Nokia, Sunnyvale, CA. Robust long-context compression.
* January–July 2025: Research Intern, HoumoAI, Nanjing. Efficient AI and model parameter modeling.
* June 2023–January 2025: Research Intern, HPC-AI Lab, National University of Singapore. Efficient diffusion training and model acceleration.
* November 2023–January 2024: Research Intern, Lenovo, Beijing. Decentralized data analysis.
* June–August 2018: Research Intern, Lenovo, Chengdu. Decentralized data analysis systems.

Publications
======
{% assign dated_publications = site.publications | sort: 'date' | reverse %}
{% assign publication_groups = '0,1,2' | split: ',' %}
<ul>
{% for group in publication_groups %}
  {% assign priority = group | plus: 0 %}
  {% for post in dated_publications %}
    {% if post.author_priority == priority %}
      {% include archive-single-cv.html %}
    {% endif %}
  {% endfor %}
{% endfor %}
</ul>

<!-- Talks
======
  <ul>{% for post in site.talks reversed %}
    {% include archive-single-talk-cv.html  %}
  {% endfor %}</ul>
  
Teaching
======
  <ul>{% for post in site.teaching reversed %}
    {% include archive-single-cv.html %}
  {% endfor %}</ul>
  
Service and leadership
======
* Currently signed in to 43 different slack teams -->
