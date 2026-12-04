/**
 * ContaCristina — Script principal (zero dependențe externe)
 * Funcționalități:
 *  - Meniu mobil accesibil
 *  - Shadow header la scroll
 *  - Banner consimțământ cookies (localStorage)
 *  - Validare client-side formular de contact + preselectare domeniu din URL
 *  - An curent în footer + animații discrete la scroll
 */
(function () {
  'use strict';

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

  /* 6. Reveal discret la scroll */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }
})();
