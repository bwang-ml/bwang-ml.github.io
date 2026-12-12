// Apply the last choice before the first paint.
const root = document.documentElement;
root.classList.add('js');
const preferred = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
root.dataset.theme = preferred;
try {
  root.dataset.theme = localStorage.getItem('theme') || preferred;
} catch { /* Storage is optional. */ }
