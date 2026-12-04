// Siddhartha Sinha · Portfolio
// Two small features: the dark/light toggle and the mobile menu.
// The starting theme is already set by the script in <head>.

// ---------- Theme toggle ----------
const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');

// Tell screen readers whether dark mode is on
function updateThemeButton() {
  themeButton.setAttribute('aria-pressed', root.dataset.theme === 'dark');
}

function applyTheme(theme) {
  root.dataset.theme = theme;
  localStorage.setItem('theme', theme);   // remember the choice
  updateThemeButton();
}

themeButton.addEventListener('click', function () {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Older browsers (no View Transitions) or users who turned off
  // animations: just switch instantly.
  if (!document.startViewTransition || reduceMotion) {
    applyTheme(next);
    return;
  }

  // Find the centre of the button, and how big the circle must grow
  // to cover the whole screen from there.
  const box = themeButton.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  // The browser takes a picture of the old page, applies the new theme,
  // then we reveal the new page through a growing circle.
  const transition = document.startViewTransition(function () {
    applyTheme(next);
  });

  transition.ready.then(function () {
    root.animate(
      { clipPath: [
        'circle(0px at ' + x + 'px ' + y + 'px)',
        'circle(' + radius + 'px at ' + x + 'px ' + y + 'px)'
      ] },
      { duration: 550, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
    );
  });
});

updateThemeButton();


// ---------- Mobile menu ----------
// Only the main page has a menu (thanks.html and 404.html don't),
// so check the elements exist before using them.
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', open);
}

if (menuButton && nav) {
  menuButton.addEventListener('click', function () {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  // Close the menu after choosing a link
  nav.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') setMenu(false);
  });

  // Close the menu with the Escape key and return focus to the button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menuButton.focus();
    }
  });
}


// ---------- Highlight the current section in the nav ----------
// IntersectionObserver tells us when a section reaches the middle
// of the screen; we then mark the matching nav link.
const navLinks = document.querySelectorAll('.site-nav a');
const sections = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window && navLinks.length) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      navLinks.forEach(function (link) {
        const isCurrent = link.getAttribute('href') === '#' + entry.target.id;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'true');   // for screen readers
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });   // a thin band across the middle of the screen

  sections.forEach(function (section) {
    observer.observe(section);
  });
}
