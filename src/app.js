/* Behaviour only — all text and data come from content.js. */
(function () {
  'use strict';

  var content = window.PORTFOLIO_CONTENT;
  var core = window.PORTFOLIO_CORE;

  var html = document.documentElement;
  var langBtns = Array.prototype.slice.call(document.querySelectorAll('.lang-btn'));
  var menuToggle = document.querySelector('.menu-toggle');
  var siteNav = document.getElementById('site-nav');

  /* Translation resolution lives in app-core.resolveText (single testable helper). */
  function t(path, lang) {
    return core.resolveText(content.profile, content.ui, path, lang);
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

    var artifacts = document.getElementById('artifact-list');
    if (artifacts) {
      var artifactData = content.profile.project.artifacts || {};
      artifacts.textContent = '';
      ['consoleApp', 'useCase', 'classDiagram'].forEach(function (key) {
        var item = artifactData[key];
        if (!item) { return; }
        var li = document.createElement('li');
        li.className = 'artifact-item';
        applyText(li, item[lang] || '');
        artifacts.appendChild(li);
      });
    }

    var plans = document.getElementById('plan-list');
    if (plans) {
      plans.textContent = '';
      (content.profile.learningPlan || []).forEach(function (step) {
        var li = document.createElement('li');
        li.className = 'plan-item';
        applyText(li, step[lang] || '');
        plans.appendChild(li);
      });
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
    syncMenu(); // refresh translated menu label using the actual open state

    if (opts.persist !== false) {
      safeWriteStoredLang(lang);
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

  var searchForm = document.querySelector('.subject-search');

  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', function (event) {
      event.preventDefault(); // Enter in the search field must not navigate/reload
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      renderSubjects(currentLang(), searchInput.value);
    });
  }
  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', function () {
      searchInput.value = '';
      searchInput.focus();
      renderSubjects(currentLang(), '');
    });
  }

  function setAriaLabel(el, value) {
    if (typeof value === 'string') { el.setAttribute('aria-label', value); }
  }

  /* Mobile menu: one function owns open/close state, class, aria-expanded and
     the translated label, so state stays correct after a language change. */
  function currentLang() {
    return core.isSupportedLang(content.langs, html.getAttribute('lang'))
      ? html.getAttribute('lang')
      : content.defaultLang;
  }

  function isMenuOpen() {
    return !!(siteNav && siteNav.classList.contains('is-open'));
  }

  function syncMenu() {
    if (!siteNav || !menuToggle) { return; }
    var open = isMenuOpen();
    if (open) { siteNav.classList.add('is-open'); }
    else { siteNav.classList.remove('is-open'); }
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    setAriaLabel(menuToggle, t(open ? 'menu.close' : 'menu.open', currentLang()));
  }

  function openMenu() {
    if (!siteNav || !menuToggle) { return; }
    siteNav.classList.add('is-open');
    syncMenu();
  }

  function closeMenu() {
    if (!siteNav || !menuToggle) { return; }
    siteNav.classList.remove('is-open');
    syncMenu();
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', function () {
      if (isMenuOpen()) { siteNav.classList.remove('is-open'); }
      else { siteNav.classList.add('is-open'); }
      syncMenu();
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

  function safeStorage() {
    try {
      var storage = window.localStorage; // property getter itself may throw
      return storage || null;
    } catch (e) {
      return null;
    }
  }

  function safeGetStoredLang() {
    var storage = safeStorage();
    return storage ? core.readStoredLang(storage) : null;
  }

  function safeWriteStoredLang(lang) {
    var storage = safeStorage();
    return storage ? core.writeStoredLang(storage, lang) : false;
  }

  /* Initial language: saved value if valid, otherwise default */
  var initial = core.resolveLang(content.langs, content.defaultLang, safeGetStoredLang());
  applyLang(initial, { persist: false });
})();
