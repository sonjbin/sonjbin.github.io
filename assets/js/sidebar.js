document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.sidebar a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    });
  });
});
