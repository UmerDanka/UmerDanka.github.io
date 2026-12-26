(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const emailBtn = document.getElementById('copyEmail');
  const toast = document.getElementById('toast');

  const bibtex = {
    danka2026scad: `@article{danka2026scad,
  author  = {Danka, Muhammad Umer and Singh, Ranjit Singh Sarban and Danka, Muhammad Ayoub},
  title   = {From Chaos to Detection: Accident Benchmarking in Surveillance Videos with a Curated Dataset and 3D CNNs},
  journal = {Engineering, Technology \\& Applied Science Research},
  volume  = {16},
  number  = {3},
  pages   = {36051--36057},
  year    = {2026},
  month   = {jun},
  doi     = {10.48084/etasr.17024}
}`
  };

  let timer = null;
  function notify(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  async function copy(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      el.remove();
    }
    notify(msg);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      if (next === 'dark') {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }
      localStorage.setItem('theme', next);
    });
  }

  if (emailBtn) {
    emailBtn.addEventListener('click', () => {
      const addr = emailBtn.getAttribute('data-email');
      if (addr) copy(addr, 'Copied ' + addr);
    });
  }

  document.querySelectorAll('.bib-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-bib');
      if (key && bibtex[key]) copy(bibtex[key], 'BibTeX copied');
    });
  });
})();
