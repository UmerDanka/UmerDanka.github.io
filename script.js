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
      window.prompt('Copy this text', text);
      return;
    }
    notify(msg);
  }

  themeBtn.hidden = false;
  function reflectTheme() {
    themeBtn.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  }
  reflectTheme();
  themeBtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    reflectTheme();
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  });

  emailBtn.hidden = false;
  emailBtn.addEventListener('click', () => copy(emailBtn.dataset.email, 'Email copied'));
  document.querySelectorAll('.bib-btn').forEach((btn) => {
    btn.hidden = false;
    btn.addEventListener('click', () => copy(bibtex[btn.dataset.bib], 'BibTeX copied'));
  });

  // Reveal the right entry for links from both this page and the GitHub profile.
  function reveal(hash) {
    const target = document.getElementById(hash.slice(1));
    const group = target?.closest('details');
    if (!group) return;
    group.open = true;
    target.scrollIntoView({ block: 'start' });
  }
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (location.hash === link.hash) reveal(link.hash);
    });
  });
  window.addEventListener('hashchange', () => reveal(location.hash));
  reveal(location.hash);
})();
