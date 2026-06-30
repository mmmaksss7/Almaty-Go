const STORAGE_KEY = 'courier-landing-lang';

function getLang() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved === 'kk' ? 'kk' : 'ru';
}

function setLang(lang) {
  localStorage.setItem(STORAGE_KEY, lang);
}

function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;

  document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru';

  const page = document.body.dataset.page;
  document.title = page === 'car' ? t.carPageTitle : t.pageTitle;

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.content = t.pageDescription;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.textContent = t[key];
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.dataset.i18nAlt;
    if (t[key] !== undefined) el.alt = t[key];
  });

  const flagEl = document.querySelector('[data-lang-flag]');
  const labelEl = document.querySelector('[data-lang-label]');
  const langBtn = document.querySelector('[data-lang-toggle]');

  if (flagEl) flagEl.textContent = t.langFlag;
  if (labelEl) labelEl.textContent = t.langLabel;
  if (langBtn) langBtn.setAttribute('aria-label', t.langAria);
}

function initLanguage() {
  let lang = getLang();
  applyTranslations(lang);

  const toggle = document.querySelector('[data-lang-toggle]');
  if (toggle) {
    toggle.addEventListener('click', () => {
      lang = lang === 'ru' ? 'kk' : 'ru';
      setLang(lang);
      applyTranslations(lang);
    });
  }
}

document.addEventListener('DOMContentLoaded', initLanguage);
