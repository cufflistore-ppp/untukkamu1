const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
  toggle.setAttribute('aria-label', opened ? 'Tutup navigasi' : 'Buka navigasi');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

/*
  ATUR TUJUAN PROYEK DI SINI.
  type: 'url'      -> buka website/demo yang kamu tentukan.
  type: 'download' -> langsung unduh APK/file yang kamu tentukan.
  Tidak ada pilihan web/APK untuk pengunjung; kamu yang menentukan lewat kode ini.
*/
const PROJECT_DESTINATIONS = {
  cuffli:  { type: 'url', href: '' },
  nailong: { type: 'url', href: '' }
};

function openProject(card) {
  const project = PROJECT_DESTINATIONS[card.dataset.project];
  if (!project || !project.href) return;
  if (project.type === 'download') {
    const link = document.createElement('a');
    link.href = project.href;
    link.download = '';
    document.body.appendChild(link);
    link.click();
    link.remove();
  } else {
    window.open(project.href, '_blank', 'noopener,noreferrer');
  }
}

document.querySelectorAll('[data-project]').forEach(card => {
  card.addEventListener('click', () => openProject(card));
  card.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProject(card);
    }
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('shown');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
