// =============================================
// CSK IPL WEBSITE — APP.JS
// All Interactivity, Rendering & Navigation
// =============================================

// ---- STATE ----
let currentPage = 'home';
let currentBattingData = [];
let currentBowlingData = [];
let currentMatchData = [];

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initCounters();
  renderSquad();
  renderBattingStats();
  renderBowlingStats();
  renderMatches();
  renderRecords();
  initBackToTop();
});

// ---- PAGE NAVIGATION ----
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const link = document.querySelector(`.nav-link[onclick="showPage('${name}')"]`);
  if (link) link.classList.add('active');
  currentPage = name;
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
}

// ---- NAVBAR ----
function initNavbar() {
  window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    // Back to top
    const btn = document.getElementById('backToTop');
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
  });
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ---- BACK TO TOP ----
function initBackToTop() {
  // handled in initNavbar scroll handler
}

// ---- COUNTER ANIMATION ----
function initCounters() {
  const observerOptions = { threshold: 0.5 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        animateCounter(el, 0, target, 1500);
        observer.unobserve(el);
      }
    });
  }, observerOptions);
  document.querySelectorAll('.counter').forEach(el => observer.observe(el));
}

function animateCounter(el, start, end, duration) {
  const range = end - start;
  const stepTime = Math.max(Math.floor(duration / range), 5);
  let current = start;
  const timer = setInterval(() => {
    const step = Math.ceil((end - current) / 15);
    current = Math.min(current + step, end);
    el.textContent = current.toLocaleString();
    if (current >= end) clearInterval(timer);
  }, stepTime);
}

