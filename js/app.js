/* ============================================================
   COPA DO MUNDO 2026 — App Logic
   ============================================================ */

// ---------- STATE ----------
let activeConf = 'Todas';
let searchQuery = '';

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  renderGroups();
  renderTeams();
  renderTimeline();
  initNav();
  initSearch();
  initConfFilters();
  initModalClose();
  initHamburger();
});

// ============================================================
//  RENDER GROUPS
// ============================================================
function renderGroups() {
  const grid = document.getElementById('groups-grid');
  if (!grid) return;

  Object.entries(GROUPS).forEach(([letter, group]) => {
    const card = document.createElement('div');
    card.className = 'group-card';
    card.setAttribute('role', 'listitem');
    card.innerHTML = `
      <div class="group-card__header">
        <span class="group-letter">${letter}</span>
        <span class="group-label">Grupo ${letter}</span>
      </div>
      <ul class="group-card__teams">
        ${group.teams.map(id => {
          const t = TEAMS[id];
          if (!t) return '';
          return `
            <li class="team-row" data-team-id="${id}" onclick="openTeamModal('${id}')" role="button" tabindex="0" aria-label="Ver histórico de ${t.name}">
              <span class="team-flag-cell" aria-hidden="true">${t.flag}</span>
              <span class="team-row-name">${t.name}</span>
              <i class="ti ti-chevron-right team-row-arrow" aria-hidden="true"></i>
            </li>`;
        }).join('')}
      </ul>`;
    grid.appendChild(card);
  });

  // keyboard support
  grid.querySelectorAll('.team-row').forEach(row => {
    row.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openTeamModal(row.dataset.teamId);
      }
    });
  });
}

