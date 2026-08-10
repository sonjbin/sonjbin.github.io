document.addEventListener('DOMContentLoaded', function() {
  const links = Array.from(document.querySelectorAll('.sidebar a[href^="#"]'));

  function setActiveLink(activeLink) {
    links.forEach(link => link.removeAttribute('aria-current'));
    activeLink.setAttribute('aria-current', 'location');
  }

  links.forEach(link => {
    link.addEventListener('click', function () {
      setActiveLink(link);
    });
  });

  const hashLink = links.find(link => link.hash === window.location.hash);
  if (hashLink) {
    setActiveLink(hashLink);
  }

  if (!('IntersectionObserver' in window)) {
    return;
  }

  const observedSections = links
    .map(link => {
      const heading = document.querySelector(link.hash);
      return heading ? { link, section: heading.closest('.container') } : null;
    })
    .filter(item => item && item.section);

  const sectionLinks = new Map(
    observedSections.map(item => [item.section, item.link])
  );

  const observer = new IntersectionObserver(entries => {
    const visibleSections = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));

    if (visibleSections.length > 0) {
      setActiveLink(sectionLinks.get(visibleSections[0].target));
    }
  }, {
    rootMargin: '-15% 0px -70% 0px'
  });

  observedSections.forEach(item => observer.observe(item.section));
});
