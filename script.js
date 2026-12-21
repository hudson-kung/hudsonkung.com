const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// ---------- Category tabs (All / Apps / Games) ----------
const tabs = document.querySelectorAll('.nav-links a[data-filter]');
const items = document.querySelectorAll('.app[data-category]');
const filters = [...tabs].map(t => t.dataset.filter);

function showCategory() {
  const hash = location.hash.slice(1);
  const current = filters.includes(hash) ? hash : 'all';

  tabs.forEach(tab => {
    const active = tab.dataset.filter === current;
    tab.classList.toggle('active', active);
    if (active) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  });

  items.forEach(item => {
    item.hidden = current !== 'all' && item.dataset.category !== current;
  });

  links.classList.remove('open');
  toggle.setAttribute('aria-expanded', false);
}

window.addEventListener('hashchange', showCategory);
showCategory();