// ============================================================
//  RENDER TEAMS GALLERY
// ============================================================
function renderTeams() {
  const grid = document.getElementById('teams-grid');
  if (!grid) return;

  Object.values(TEAMS).forEach(t => {
    const card = document.createElement('div');
    card.className = 'team-card';
    card.setAttribute('role', 'listitem');
    card.setAttribute('data-team-id', t.id);
    card.setAttribute('data-conf', t.confederation);
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${t.name} — ${t.confederation} — Grupo ${t.group}`);

    const titlesHtml = t.titles > 0
      ? `<span class="badge badge-titles">🏆 ${t.titles}× campeão</span>`
      : '';

    card.innerHTML = `
      <span class="team-card-flag" aria-hidden="true">${t.flag}</span>
      <span class="team-card-name">${t.name}</span>
      <div class="team-card-badges">
        <span class="badge badge-group">Grupo ${t.group}</span>
        <span class="badge badge-conf">${t.confederation}</span>
        ${titlesHtml}
      </div>`;

    card.addEventListener('click', () => openTeamModal(t.id));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openTeamModal(t.id); }
    });
    grid.appendChild(card);
  });
}

// ============================================================
//  FILTER LOGIC
// ============================================================
function filterTeams() {
  const grid   = document.getElementById('teams-grid');
  const noRes  = document.getElementById('no-results');
  const label  = document.getElementById('teams-count-label');
  const cards  = grid.querySelectorAll('.team-card');

  let visible = 0;
  cards.forEach(card => {
    const id   = card.dataset.teamId;
    const team = TEAMS[id];
    if (!team) return;

    const matchConf   = activeConf === 'Todas' || team.confederation === activeConf;
    const matchSearch = team.name.toLowerCase().includes(searchQuery.toLowerCase());
    const show = matchConf && matchSearch;
    card.style.display = show ? '' : 'none';
    if (show) visible++;
  });

  label.textContent = `${visible} seleç${visible === 1 ? 'ão encontrada' : 'ões encontradas'}`;
  noRes.hidden = visible > 0;
}

function initSearch() {
  const input = document.getElementById('search-input');
  if (!input) return;
  input.addEventListener('input', e => {
    searchQuery = e.target.value.trim();
    filterTeams();
  });
}

function initConfFilters() {
  const container = document.getElementById('conf-filters');
  if (!container) return;
  container.addEventListener('click', e => {
    const btn = e.target.closest('.cf-btn');
    if (!btn) return;
    container.querySelectorAll('.cf-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeConf = btn.dataset.conf;
    filterTeams();
  });
}

// For inline onclick (group cards use setConfFilter)
function setConfFilter(conf, btn) {
  activeConf = conf;
  document.querySelectorAll('.cf-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  filterTeams();
}

// ============================================================
//  MODAL
// ============================================================
function openTeamModal(teamId) {
  const team = TEAMS[teamId];
  if (!team) return;

  // Header
  document.getElementById('modal-flag').textContent         = team.flag;
  document.getElementById('modal-team-name').textContent    = team.name;
  document.getElementById('modal-meta').textContent         = `Grupo ${team.group} · ${team.confederation}`;

  // Stats
  const cupsVal = team.worldCups === 1 && team.appearances[0] === 2026
    ? 'Estreante' : team.worldCups.toString();
  document.getElementById('modal-cups').textContent  = cupsVal;
  document.getElementById('modal-best').textContent  = team.bestResult;
  document.getElementById('modal-conf').textContent  = team.confederation;
  document.getElementById('modal-titles').textContent = team.titles > 0
    ? `${team.titles}× (${team.titleYears.join(', ')})`
    : 'Nenhum';

  // Body texts
  document.getElementById('modal-history').textContent = team.history;
  document.getElementById('modal-2026').textContent    = team.copa2026;

  // Legends
  const legendsEl = document.getElementById('modal-legends');
  legendsEl.innerHTML = team.legendPlayers
    .map(p => `<span class="legend-tag">${p}</span>`)
    .join('');

  // Appearances
  const appsEl = document.getElementById('modal-appearances');
  appsEl.innerHTML = team.appearances
    .map(yr => {
      const isTitle = team.titleYears.includes(yr);
      return `<span class="year-badge${isTitle ? ' year-title' : ''}" title="${isTitle ? '🏆 Campeão' : ''}">${yr}${isTitle ? ' 🏆' : ''}</span>`;
    })
    .join('');

  // Open overlay
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';

  // Focus trap
  setTimeout(() => {
    document.getElementById('modal-close')?.focus();
  }, 100);
}

function closeTeamModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

function initModalClose() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;

  // Click outside container
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeTeamModal();
  });

  // Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeTeamModal();
  });
}

// ============================================================
//  NAVIGATION
// ============================================================
function initNav() {
  const nav    = document.getElementById('main-nav');
  const hero   = document.getElementById('hero');
  if (!nav || !hero) return;

  const heroHeight = () => hero.offsetHeight - 80;

  function updateNav() {
    if (window.scrollY > heroHeight()) {
      nav.classList.add('visible');
    } else {
      nav.classList.remove('visible');
    }
    highlightNavLink();
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();
}

function highlightNavLink() {
  const links    = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = document.querySelectorAll('section[id]');
  const scrollY  = window.scrollY + 100;

  let current = '';
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop) current = sec.id;
  });

  links.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
}

function initHamburger() {
  const btn   = document.getElementById('nav-hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    btn.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open.toString());
  });

  // Close on nav link click
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

// ============================================================
//  TIMELINE
// ============================================================
function renderTimeline() {
  const container = document.getElementById('timeline');
  if (!container) return;

  HISTORY.forEach((edition, i) => {
    const isCurrent = edition.year === 2026;
    const isEven    = i % 2 === 1;

    const item = document.createElement('div');
    item.className = `timeline-item${isCurrent ? ' tl-current' : ''}${isEven ? ' tl-even' : ''}`;

    const runnerText  = edition.runner !== '?' ? `<span class="tl-sub"><strong>Vice:</strong> ${edition.runner}</span>` : '';
    const thirdText   = edition.third  !== '?' ? `<span class="tl-sub"><strong>3º lugar:</strong> ${edition.third}</span>` : '';
    const scorerText  = edition.topScorer ? `<span class="tl-sub"><i class="ti ti-ball-football"></i> Artilheiro: ${edition.topScorer}</span>` : '';
    const champBlock  = edition.champion !== '?'
      ? `<div class="tl-champion-row">
           <span class="tl-champ-flag">${edition.champFlag}</span>
           <span class="tl-champ-name">${edition.champion}</span>
           <span class="tl-champ-label">${isCurrent ? 'A disputar' : 'Campeão'}</span>
         </div>`
      : `<div class="tl-champion-row">
           <span class="tl-champ-flag">🏆</span>
           <span class="tl-champ-name" style="font-size:14px;color:var(--gray-600);">Torneio ainda não disputado</span>
         </div>`;

    item.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="tl-header">
          <span class="tl-year">${edition.year}</span>
          <div class="tl-host">
            <span class="tl-host-flag">${edition.hostFlag}</span>
            <span>${edition.host}</span>
          </div>
          <span class="tl-teams-count">
            <i class="ti ti-users"></i> ${edition.teams} seleções
          </span>
        </div>
        ${champBlock}
        ${runnerText}
        ${thirdText}
        ${scorerText}
        <p class="tl-fact">${edition.fact}</p>
      </div>`;

    container.appendChild(item);
  });
}
