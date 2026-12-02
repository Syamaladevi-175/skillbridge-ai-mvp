// SkillBridge AI MVP interactions — all demo data is stored in this browser only.
document.addEventListener('DOMContentLoaded', () => {
  const menu = document.querySelector('.menu-btn');
  const nav = document.querySelector('.topbar nav');
  if (menu && nav) menu.addEventListener('click', () => nav.classList.toggle('open'));

  const cards = [...document.querySelectorAll('.op-card')];
  const search = document.querySelector('#searchInput');
  const type = document.querySelector('#typeFilter');
  const count = document.querySelector('#resultCount');
  const empty = document.querySelector('#emptyState');
  let category = 'all';
  function filterCards() {
    const q = (search?.value || '').toLowerCase().trim();
    let visible = 0;
    cards.forEach(card => {
      const matchesText = card.dataset.search.includes(q) || card.innerText.toLowerCase().includes(q);
      const matchesType = !type || type.value === 'all' || card.dataset.type === type.value;
      const matchesCategory = category === 'all' || card.dataset.category === category;
      const show = matchesText && matchesType && matchesCategory;
      card.hidden = !show;
      if (show) visible++;
    });
    if (count) count.textContent = visible;
    if (empty) empty.hidden = visible !== 0;
  }
  search?.addEventListener('input', filterCards);
  type?.addEventListener('change', filterCards);
  document.querySelectorAll('.chip').forEach(chip => chip.addEventListener('click', () => {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
    chip.classList.add('selected'); category = chip.dataset.filter; filterCards();
  }));

  document.querySelectorAll('.save-btn').forEach(btn => btn.addEventListener('click', () => {
    btn.classList.toggle('saved'); btn.textContent = btn.classList.contains('saved') ? '♥' : '♡';
  }));

  const form = document.querySelector('#profileForm');
  if (form) {
    const saved = localStorage.getItem('skillbridge-profile');
    if (saved) {
      const data = JSON.parse(saved);
      Object.entries(data).forEach(([key, value]) => { if (form.elements[key]) form.elements[key].value = value; });
    }
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      localStorage.setItem('skillbridge-profile', JSON.stringify(data));
      const status = document.querySelector('#saveStatus');
      if (status) status.textContent = '✓ Profile saved in this browser';
      alert('Your demo profile has been saved on this device!');
    });
  }
});