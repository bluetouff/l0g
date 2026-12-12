const q = document.getElementById('ref-q');
if (q) {
  const cards = Array.from(document.querySelectorAll('.ref-card'));
  const sections = Array.from(document.querySelectorAll('.ref-section'));
  const chips = Array.from(document.querySelectorAll('.cat-chip[href^="#"]'));
  const count = document.getElementById('ref-count');
  const clear = document.getElementById('ref-clear');
  const total = cards.length;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function apply() {
    const term = norm(q.value.trim());
    let shown = 0;
    cards.forEach((c) => {
      const hit = !term || norm(c.dataset.ref || '').includes(term);
      c.style.display = hit ? '' : 'none';
      if (hit) shown++;
    });
    sections.forEach((sec) => {
      let n = 0;
      sec.querySelectorAll('.ref-card').forEach((c) => { if (c.style.display !== 'none') n++; });
      sec.style.display = n ? '' : 'none';
    });
    chips.forEach((chip) => {
      const id = decodeURIComponent((chip.getAttribute('href') || '').slice(1));
      const sec = document.getElementById(id);
      chip.style.display = sec && sec.style.display !== 'none' ? '' : 'none';
    });
    count.textContent = term ? shown + ' / ' + total : total + (document.documentElement.lang === 'en' ? ' sources' : ' références');
    clear.style.visibility = term ? 'visible' : 'hidden';
  }

  q.addEventListener('input', apply);
  clear.addEventListener('click', () => { q.value = ''; apply(); q.focus(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== q) { e.preventDefault(); q.focus(); }
    else if (e.key === 'Escape' && document.activeElement === q) { q.value = ''; apply(); q.blur(); }
  });
  apply();
}
