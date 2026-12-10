// Siddhartha Sinha · Portfolio animations
//
// Libraries are used only where plain CSS/JS would get messy:
//   GSAP + ScrollTrigger + SplitText → hero intro, photo parallax, progress bar
//   anime.js                         → terminal typing + test counter
//                                      (loaded only when the terminal gets close)
// Simpler effects (header shadow, scroll reveal, skill tags, floating chips,
// button hover) are plain CSS + main.js.
//
// Everything here is extra: the page works and reads fine without it.
// People who turn off animations in their system settings get no motion.

(function () {
  const root = document.documentElement;

  // If a library failed to load, show the page as it is
  if (!window.gsap || !window.ScrollTrigger) {
    root.classList.remove('motion');
    return;
  }

  gsap.registerPlugin(ScrollTrigger, SplitText);


  // Load anime.js on demand. It's only used by the HRMS terminal, far down
  // the page, so visitors who never scroll that far never download it.
  // Returns a promise; calling it again reuses the same download.
  let animeLoading = null;

  function loadAnime() {
    if (!animeLoading) {
      animeLoading = new Promise(function (resolve, reject) {
        const script = document.createElement('script');
        script.src = 'js/vendor/anime.min.js';
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
      });
    }
    return animeLoading;
  }


  // ---------- Always on (not really "motion") ----------

  // Reading progress bar: grows from 0 to full width as you scroll the page
  gsap.fromTo('.scroll-progress',
    { scaleX: 0 },
    { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } }
  );


  // ---------- Motion (skipped when reduced motion is on) ----------

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: reduce)', function () {
    root.classList.remove('motion');
  });

  mm.add('(prefers-reduced-motion: no-preference)', function () {

    // ===== 1. Hero intro (GSAP timeline) =====

    // Split the headline into lines; each line slides up from behind a mask.
    // (Lines, not words, so the gradient italic words stay whole.)
    const split = SplitText.create('.hero h1', { type: 'lines', mask: 'lines' });

    const intro = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } });

    intro
      .from('.hero .badge', { y: 16, opacity: 0, duration: 0.5 })
      // Background grid and cubes fade in slowly behind everything
      .from('.hero-bg', { opacity: 0, duration: 1.8, ease: 'power1.out' }, 0)
      .from(split.lines, {
        yPercent: 110, duration: 1, stagger: 0.12,
        // put the headline back to normal text so it re-wraps on resize
        onComplete: function () { split.revert(); }
      }, '-=0.2')
      .from('.hero-lead', { y: 20, opacity: 0 }, '-=0.55')
      // Photo frame wipes open from the bottom while the photo settles
      .fromTo('.hero-photo-frame',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.out', clearProps: 'clipPath' }, 0.2)
      .from('.hero-photo', { scale: 1.15, duration: 1.4 }, 0.2)
      .from('.hero-dots', { opacity: 0, scale: 0.9, duration: 1.2 }, 0.3)
      // (after this, the chips float with a CSS animation)
      .from('.chip', {
        opacity: 0, scale: 0.6, y: 20, stagger: 0.12,
        ease: 'back.out(1.7)', clearProps: 'transform'
      }, 0.8)
      .from('.hero-actions .btn', { y: 20, opacity: 0, stagger: 0.08, clearProps: 'transform' }, 0.9)
      .from('.stack-strip li', { y: 12, opacity: 0, stagger: 0.05, duration: 0.5 }, 1.0);

    // The "from" states above are now applied, so the CSS hiding can go
    root.classList.remove('motion');

    // Gentle parallax: the photo drifts up a little as you scroll past the hero
    gsap.to('.hero-visual', {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });


    // ===== 2. Terminal (anime.js): types the command, then counts the test results up =====

    const terminal = document.querySelector('.case-study .terminal');
    if (terminal) {
      const cmd = terminal.querySelector('.t-cmd');
      const result = terminal.querySelector('.t-result');
      const counts = terminal.querySelectorAll('.t-count');
      const fullCommand = cmd.textContent;
      const finalNumbers = Array.from(counts, function (el) { return Number(el.textContent); });

      cmd.textContent = '';
      result.style.opacity = '0';

      // If anime.js can't be loaded, just show the finished terminal
      function showFinished() {
        cmd.textContent = fullCommand;
        result.style.opacity = '1';
      }

      // Start downloading when the terminal is still about a screen away,
      // so it's usually ready by the time the typing should start
      ScrollTrigger.create({
        trigger: terminal,
        start: 'top bottom+=800',
        once: true,
        onEnter: function () { loadAnime().catch(showFinished); }
      });

      ScrollTrigger.create({
        trigger: terminal,
        start: 'top 80%',
        once: true,
        onEnter: function () {
          loadAnime().then(typeCommand, showFinished);
        }
      });

      // Type the command one letter at a time, then count the numbers up
      function typeCommand() {
        const typing = { chars: 0 };
        anime.animate(typing, {
          chars: fullCommand.length,
          duration: fullCommand.length * 55,
          ease: 'linear',
          onUpdate: function () {
            cmd.textContent = fullCommand.slice(0, Math.round(typing.chars));
          },
          onComplete: function () {
            result.style.opacity = '1';
            counts.forEach(function (el, i) {
              const n = { value: 0 };
              anime.animate(n, {
                value: finalNumbers[i],
                duration: 1200,
                ease: 'outExpo',
                onUpdate: function () { el.textContent = Math.round(n.value); }
              });
            });
          }
        });
      }
    }

    // Cleanup when the user switches to reduced motion while the page is open
    return function () {
      split.revert();
    };
  });
})();
