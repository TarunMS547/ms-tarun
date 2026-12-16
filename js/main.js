(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var root = document.documentElement;
    var themeToggle = document.querySelector('.theme-toggle');
    var menuToggle = document.querySelector('.nav-toggle');
    var navMenu = document.querySelector('.nav-menu');
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-menu a'));
    var themeMeta = document.querySelector('meta[name="theme-color"]');

    /* -------------------- Theme -------------------- */

    function getTheme() {
      return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    }

    function describeTheme(theme) {
      return theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    }

    function applyTheme(theme, persist) {
      root.setAttribute('data-theme', theme);

      if (themeToggle) {
        var label = describeTheme(theme);
        themeToggle.setAttribute('aria-label', label);
        themeToggle.setAttribute('title', label);
      }

      if (themeMeta) {
        themeMeta.setAttribute('content', theme === 'dark' ? '#0A0A0A' : '#F6F7FB');
      }

      if (persist) {
        try {
          localStorage.setItem('portfolio-theme', theme);
        } catch (error) {
          /* Storage may be unavailable in private browsing. */
        }
      }
    }

    applyTheme(getTheme(), false);

    if (themeToggle) {
      themeToggle.addEventListener('click', function () {
        var nextTheme = getTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme, true);
      });
    }

    try {
      var savedTheme = localStorage.getItem('portfolio-theme');
      var systemPreference = window.matchMedia('(prefers-color-scheme: light)');

      if (!savedTheme && systemPreference.addEventListener) {
        systemPreference.addEventListener('change', function (event) {
          applyTheme(event.matches ? 'light' : 'dark', false);
        });
      }
    } catch (error) {
      /* Ignore unsupported storage or media queries. */
    }

    /* -------------------- Mobile navigation -------------------- */

    function setMenu(open) {
      if (!menuToggle || !navMenu) return;

      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      navMenu.classList.toggle('is-open', open);
    }

    function closeMenu() {
      setMenu(false);
    }

    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', function () {
        var isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMenu(!isOpen);
      });

      navLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });

      document.addEventListener('click', function (event) {
        if (!event.target.closest('.site-header')) closeMenu();
      });

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
          closeMenu();
          menuToggle.focus();
        }
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 767) closeMenu();
      });
    }

    /* -------------------- Scroll reveal -------------------- */

    var revealElements = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

    if ('IntersectionObserver' in window) {
      var revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
      );

      revealElements.forEach(function (element) {
        revealObserver.observe(element);
      });
    } else {
      revealElements.forEach(function (element) {
        element.classList.add('is-visible');
      });
    }

    /* -------------------- Active navigation -------------------- */

    var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));

    function setActiveLink(id) {
      navLinks.forEach(function (link) {
        var active = link.getAttribute('href') === '#' + id;
        link.classList.toggle('is-active', active);

        if (active) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }

    if ('IntersectionObserver' in window && sections.length) {
      var navObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActiveLink(entry.target.id);
          });
        },
        { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
      );

      sections.forEach(function (section) {
        navObserver.observe(section);
      });
    }

    /* -------------------- Footer year -------------------- */

    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  });
})();
