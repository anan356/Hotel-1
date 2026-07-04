/* ============================================================
   LUMINA RETREAT — Global JavaScript
   Custom Cursor · Scroll Reveal · Navbar · Parallax
   ============================================================ */

(function () {
  'use strict';

  /* ---------- Custom Cursor ---------- */
  const cursorDot  = document.createElement('div');
  const cursorRing = document.createElement('div');
  cursorDot.classList.add('cursor-dot');
  cursorRing.classList.add('cursor-ring');
  document.body.appendChild(cursorDot);
  document.body.appendChild(cursorRing);

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  /* Smooth trailing ring */
  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = ringX + 'px';
    cursorRing.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  /* Hover expansion on interactive elements */
  function bindCursorHover() {
    const hoverTargets = document.querySelectorAll(
      'a, button, input, select, textarea, .showcase-card, .bento-item, .villa-card-image, .btn-gold, .btn-outline-gold, .booking-btn, .submit-btn, .nav-hamburger'
    );
    hoverTargets.forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        cursorDot.classList.add('cursor-hover');
        cursorRing.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', function () {
        cursorDot.classList.remove('cursor-hover');
        cursorRing.classList.remove('cursor-hover');
      });
    });
  }

  /* Hide cursor when it leaves the window */
  document.addEventListener('mouseleave', function () {
    cursorDot.style.opacity  = '0';
    cursorRing.style.opacity = '0';
  });
  document.addEventListener('mouseenter', function () {
    cursorDot.style.opacity  = '1';
    cursorRing.style.opacity = '0.5';
  });

  /* ---------- Intersection Observer: Scroll Reveal ---------- */
  function initScrollReveal() {
    var revealElements = document.querySelectorAll(
      '.reveal-up, .reveal-left, .reveal-right, .reveal-stagger'
    );

    if (!revealElements.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Navbar Scroll Effect ---------- */
  function initNavbar() {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;

    var scrollThreshold = 80;

    function onScroll() {
      if (window.scrollY > scrollThreshold) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // init on load
  }

  /* ---------- Mobile Nav Toggle ---------- */
  function initMobileNav() {
    var hamburger = document.querySelector('.nav-hamburger');
    var navLinks  = document.querySelector('.nav-links');
    if (!hamburger || !navLinks) return;

    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      hamburger.classList.toggle('active');
    });

    /* Close on link click */
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.classList.remove('active');
      });
    });
  }

  /* ---------- Parallax Hero Background ---------- */
  function initParallax() {
    var heroBg = document.querySelector('.hero-bg');
    if (!heroBg) return;

    window.addEventListener('scroll', function () {
      var scrolled = window.scrollY;
      heroBg.style.transform = 'translateY(' + (scrolled * 0.35) + 'px)';
    }, { passive: true });
  }

  /* ---------- Smooth anchor links ---------- */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  /* ---------- Horizontal showcase drag-scroll ---------- */
  function initShowcaseDrag() {
    var track = document.querySelector('.showcase-track');
    if (!track) return;

    var isDown    = false;
    var startX    = 0;
    var scrollLeft = 0;

    track.addEventListener('mousedown', function (e) {
      isDown = true;
      track.style.cursor = 'grabbing';
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
    });

    track.addEventListener('mouseleave', function () {
      isDown = false;
      track.style.cursor = 'grab';
    });

    track.addEventListener('mouseup', function () {
      isDown = false;
      track.style.cursor = 'grab';
    });

    track.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      e.preventDefault();
      var x = e.pageX - track.offsetLeft;
      var walk = (x - startX) * 1.5;
      track.scrollLeft = scrollLeft - walk;
    });

    track.style.cursor = 'grab';
  }

  /* ---------- Form floating labels enhancement ---------- */
  function initFloatingLabels() {
    var inputs = document.querySelectorAll('.form-group input, .form-group textarea');
    inputs.forEach(function (input) {
      /* Trigger label float on autofill */
      input.addEventListener('animationstart', function (e) {
        if (e.animationName === 'onAutoFillStart') {
          input.classList.add('filled');
        }
      });
    });
  }

  /* ---------- Initialize Everything ---------- */
  function init() {
    initNavbar();
    initMobileNav();
    initScrollReveal();
    initParallax();
    initSmoothAnchors();
    initShowcaseDrag();
    initFloatingLabels();
    bindCursorHover();
  }

  /* Run when DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
