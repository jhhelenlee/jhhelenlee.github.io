---
layout: archive
title: Books
tag: books
permalink: /blog/books/
---

[&larr; Back to Blog](/blog/) 

{% assign tagged_posts = site.posts | where_exp: "post", "post.tags contains 'books'" %}
{% for post in tagged_posts %}
  {% include archive-single.html type="list" %}
{% endfor %}
