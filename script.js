// ============== ZAIQA — interactions ==============
document.addEventListener('DOMContentLoaded', () => {

  /* Mobile nav toggle */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* Scroll-spy: highlight active nav link */
  const sections = document.querySelectorAll('section[id], header[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(sec => spyObserver.observe(sec));

  /* Menu filters */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const tickets = document.querySelectorAll('.ticket');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      tickets.forEach(t => {
        const show = filter === 'all' || t.dataset.cat === filter;
        t.style.display = show ? 'flex' : 'none';
      });
    });
  });

  /* Reservation form: set min date to today + friendly confirmation */
  const dateInput = document.getElementById('date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  const reserveForm = document.getElementById('reserveForm');
  const formNote = document.getElementById('formNote');
  reserveForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!reserveForm.checkValidity()) {
      reserveForm.reportValidity();
      return;
    }
    formNote.classList.add('show');
    reserveForm.reset();
    setTimeout(() => formNote.classList.remove('show'), 6000);
  });

  /* Reveal-on-scroll for section heads and cards */
  const revealTargets = document.querySelectorAll(
    '.section-head, .special-card, .ticket, .service-card, .info-card, .story-content, .story-image'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => revealObserver.observe(el));
});
