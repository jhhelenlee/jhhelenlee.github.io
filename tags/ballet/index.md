---
layout: blog-topic
title: Ballet
tag: ballet
permalink: /blog/ballet/
---

{% include title-only-toggle.html %}

{% assign tagged_posts = site.posts | where_exp: "post", "post.tags contains 'ballet'" %}
<div class="entries-list" id="blog-post-list">
{% for post in tagged_posts %}
  {% include archive-single.html type="list" %}
{% endfor %}
</div>
