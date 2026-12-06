---
title: Sitemap
layout: base.njk
eleventyNavigation:
  key: Sitemap
  parent: Website Meta
  excerpt: A list of (almost) every single page on my website.
---

{#
{% set navPages = collections.all | eleventyNavigation %}
{{ collections.all | eleventyNavigation | eleventyNavigationToHtml | safe }}
#}

{{ eleventyNavigation.excerpt }} 

Still can't find what your looking for? You can search this site by pasting `site:{{siteMeta.siteUrl }} keyword` into your search enguine of choice.

{% set navPages = collections.all | eleventyNavigation %}
{% macro renderNavListItem(entry) -%}
{% if not entry.hide %}
<li{% if entry.url == page.url %} class="my-active-class"{% endif %}>
  <a href="{{ entry.url }}">{{ entry.title }}</a>
{%- if entry.children.length -%}
  <ul>
    {%- for child in entry.children %}{{ renderNavListItem(child) }}{% endfor -%}
  </ul>
{%- endif -%}
</li>
{% endif %}
{%- endmacro %}

<ul>
  <li><a href="/">Home</a></li>
{%- for entry in navPages %}{{ renderNavListItem(entry) }}{%- endfor -%}
</ul>