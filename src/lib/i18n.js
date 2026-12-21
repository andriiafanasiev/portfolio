const url = new URL(location.href);
let saved;
try {
  saved = localStorage.getItem('portfolio.lang') || localStorage.getItem('lang');
} catch {}
export const lang = (url.searchParams.get('lang') || saved) === 'en' ? 'en' : 'uk';
export const t = (item) => item[lang];
export function langSwitch() {
  document.documentElement.lang = lang;
  for (const button of document.querySelectorAll('[data-lang]')) {
    button.setAttribute('aria-pressed', String(lang === button.dataset.lang));
    button.onclick = () => {
      if (lang === button.dataset.lang) return;
      try {
        localStorage.setItem('portfolio.lang', button.dataset.lang);
      } catch {}
      const target = new URL(location.href);
      target.searchParams.set('lang', button.dataset.lang);
      location.replace(target.href);
    };
  }
}
