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

themeButton.addEventListener('click', function () {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);   // remember the choice
  updateThemeButton();
});

updateThemeButton();


// ---------- Mobile menu ----------
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', open);
}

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
