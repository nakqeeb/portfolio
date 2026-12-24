(function () {
  try {
    const theme = localStorage.getItem('kn-theme');
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.theme = ['light','dark'].includes(theme) ? theme : dark ? 'dark' : 'light';
    const lang = localStorage.getItem('kn-language') === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  } catch (_) {}
}());
