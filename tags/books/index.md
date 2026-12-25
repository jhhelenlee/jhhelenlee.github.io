---
layout: blog-topic
title: Books
tag: books
permalink: /blog/books/
---

{% include title-only-toggle.html %}

{% assign tagged_posts = site.posts | where_exp: "post", "post.tags contains 'books'" %}
<div class="entries-list" id="blog-post-list">
{% for post in tagged_posts %}
  {% include archive-single.html type="list" %}
{% endfor %}
</div>
