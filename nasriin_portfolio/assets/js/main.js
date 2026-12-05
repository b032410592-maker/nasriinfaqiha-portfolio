document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.year').forEach(el => el.textContent = new Date().getFullYear());
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
  }

  const filterButtons = [...document.querySelectorAll('.filter-btn')];
  const projectCards = [...document.querySelectorAll('.project-card')];
  const status = document.querySelector('.filter-status');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filterButtons.forEach(b => {
      const active = b === button;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    let count = 0;
    projectCards.forEach(card => {
      const show = filter === 'all' || card.dataset.category.split(' ').includes(filter);
      card.hidden = !show;
      if (show) count++;
    });
    if (status) status.textContent = `Showing ${filter === 'all' ? 'all' : filter} ${count} project${count === 1 ? '' : 's'}.`;
  }));

  const projectDetails = {
    cook: {
      title: 'e-Pengurusan Pertandingan Memasak',
      description: 'A web-based project developed to make cooking competition administration more organised by bringing participant information, judges and scoring into a single system.',
      items: ['Manage participant and judge information.', 'Support scoring and result calculation.', 'Designed the ERD and database normalisation from 0NF to 3NF.', 'Planned input/output interfaces and reporting modules.', 'Addressed manual data entry and lengthy score calculation.'],
      tech: 'Technologies: PHP, MySQL, HTML and CSS · SPM Computer Science project'
    },
    biz: {
      title: 'BizSync – Franchise Management System',
      description: 'A proposed web and mobile platform for franchise businesses, designed to connect headquarters with outlet operations and provide a clearer view of business performance.',
      items: ['Multi-outlet structure with headquarters-level user access.', 'Product, sales and warehouse information across web and mobile interfaces.', 'Receiving-stock workflow with barcode scanning through the mobile app.', 'Risk Management module.', 'AI Business Intelligence and forecasting as a planned decision-support capability.'],
      tech: 'Focus: system analysis, database design, business workflow and web/mobile experience · Academic software product project'
    },
    mmms: {
      title: 'Mini Market Management System (MMMS)',
      description: 'A database-driven mini market application concept focused on managing products, users, stock movement and operational reporting.',
      items: ['User and worker management.', 'Product and category management.', 'Stock calculation and daily remaining-stock reports.', 'Low-stock reminder when quantity falls below five units.', 'Report generation to support day-to-day stock monitoring.'],
      tech: 'Technologies: C++ and MySQL · Database and software development project'
    }
  };
  const backdrop = document.getElementById('project-modal');
  const close = document.querySelector('.modal-close');
  let previousFocus = null;
  function closeModal() {
    if (!backdrop) return;
    backdrop.hidden = true;
    document.body.style.overflow = '';
    if (previousFocus) previousFocus.focus();
  }
  document.querySelectorAll('[data-modal]').forEach(button => button.addEventListener('click', () => {
    const data = projectDetails[button.dataset.modal];
    if (!data || !backdrop) return;
    previousFocus = button;
    document.getElementById('modal-title').textContent = data.title;
    document.getElementById('modal-description').textContent = data.description;
    document.getElementById('modal-tech').textContent = data.tech;
    const list = document.getElementById('modal-list');
    list.replaceChildren(...data.items.map(item => {
      const li = document.createElement('li'); li.textContent = item; return li;
    }));
    backdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    close?.focus();
  }));
  close?.addEventListener('click', closeModal);
  backdrop?.addEventListener('click', e => { if (e.target === backdrop) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && backdrop && !backdrop.hidden) closeModal(); });
});
