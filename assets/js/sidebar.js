document.addEventListener('DOMContentLoaded', function() {
  const links = Array.from(document.querySelectorAll('.sidebar a[href^="#"]'));
  const navList = document.querySelector('.sidebar nav ul');
  const mobileNavigation = window.matchMedia('(max-width: 768px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function revealActiveLink(activeLink) {
    if (!navList || !mobileNavigation.matches) {
      return;
    }

    const listBounds = navList.getBoundingClientRect();
    const linkBounds = activeLink.getBoundingClientRect();
    const isVisible = linkBounds.left >= listBounds.left && linkBounds.right <= listBounds.right;

    if (isVisible) {
      return;
    }

    const targetPosition = navList.scrollLeft
      + linkBounds.left
      - listBounds.left
      - (navList.clientWidth - linkBounds.width) / 2;

    navList.scrollTo({
      left: Math.max(0, targetPosition),
      behavior: reducedMotion.matches ? 'auto' : 'smooth'
    });
  }

  function setActiveLink(activeLink) {
    if (!activeLink) {
      return;
    }

    links.forEach(link => link.removeAttribute('aria-current'));
    activeLink.setAttribute('aria-current', 'location');
    revealActiveLink(activeLink);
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
