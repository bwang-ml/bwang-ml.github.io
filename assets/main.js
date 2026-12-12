const theme = document.querySelector('.theme-toggle');
function describeTheme() {
  theme.title = root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  theme.setAttribute('aria-label', theme.title);
}
describeTheme();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  describeTheme();
  try { localStorage.setItem('theme', root.dataset.theme); } catch { /* Private browsing */ }
});

const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  if (!open) document.querySelector('nav a').focus({preventScroll: true});
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.setAttribute('aria-expanded', 'false');
});

const progress = document.querySelector('#progress');
function updateProgress() {
  const height = root.scrollHeight - innerHeight;
  progress.style.transform = 'scaleX(' + (height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0) + ')';
}
addEventListener('scroll', updateProgress, {passive: true});
addEventListener('resize', updateProgress);
addEventListener('load', updateProgress);

const filters = document.querySelector('.filters');
if (filters) {
  const input = filters.querySelector('input');
  const type = filters.querySelector('select');
  const output = filters.querySelector('output');
  const papers = [...document.querySelectorAll('.paper')];
  const years = document.querySelectorAll('.year');
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const searchText = papers.map(paper => {
    const year = paper.closest('.year').querySelector('h2').textContent;
    return normalize(year + ' ' + paper.textContent);
  });
  function filter() {
    const words = normalize(input.value.trim()).split(/\s+/);
    let count = 0;
    papers.forEach((paper, index) => {
      paper.hidden = (type.value && type.value !== paper.dataset.type) ||
        !words.every(word => searchText[index].includes(word));
      if (!paper.hidden) count++;
    });
    years.forEach(year => { year.hidden = !year.querySelector('.paper:not([hidden])'); });
    output.value = count ? count + ' of ' + papers.length + ' publications' : 'No matches. Try another term or reset the filters.';
    updateProgress();
  }
  filters.hidden = false;
  filters.addEventListener('input', filter);
  filters.addEventListener('submit', event => event.preventDefault());
  filters.addEventListener('reset', () => requestAnimationFrame(filter));
  addEventListener('pageshow', filter);
  filter();
}