// ---- SQUAD RENDER ----
function renderSquad(filter = 'all') {
  const grid = document.getElementById('squadGrid');
  if (!grid) return;
  const filtered = filter === 'all' ? CSK_PLAYERS : CSK_PLAYERS.filter(p => p.roleShort === filter);
  grid.innerHTML = filtered.map((p, i) => `
    <div class="squad-card" onclick="openPlayerModal('${p.id}')" style="animation: fadeUp 0.5s ease ${i * 0.05}s both">
      <div class="squad-img-wrap">
        ${p.image
          ? `<img src="${p.image}" alt="${p.name}" loading="lazy" />`
          : `<div class="squad-avatar">${p.initials}</div>`
        }
      </div>
      <div class="squad-body">
        <div class="squad-number">#${p.number}</div>
        <div class="squad-name">${p.name}</div>
        <div class="squad-role">${p.role}</div>
        <div class="squad-tags">
          ${p.tags.map((t, ti) => `<span class="squad-tag ${p.tagClasses[ti] || 'tag-india'}">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
}

function filterSquad(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderSquad(filter);
}

// ---- PLAYER MODAL ----
function openPlayerModal(id) {
  const player = CSK_PLAYERS.find(p => p.id === id);
  if (!player) return;

  const batting = player.batting_stats;
  const bowling = player.bowling_stats;

  const imgHtml = player.image
    ? `<img src="${player.image}" alt="${player.name}" class="modal-player-img" />`
    : `<div class="modal-player-avatar">${player.initials}</div>`;

  document.getElementById('modalContent').innerHTML = `
    <div class="modal-header">
      <div class="modal-player-header">
        ${imgHtml}
        <div class="modal-player-meta">
          <div class="modal-player-role">${player.role}</div>
          <div class="modal-player-name">${player.name}</div>
          <div class="modal-player-country">📍 ${player.country} &nbsp;|&nbsp; DOB: ${player.dob}</div>
          <div class="modal-player-tags">
            <span class="modal-tag">🏏 ${player.batting}</span>
            ${player.bowling !== '-' ? `<span class="modal-tag">⚡ ${player.bowling}</span>` : ''}
          </div>
        </div>
      </div>
    </div>
    <div class="modal-body">
      <div class="modal-section-title">About</div>
      <div class="modal-bio">${player.bio}</div>

      <div class="modal-section-title">🏏 Batting Statistics (IPL)</div>
      <div class="modal-stats-grid">
        <div class="modal-stat"><div class="modal-stat-val">${batting.matches}</div><div class="modal-stat-label">Matches</div></div>
        <div class="modal-stat"><div class="modal-stat-val">${batting.runs.toLocaleString()}</div><div class="modal-stat-label">Runs</div></div>
        <div class="modal-stat"><div class="modal-stat-val">${batting.hs}</div><div class="modal-stat-label">High Score</div></div>
        <div class="modal-stat"><div class="modal-stat-val">${batting.avg}</div><div class="modal-stat-label">Average</div></div>
        <div class="modal-stat"><div class="modal-stat-val">${batting.sr}</div><div class="modal-stat-label">Strike Rate</div></div>
        <div class="modal-stat"><div class="modal-stat-val">${batting.hundreds}/${batting.fifties}</div><div class="modal-stat-label">100s/50s</div></div>
        <div class="modal-stat"><div class="modal-stat-val">${batting.fours}</div><div class="modal-stat-label">Fours</div></div>
        <div class="modal-stat"><div class="modal-stat-val">${batting.sixes}</div><div class="modal-stat-label">Sixes</div></div>
        <div class="modal-stat"><div class="modal-stat-val">${batting.innings}</div><div class="modal-stat-label">Innings</div></div>
      </div>

      ${bowling ? `
        <div class="modal-section-title">⚡ Bowling Statistics (IPL)</div>
        <div class="modal-stats-grid">
          <div class="modal-stat"><div class="modal-stat-val">${bowling.wickets}</div><div class="modal-stat-label">Wickets</div></div>
          <div class="modal-stat"><div class="modal-stat-val">${bowling.overs}</div><div class="modal-stat-label">Overs</div></div>
          <div class="modal-stat"><div class="modal-stat-val">${bowling.best}</div><div class="modal-stat-label">Best</div></div>
          <div class="modal-stat"><div class="modal-stat-val">${bowling.economy}</div><div class="modal-stat-label">Economy</div></div>
          <div class="modal-stat"><div class="modal-stat-val">${bowling.avg}</div><div class="modal-stat-label">Average</div></div>
          <div class="modal-stat"><div class="modal-stat-val">${bowling.sr}</div><div class="modal-stat-label">Strike Rate</div></div>
          <div class="modal-stat"><div class="modal-stat-val">${bowling.fourW}</div><div class="modal-stat-label">4W Hauls</div></div>
          <div class="modal-stat"><div class="modal-stat-val">${bowling.fiveW}</div><div class="modal-stat-label">5W Hauls</div></div>
          <div class="modal-stat"><div class="modal-stat-val">${bowling.matches}</div><div class="modal-stat-label">Matches</div></div>
        </div>
      ` : ''}
    </div>
  `;

  const overlay = document.getElementById('playerModal');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePlayerModal() {
  document.getElementById('playerModal').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModal(e) {
  if (e.target === document.getElementById('playerModal')) closePlayerModal();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePlayerModal();
});

// ---- BATTING STATS TABLE ----
function renderBattingStats() {
  currentBattingData = [...CSK_PLAYERS].sort((a, b) => b.batting_stats.runs - a.batting_stats.runs);
  renderBattingTable(currentBattingData);
}

function renderBattingTable(data) {
  const tbody = document.getElementById('battingTbody');
  if (!tbody) return;
  tbody.innerHTML = data.map((p, i) => {
    const b = p.batting_stats;
    const rankClass = i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : 'rank-other';
    return `
      <tr onclick="openPlayerModal('${p.id}')" style="cursor:pointer">
        <td><div class="rank-badge ${rankClass}">${i + 1}</div></td>
        <td style="font-weight:700">${p.name}</td>
        <td>${b.matches}</td>
        <td>${b.innings}</td>
        <td class="highlight-val">${b.runs.toLocaleString()}</td>
        <td>${b.hs}</td>
        <td>${b.avg}</td>
        <td>${b.sr}</td>
        <td>${b.hundreds}</td>
        <td>${b.fifties}</td>
        <td>${b.fours}</td>
        <td>${b.sixes}</td>
      </tr>
    `;
  }).join('');
}

function renderBowlingStats() {
  const bowlers = CSK_PLAYERS.filter(p => p.bowling_stats !== null);
  currentBowlingData = [...bowlers].sort((a, b) => b.bowling_stats.wickets - a.bowling_stats.wickets);
  renderBowlingTable(currentBowlingData);
}

function renderBowlingTable(data) {
  const tbody = document.getElementById('bowlingTbody');
  if (!tbody) return;
  tbody.innerHTML = data.map((p, i) => {
    const b = p.bowling_stats;
    const rankClass = i === 0 ? 'rank-1' : i === 1 ? 'rank-2' : i === 2 ? 'rank-3' : 'rank-other';
    return `
      <tr onclick="openPlayerModal('${p.id}')" style="cursor:pointer">
        <td><div class="rank-badge ${rankClass}">${i + 1}</div></td>
        <td style="font-weight:700">${p.name}</td>
        <td>${b.matches}</td>
        <td>${b.overs}</td>
        <td class="highlight-val">${b.wickets}</td>
        <td>${b.best}</td>
        <td>${b.avg}</td>
        <td>${b.economy}</td>
        <td>${b.sr}</td>
        <td>${b.fourW}</td>
        <td>${b.fiveW}</td>
      </tr>
    `;
  }).join('');
}

// ---- STATS TAB SWITCH ----
function switchStatsTab(tab) {
  document.querySelectorAll('.stats-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.stats-panel').forEach(p => p.classList.remove('active'));
  if (tab === 'batting') {
    document.getElementById('battingTabBtn').classList.add('active');
    document.getElementById('battingStats').classList.add('active');
  } else {
    document.getElementById('bowlingTabBtn').classList.add('active');
    document.getElementById('bowlingStats').classList.add('active');
  }
}

// ---- FILTER & SORT TABLES ----
function filterTable(type) {
  if (type === 'batting') {
    const q = document.getElementById('battingSearch').value.toLowerCase();
    const filtered = currentBattingData.filter(p => p.name.toLowerCase().includes(q));
    renderBattingTable(filtered);
  } else {
    const q = document.getElementById('bowlingSearch').value.toLowerCase();
    const filtered = currentBowlingData.filter(p => p.name.toLowerCase().includes(q));
    renderBowlingTable(filtered);
  }
}

function sortTable(type) {
  if (type === 'batting') {
    const sort = document.getElementById('battingSort').value;
    const sorted = [...currentBattingData].sort((a, b) => {
      const stats = { runs: (p) => p.batting_stats.runs, avg: (p) => p.batting_stats.avg, sr: (p) => p.batting_stats.sr, matches: (p) => p.batting_stats.matches, hundreds: (p) => p.batting_stats.hundreds, fifties: (p) => p.batting_stats.fifties };
      return (stats[sort] ? stats[sort](b) - stats[sort](a) : 0);
    });
    renderBattingTable(sorted);
  } else {
    const sort = document.getElementById('bowlingSort').value;
    const sorted = [...currentBowlingData].sort((a, b) => {
      if (sort === 'wickets') return b.bowling_stats.wickets - a.bowling_stats.wickets;
      if (sort === 'economy') return a.bowling_stats.economy - b.bowling_stats.economy;
      if (sort === 'avg') return a.bowling_stats.avg - b.bowling_stats.avg;
      if (sort === 'matches') return b.bowling_stats.matches - a.bowling_stats.matches;
      return 0;
    });
    renderBowlingTable(sorted);
  }
}

// ---- MATCHES RENDER ----
function renderMatches() {
  currentMatchData = [...CSK_MATCHES];
  applyMatchFilter(currentMatchData);
}

function filterMatches() {
  const year = document.getElementById('yearFilter').value;
  const result = document.getElementById('resultFilter').value;
  const search = document.getElementById('matchSearch').value.toLowerCase();

  let filtered = CSK_MATCHES.filter(m => {
    if (year !== 'all' && m.year !== parseInt(year)) return false;
    if (result !== 'all' && m.result !== result) return false;
    if (search && !m.opponent.toLowerCase().includes(search)) return false;
    return true;
  });

  applyMatchFilter(filtered);
}

function applyMatchFilter(data) {
  const list = document.getElementById('matchesList');
  const countEl = document.getElementById('matchCount');
  if (!list) return;

  countEl.textContent = `Showing ${data.length} match${data.length !== 1 ? 'es' : ''}`;

  if (data.length === 0) {
    list.innerHTML = '<div style="text-align:center;padding:60px 0;color:#9E9E9E;font-size:16px;">No matches found for selected filters.</div>';
    return;
  }

  list.innerHTML = data.map(m => `
    <div class="match-card">
      <div class="match-result-badge ${m.result === 'W' ? 'match-win' : 'match-loss'}">${m.result}</div>
      <div class="match-info">
        <div class="match-teams">CSK vs ${m.opponent}</div>
        <div class="match-meta">📅 ${m.date} &nbsp;|&nbsp; 📍 ${m.venue} &nbsp;|&nbsp; 🏷️ IPL ${m.year} – ${m.phase}</div>
      </div>
      <div class="match-score">
        <div class="match-score-main">CSK: ${m.csk_score}</div>
        <div class="match-score-detail">${m.opponent.split(' ').slice(-1)[0]}: ${m.opp_score}</div>
        <div class="match-margin ${m.result === 'W' ? 'margin-win' : 'margin-loss'}">${m.result === 'W' ? '✅' : '❌'} ${m.margin}</div>
      </div>
    </div>
  `).join('');
}

// ---- RECORDS RENDER ----
function renderRecords() {
  const grid = document.getElementById('recordsGrid');
  if (!grid) return;
  grid.innerHTML = CSK_RECORDS.map((r, i) => `
    <div class="record-card ${r.gold ? 'gold' : ''}" style="animation: fadeUp 0.5s ease ${i * 0.06}s both">
      <div class="record-icon">${r.icon}</div>
      <div class="record-title">${r.category}</div>
      <div class="record-holder">${r.holder}</div>
      <div class="record-value">${r.value}</div>
      <div class="record-desc">${r.desc}</div>
    </div>
  `).join('');
}

// ---- SMOOTH ANCHOR LINKS ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
  });
});
