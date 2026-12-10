// Dharma Circle - shared UI behaviour
(function () {
  var btn = document.getElementById('backToTop');
  if (!btn) return;
  function update() { btn.classList.toggle('show', window.scrollY > 400); }
  window.addEventListener('scroll', update, { passive: true });
  update();
  btn.addEventListener('click', function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
})();
