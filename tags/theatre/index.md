---
layout: blog-topic
title: Theatre
tag: theatre
permalink: /blog/theatre/
---

{% include title-only-toggle.html %}

{% assign tagged_posts = site.posts | where_exp: "post", "post.tags contains 'theatre'" %}
<div class="entries-list" id="blog-post-list">
{% for post in tagged_posts %}
  {% include archive-single.html type="list" %}
{% endfor %}
</div>
