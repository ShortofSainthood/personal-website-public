---
title: Website Meta
layout: base.njk
eleventyNavigation:
  key: Website Meta
  order: 20
  excerpt: Pages relating to the website itself. Mostly just housekeeping and technical jargon.
---

{{ eleventyNavigation.excerpt }}

{% set navPages = collections.all | eleventyNavigation("Website Meta") %}
{% macro renderNavListItem(entry) -%}
{% if not entry.hide %}
<li{% if entry.url == page.url %} class="my-active-class"{% endif %}>
  <a href="{{ entry.url }}">{{ entry.title }}</a>
</li>
{% endif %}
{%- endmacro %}

<ul>
{%- for entry in navPages %}{{ renderNavListItem(entry) }}{%- endfor -%}
</ul>