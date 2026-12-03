/* Browser-independent helpers for the portfolio.
   Loaded as a classic script (window.PORTFOLIO_CORE) so the same functions
   can be imported by the Node check runner without a DOM. */

(function () {
  'use strict';

  var STORAGE_KEY = 'portfolio-lang';

  function isSupportedLang(langs, value) {
    return typeof value === 'string' && langs.indexOf(value) !== -1;
  }

  /* Returns a supported language or the default. Never throws. */
  function resolveLang(langs, defaultLang, storedValue) {
    return isSupportedLang(langs, storedValue) ? storedValue : defaultLang;
  }

  function readStoredLang(storage) {
    try {
      return storage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function writeStoredLang(storage, lang) {
    try {
      storage.setItem(STORAGE_KEY, lang);
      return true;
    } catch (e) {
      return false;
    }
  }

  /* Case-insensitive literal search by subject code or name.
     The query is treated as plain text, never as regex or HTML. */
  function filterSubjects(subjects, lang, query) {
    var q = String(query == null ? '' : query).trim().toLowerCase();
    if (q === '') {
      return subjects.slice();
    }
    return subjects.filter(function (subject) {
      var code = String(subject.code || '').toLowerCase();
      var name = String((subject.name && subject.name[lang]) || '').toLowerCase();
      return code.indexOf(q) !== -1 || name.indexOf(q) !== -1;
    });
  }

  function formatCount(template, count) {
    return String(template).replace('{n}', String(count));
  }

  function pickCountTemplate(templates, count) {
    return count === 1 ? templates.one : templates.other;
  }

  function lookupPath(root, path) {
    var parts = String(path || '').split('.');
    var current = root;
    for (var i = 0; i < parts.length; i += 1) {
      if (current == null || typeof current !== 'object' || !(parts[i] in current)) {
        return undefined;
      }
      current = current[parts[i]];
    }
    return current;
  }

  window.PORTFOLIO_CORE = {
    STORAGE_KEY: STORAGE_KEY,
    isSupportedLang: isSupportedLang,
    resolveLang: resolveLang,
    readStoredLang: readStoredLang,
    writeStoredLang: writeStoredLang,
    filterSubjects: filterSubjects,
    formatCount: formatCount,
    pickCountTemplate: pickCountTemplate,
    lookupPath: lookupPath
  };
})();
