/* Behaviour only — all text and data come from content.js. */
(function () {
  'use strict';

  var content = window.PORTFOLIO_CONTENT;
  var core = window.PORTFOLIO_CORE;

  var html = document.documentElement;
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang-btn'));
  var menuToggle = document.querySelector('.menu-toggle');
  var siteNav = document.getElementById('site-nav');

  function t(path, lang) {
    var value = core.lookupPath(content.ui, path);
    if (value === undefined) {
      value = core.lookupPath(content.profile, path);
    }
    return value;
  }

  function applyText(el, value) {
    // textContent only: query-like strings are never parsed as HTML
    el.textContent = value;
  }

  function setMetadata(lang) {
    var title = t('title', lang);
    var description = t('description', lang);
    if (typeof title === 'string') { document.title = title; }
    var meta = document.querySelector('meta[name="description"]');
    if (meta && typeof description === 'string') {
      meta.setAttribute('content', description);
    }
  }

  function renderSubjects(lang, query) {
    var list = document.getElementById('subject-list');
    var status = document.getElementById('subject-status');
    if (!list || !status) { return; }

    var visible = core.filterSubjects(content.profile.subjects, lang, query);

    list.textContent = '';
    visible.forEach(function (subject) {
      var item = document.createElement('li');
      item.className = 'subject-item';

      var code = document.createElement('span');
      code.className = 'subject-code';
      applyText(code, subject.code);

      var name = document.createElement('span');
      name.className = 'subject-name';
      applyText(name, subject.name[lang] || subject.code);

      item.appendChild(code);
      item.appendChild(name);
      list.appendChild(item);
    });

    var q = String(query == null ? '' : query).trim();
    if (q === '') {
      status.textContent = core.formatCount(
        core.pickCountTemplate(t('subjects.count', lang), visible.length),
        visible.length
      );
      status.classList.remove('is-empty');
    } else if (visible.length === 0) {
      applyText(status, t('subjects.noResults', lang));
      status.classList.add('is-empty');
    } else {
      status.textContent = core.formatCount(
        core.pickCountTemplate(t('subjects.count', lang), visible.length),
        visible.length
      );
      status.classList.remove('is-empty');
    }
  }

  function renderProfileBits(lang) {
    var interests = document.getElementById('interest-list');
    if (interests) {
      interests.textContent = '';
      (content.profile.interests[lang] || []).forEach(function (label) {
        var li = document.createElement('li');
        li.className = 'interest-item';
        applyText(li, label);
        interests.appendChild(li);
      });
    }

    var tech = document.getElementById('project-tech');
    if (tech) {
      applyText(tech, (content.profile.project.technology || []).join(', '));
    }
  }

  function applyLang(lang, options) {
    var opts = options || {};
    if (!core.isSupportedLang(content.langs, lang)) {
      lang = content.defaultLang;
    }

    html.setAttribute('lang', lang);
    setMetadata(lang);

    // data-i18n: simple strings
    Array.prototype.slice.call(document.querySelectorAll('[data-i18n]')).forEach(function (el) {
      var value = t(el.getAttribute('data-i18n'), lang);
      if (typeof value === 'string') { applyText(el, value); }
    });

    // data-i18n-text: content pulled from the profile object
    Array.prototype.slice.call(document.querySelectorAll('[data-i18n-text]')).forEach(function (el) {
      var value = t(el.getAttribute('data-i18n-text'), lang);
      if (typeof value === 'string') { applyText(el, value); }
    });

    // data-i18n-placeholder
    Array.prototype.slice.call(document.querySelectorAll('[data-i18n-placeholder]')).forEach(function (el) {
      var value = t(el.getAttribute('data-i18n-placeholder'), lang);
      if (typeof value === 'string') { el.setAttribute('placeholder', value); }
    });

    // data-i18n-aria-label
    Array.prototype.slice.call(document.querySelectorAll('[data-i18n-aria-label]')).forEach(function (el) {
      var value = t(el.getAttribute('data-i18n-aria-label'), lang);
      if (typeof value === 'string') { el.setAttribute('aria-label', value); }
    });

    langBtns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    renderProfileBits(lang);
    var search = document.getElementById('subject-query');
    renderSubjects(lang, search ? search.value : '');

    if (opts.persist !== false) {
      core.writeStoredLang(window.localStorage, lang);
    }
  }

  /* Language buttons */
  langBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  /* Subject search */
  var searchInput = document.getElementById('subject-query');
  var clearBtn = document.getElementById('subject-clear');

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderSubjects(html.getAttribute('lang') || content.defaultLang, searchInput.value);
    });
  }
  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', function () {
      searchInput.value = '';
      searchInput.focus();
      renderSubjects(html.getAttribute('lang') || content.defaultLang, '');
    });
  }

  /* Mobile menu */
  function closeMenu() {
    if (!siteNav || !menuToggle) { return; }
    siteNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', t('menu.open', html.getAttribute('lang') || content.defaultLang));
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      var open = siteNav.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuToggle.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open', html.getAttribute('lang') || content.defaultLang));
    });
    siteNav.addEventListener('click', function (event) {
      if (event.target && event.target.closest && event.target.closest('a')) {
        closeMenu();
      }
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { closeMenu(); }
    });
  }

  /* Initial language: saved value if valid, otherwise default */
  var initial = core.resolveLang(
    content.langs,
    content.defaultLang,
    core.readStoredLang(window.localStorage)
  );
  applyLang(initial, { persist: false });
})();
