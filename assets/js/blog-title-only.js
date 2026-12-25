(function () {
  var button = document.querySelector('.blog-title-only');
  var list = document.getElementById('blog-post-list');
  if (!button || !list) return;

  button.hidden = false;
  button.addEventListener('click', function () {
    var titleOnly = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(titleOnly));
    list.classList.toggle('is-title-only', titleOnly);
  });
}());
