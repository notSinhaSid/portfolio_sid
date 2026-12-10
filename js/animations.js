// Siddhartha Sinha · Portfolio animations
//
// Two libraries, each with its own job:
//   GSAP + ScrollTrigger + SplitText → the hero intro and everything tied to scrolling
//   anime.js                         → small effects: typing terminal, counters,
//                                      floating chips, springy buttons, skill tags
//
// Everything here is extra: the page works and reads fine without it.
// People who turn off animations in their system settings get no motion.

(function () {
  const root = document.documentElement;
  const header = document.querySelector('.site-header');

  // If a library failed to load, show the page as it is
  if (!window.gsap || !window.ScrollTrigger) {
    root.classList.remove('motion');
    return;
  }

  gsap.registerPlugin(ScrollTrigger, SplitText);
  const hasAnime = typeof window.anime !== 'undefined';


  // ---------- Always on (not really "motion") ----------

  // Header gets a border + shadow once you scroll a little
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: function (self) {
      header.classList.toggle('is-scrolled', self.scroll() > 40);
    }
  });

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
      .from('.chip', {
        opacity: 0, scale: 0.6, y: 20, stagger: 0.12,
        ease: 'back.out(1.7)', clearProps: 'transform'
      }, 0.8)
      .from('.hero-actions .btn', { y: 20, opacity: 0, stagger: 0.08, clearProps: 'transform' }, 0.9)
      .from('.stack-strip li', { y: 12, opacity: 0, stagger: 0.05, duration: 0.5 }, 1.0)
      .call(floatChips);   // when the intro ends, the chips start floating (anime.js)

    // The "from" states above are now applied, so the CSS hiding can go
    root.classList.remove('motion');

    // Gentle parallax: the photo drifts up a little as you scroll past the hero
    gsap.to('.hero-visual', {
      yPercent: -8,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });


    // ===== 2. Section titles slide in from the left =====

    gsap.utils.toArray('.section').forEach(function (section) {
      const head = section.querySelector('.section-head');
      if (!head) return;
      gsap.from(head.children, {
        x: -30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: section, start: 'top 80%', once: true }
      });
    });


    // ===== 3. Content fades up as it reaches the screen =====
    // ScrollTrigger.batch groups items that arrive together, so they stagger nicely

    const revealItems = [
      '.about-text p', '.facts',
      '.case-study', '.case-block', '.project-grid .card',
      '.publication', '.contact-form', '.contact-links li'
    ].join(', ');

    gsap.set(revealItems, { opacity: 0, y: 40 });

    ScrollTrigger.batch(revealItems, {
      start: 'top 88%',
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, {
          opacity: 1, y: 0, stagger: 0.1, duration: 0.8,
          ease: 'power3.out', clearProps: 'transform'
        });
      }
    });


    // ===== 4. anime.js effects =====
    if (!hasAnime) return;

    // Skill tags pop in one after another when the Skills section arrives
    gsap.set('.skill-group .tags li', { opacity: 0 });
    ScrollTrigger.create({
      trigger: '#skills',
      start: 'top 75%',
      once: true,
      onEnter: function () {
        anime.animate('.skill-group .tags li', {
          opacity: [0, 1],
          translateY: [14, 0],
          scale: [0.9, 1],
          delay: anime.stagger(35),
          duration: 550,
          ease: 'outBack'
        });
      }
    });

    // Terminal: types the command, then counts the test results up
    const terminal = document.querySelector('.case-study .terminal');
    if (terminal) {
      const cmd = terminal.querySelector('.t-cmd');
      const result = terminal.querySelector('.t-result');
      const counts = terminal.querySelectorAll('.t-count');
      const fullCommand = cmd.textContent;
      const finalNumbers = Array.from(counts, function (el) { return Number(el.textContent); });

      cmd.textContent = '';
      result.style.opacity = '0';

      ScrollTrigger.create({
        trigger: terminal,
        start: 'top 80%',
        once: true,
        onEnter: function () {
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
      });
    }

    // Buttons: a small springy grow on hover
    document.querySelectorAll('.btn, .header-cta').forEach(function (btn) {
      btn.addEventListener('mouseenter', function () {
        anime.animate(btn, { scale: 1.05, ease: anime.spring({ stiffness: 260, damping: 12 }) });
      });
      btn.addEventListener('mouseleave', function () {
        anime.animate(btn, { scale: 1, ease: anime.spring({ stiffness: 260, damping: 14 }) });
      });
    });

    // Cleanup when the user switches to reduced motion while the page is open
    return function () {
      split.revert();
    };
  });


  // Floating chips (anime.js): each bobs up and down at its own pace
  function floatChips() {
    if (!hasAnime) return;
    anime.animate('.chip', {
      translateY: [0, -8],
      duration: 2800,
      delay: anime.stagger(700),
      ease: 'inOutSine',
      loop: true,
      alternate: true
    });
  }
})();
