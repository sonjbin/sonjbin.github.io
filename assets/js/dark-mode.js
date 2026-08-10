document.addEventListener('DOMContentLoaded', function () {
  const toggleButton = document.getElementById('dark-mode-toggle');
  const html = document.documentElement;
  const colorSchemeQuery = window.matchMedia
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

  if (!toggleButton) {
    return;
  }

  function getSavedTheme() {
    try {
      return localStorage.getItem('theme');
    } catch (error) {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      // The selected theme still applies for the current page.
    }
  }

  function updateToggle() {
    const isDarkMode = html.classList.contains('dark');

    toggleButton.setAttribute('aria-pressed', isDarkMode.toString());
    toggleButton.setAttribute('aria-label', isDarkMode ? 'Switch to light mode' : 'Switch to dark mode');
  }

  updateToggle();

  toggleButton.addEventListener('click', () => {
    const isDarkMode = html.classList.toggle('dark');

    saveTheme(isDarkMode ? 'dark' : 'light');
    updateToggle();
  });

  function handleColorSchemeChange(event) {
    if (getSavedTheme() === null) {
      html.classList.toggle('dark', event.matches);
      updateToggle();
    }
  }

  if (colorSchemeQuery) {
    if (colorSchemeQuery.addEventListener) {
      colorSchemeQuery.addEventListener('change', handleColorSchemeChange);
    } else {
      colorSchemeQuery.addListener(handleColorSchemeChange);
    }
  }
});
