/**
 * ContaCristina — Script principal (zero dependențe externe)
 * Funcționalități:
 *  - Bară fină de progres la scroll (GPU transform scaleX)
 *  - Meniu mobil accesibil
 *  - Shadow header la scroll
 *  - Banner consimțământ cookies (localStorage)
 *  - Validare client-side formular de contact + preselectare domeniu din URL
 *  - An curent în footer + animații scroll-reveal în cascadă (staggered)
 */
(function () {
  'use strict';

  var prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 0. Bară fină de progres la scroll */
  if (!prefersReducedMotion && document.body) {
    var progressWrap = document.createElement('div');
    progressWrap.className = 'scroll-progress';
    progressWrap.setAttribute('aria-hidden', 'true');

    var progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress__bar';
    progressWrap.appendChild(progressBar);
    document.body.insertBefore(progressWrap, document.body.firstChild);

    var progressTicking = false;
    var updateScrollProgress = function () {
      progressTicking = false;
      var docEl = document.documentElement;
      var scrollTop = window.scrollY || docEl.scrollTop || 0;
      var maxScroll = docEl.scrollHeight - window.innerHeight;
      if (maxScroll <= 40) {
        progressWrap.classList.remove('is-active');
        progressBar.style.transform = 'scaleX(0)';
        return;
      }
      var ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      progressWrap.classList.toggle('is-active', scrollTop > 4);
      progressBar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };

    var requestProgressUpdate = function () {
      if (!progressTicking) {
        progressTicking = true;
        window.requestAnimationFrame(updateScrollProgress);
      }
    };

    window.addEventListener('scroll', requestProgressUpdate, { passive: true });
    window.addEventListener('resize', requestProgressUpdate, { passive: true });
    updateScrollProgress();
  }

  /* 1. Sticky Header shadow la scroll */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* 2. Meniu mobil (hamburger) */
  var navToggle = document.getElementById('nav-toggle');
  var siteNav = document.getElementById('site-nav');

  if (navToggle && siteNav) {
    var closeNav = function () {
      navToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
      document.body.classList.remove('nav-open');
    };

    var toggleNav = function () {
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isOpen));
      siteNav.classList.toggle('is-open', !isOpen);
      document.body.classList.toggle('nav-open', !isOpen);
    };

    navToggle.addEventListener('click', toggleNav);

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeNav);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024 && siteNav.classList.contains('is-open')) {
        closeNav();
      }
    });
  }

  /* 3. Banner consimțământ Cookies */
  var COOKIE_KEY = 'contacristina_cookie_consent';
  var cookieBanner = document.getElementById('cookie-banner');
  var btnAcceptAll = document.getElementById('cookie-accept-all');
  var btnEssential = document.getElementById('cookie-essential-only');
  var cookieSettingsTriggers = document.querySelectorAll('[data-open-cookie-settings]');

  var getConsent = function () {
    try {
      return window.localStorage.getItem(COOKIE_KEY);
    } catch (e) {
      return null;
    }
  };

  var setConsent = function (value) {
    try {
      window.localStorage.setItem(COOKIE_KEY, value);
    } catch (e) {
      // Ignoră dacă localStorage nu este disponibil
    }
    if (cookieBanner) {
      cookieBanner.classList.remove('is-visible');
    }
  };

  if (cookieBanner) {
    if (!getConsent()) {
      cookieBanner.classList.add('is-visible');
    }

    if (btnAcceptAll) {
      btnAcceptAll.addEventListener('click', function () {
        setConsent('all');
      });
    }

    if (btnEssential) {
      btnEssential.addEventListener('click', function () {
        setConsent('essential');
      });
    }

    cookieSettingsTriggers.forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        cookieBanner.classList.add('is-visible');
      });
    });
  }

  /* 4. Formular de contact — preselectare domeniu & validare client-side */
  var contactForm = document.getElementById('contact-form');
  if (contactForm) {
    var domeniuSelect = document.getElementById('domeniu');
    if (domeniuSelect && window.URLSearchParams) {
      var params = new URLSearchParams(window.location.search);
      var domeniuParam = params.get('domeniu');
      if (domeniuParam === 'contabilitate') {
        domeniuSelect.value = 'Contabilitate';
      } else if (domeniuParam === 'insolventa') {
        domeniuSelect.value = 'Insolvență & Lichidări';
      }
    }

    var formStatus = document.getElementById('form-status');

    var showFieldError = function (fieldId, message) {
      var input = document.getElementById(fieldId);
      var errorEl = document.getElementById('error-' + fieldId);
      if (input) {
        input.classList.add('is-invalid');
        input.setAttribute('aria-invalid', 'true');
      }
      if (errorEl) {
        errorEl.textContent = message;
        errorEl.classList.add('is-visible');
      }
    };

    var clearFieldError = function (fieldId) {
      var input = document.getElementById(fieldId);
      var errorEl = document.getElementById('error-' + fieldId);
      if (input) {
        input.classList.remove('is-invalid');
        input.removeAttribute('aria-invalid');
      }
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('is-visible');
      }
    };

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phoneRegex = /^[0-9+\s().-]{9,20}$/;

    ['nume', 'telefon', 'email', 'domeniu', 'mesaj', 'gdpr'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        var evt = el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input';
        el.addEventListener(evt, function () {
          clearFieldError(id);
        });
      }
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var nume = (document.getElementById('nume').value || '').trim();
      var telefon = (document.getElementById('telefon').value || '').trim();
      var email = (document.getElementById('email').value || '').trim();
      var domeniu = (document.getElementById('domeniu').value || '').trim();
      var mesaj = (document.getElementById('mesaj').value || '').trim();
      var gdpr = document.getElementById('gdpr').checked;

      var firstInvalid = null;
      var hasError = false;

      if (nume.length < 3) {
        showFieldError('nume', 'Vă rugăm să introduceți numele și prenumele (minim 3 caractere).');
        firstInvalid = firstInvalid || document.getElementById('nume');
        hasError = true;
      } else {
        clearFieldError('nume');
      }

      if (!phoneRegex.test(telefon)) {
        showFieldError('telefon', 'Vă rugăm să introduceți un număr de telefon valid.');
        firstInvalid = firstInvalid || document.getElementById('telefon');
        hasError = true;
      } else {
        clearFieldError('telefon');
      }

      if (!emailRegex.test(email)) {
        showFieldError('email', 'Vă rugăm să introduceți o adresă de email validă.');
        firstInvalid = firstInvalid || document.getElementById('email');
        hasError = true;
      } else {
        clearFieldError('email');
      }

      if (!domeniu) {
        showFieldError('domeniu', 'Vă rugăm să selectați domeniul de interes.');
        firstInvalid = firstInvalid || document.getElementById('domeniu');
        hasError = true;
      } else {
        clearFieldError('domeniu');
      }

      if (mesaj.length < 10) {
        showFieldError('mesaj', 'Vă rugăm să scrieți pe scurt cum vă putem ajuta (minim 10 caractere).');
        firstInvalid = firstInvalid || document.getElementById('mesaj');
        hasError = true;
      } else {
        clearFieldError('mesaj');
      }

      if (!gdpr) {
        showFieldError('gdpr', 'Este necesar acordul pentru prelucrarea datelor cu caracter personal.');
        firstInvalid = firstInvalid || document.getElementById('gdpr');
        hasError = true;
      } else {
        clearFieldError('gdpr');
      }

      if (hasError) {
        if (formStatus) {
          formStatus.className = 'form-status is-error';
          formStatus.textContent = 'Vă rugăm să verificați câmpurile marcate înainte de trimitere.';
        }
        if (firstInvalid) {
          firstInvalid.focus();
        }
        return;
      }

      if (formStatus) {
        formStatus.className = 'form-status is-success';
        formStatus.innerHTML =
          '<strong>Mesajul dumneavoastră a fost înregistrat.</strong> Vă mulțumim, ' +
          nume.replace(/[<>&"']/g, '') +
          '. Revenim cu un răspuns în timpul programului de lucru (L–V, 09:00–17:00). ' +
          'Pentru situații urgente, ne puteți apela direct telefonic.';
      }

      contactForm.reset();
    });
  }

  /* 5. An curent în copyright */
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* 6. Scroll-reveal în cascadă (staggered) cu fallback sigur */
  var autoRevealSelectors = [
    '.section-header',
    '.practice-card',
    '.pillar-card',
    '.step-card',
    '.service-card',
    '.accreditation-card',
    '.contact-card',
    '.about-content',
    '.legal-document',
    '.notice-box',
    '.cta-band',
    '.map-wrapper',
    '.portrait-frame'
  ].join(', ');

  document.querySelectorAll(autoRevealSelectors).forEach(function (el) {
    if (!el.classList.contains('reveal') && !el.closest('.reveal')) {
      el.classList.add('reveal');
    }
  });

  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  var revealImmediate = function (el) {
    el.classList.add('is-visible', 'is-revealed');
  };

  if (revealEls.length > 0 && !prefersReducedMotion && 'IntersectionObserver' in window) {
    var STAGGER_STEP_MS = 85;
    var MAX_STAGGER_MS = 425;

    var showElement = function (el, delayMs) {
      if (el.classList.contains('is-visible')) {
        return;
      }
      var safeDelay = Math.min(delayMs, MAX_STAGGER_MS);
      el.style.setProperty('--reveal-delay', safeDelay + 'ms');
      el.classList.add('is-visible');
      window.setTimeout(function () {
        el.classList.add('is-revealed');
        el.style.removeProperty('--reveal-delay');
      }, safeDelay + 700);
    };

    var observer = new IntersectionObserver(
      function (entries) {
        var visibleEntries = entries.filter(function (entry) {
          return entry.isIntersecting;
        });
        if (visibleEntries.length === 0) {
          return;
        }

        // Grupează sibling-urile după părinte pentru cascadă fluidă pe fiecare rând/grid
        var parentCounters = new Map();
        visibleEntries.forEach(function (entry) {
          var target = entry.target;
          var parent = target.parentElement || document.body;
          var count = parentCounters.get(parent) || 0;
          parentCounters.set(parent, count + 1);

          showElement(target, count * STAGGER_STEP_MS);
          observer.unobserve(target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });

    // Fallback sigur: dezvăluie orice element deja intrat în viewport sau rămas nevăzut
    var ensureVisibleInViewport = function () {
      var thresholdY = window.innerHeight * 0.98;
      var fallbackIndex = 0;
      revealEls.forEach(function (el) {
        if (!el.classList.contains('is-visible')) {
          var rect = el.getBoundingClientRect();
          if (rect.top < thresholdY && rect.bottom > 0) {
            showElement(el, fallbackIndex * STAGGER_STEP_MS);
            observer.unobserve(el);
            fallbackIndex += 1;
          }
        }
      });
    };

    window.requestAnimationFrame(ensureVisibleInViewport);
    window.setTimeout(ensureVisibleInViewport, 1200);
  } else {
    revealEls.forEach(revealImmediate);
  }
})();
