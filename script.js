// VibeCode & AI Portal — Script
// Frontend-only prototype. No data is persisted.

document.addEventListener('DOMContentLoaded', () => {

  // ── Mobile nav ───────────────────────────────────────────
  const navLinks = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.nav-hamburger');
  hamburger?.addEventListener('click', () => navLinks.classList.toggle('open'));
  document.addEventListener('click', e => {
    if (!e.target.closest('.nav')) navLinks?.classList.remove('open');
  });

  // ── Render: project cards ────────────────────────────────
  function renderProjectCard(p) {
    return `
      <div class="card" data-type="${p.type}" data-status="${p.status}" data-owner="${p.owner}" data-category="${p.category}">
        <div class="card-body">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px;">
            <div>
              <div class="card-title">${p.name}</div>
              <div class="card-sub">${p.owner} &middot; ${p.category}</div>
            </div>
            ${statusBadge(p.status)}
          </div>
          <p class="card-desc">${p.purpose}</p>
          <div class="card-meta">
            ${typeBadge(p.type)}
            <span class="badge badge-soon" style="font-size:.68rem;">${p.deploymentPath}</span>
          </div>
        </div>
        <div class="card-foot">
          <span class="text-xs text-muted" style="margin-right:auto;">${p.owner}</span>
          <a href="#" class="btn btn-outline btn-sm">Repo ↗</a>
          <a href="#" class="btn btn-red btn-sm">Open ↗</a>
        </div>
      </div>`;
  }

  // ── Project directory ────────────────────────────────────
  const projectGrid = document.getElementById('project-grid');
  const noResults = document.getElementById('no-results');

  if (projectGrid) {
    const searchInput = document.getElementById('search-input');
    const filterType = document.getElementById('filter-type');
    const filterStatus = document.getElementById('filter-status');
    const filterOwner = document.getElementById('filter-owner');

    // Populate owner options
    const ownerFilter = document.getElementById('filter-owner');
    if (ownerFilter) {
      const owners = [...new Set(ALL_PROJECTS.map(p => p.owner))];
      owners.forEach(o => {
        const opt = document.createElement('option');
        opt.value = o; opt.textContent = o;
        ownerFilter.appendChild(opt);
      });
    }

    function renderProjects(data) {
      if (data.length === 0) {
        projectGrid.innerHTML = '';
        if (noResults) noResults.style.display = 'block';
        return;
      }
      if (noResults) noResults.style.display = 'none';
      projectGrid.innerHTML = data.map(renderProjectCard).join('');
    }

    function applyFilters() {
      let data = [...ALL_PROJECTS];
      const q = searchInput?.value.toLowerCase() || '';
      const type = filterType?.value || '';
      const status = filterStatus?.value || '';
      const owner = filterOwner?.value || '';

      if (q) data = data.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.purpose.toLowerCase().includes(q) ||
        p.owner.toLowerCase().includes(q)
      );
      if (type) data = data.filter(p => p.type === type);
      if (status) data = data.filter(p => p.status === status);
      if (owner) data = data.filter(p => p.owner === owner);
      renderProjects(data);
    }

    renderProjects(ALL_PROJECTS);
    searchInput?.addEventListener('input', applyFilters);
    filterType?.addEventListener('change', applyFilters);
    filterStatus?.addEventListener('change', applyFilters);
    filterOwner?.addEventListener('change', applyFilters);
  }

  // ── Home: featured projects ──────────────────────────────
  const featuredGrid = document.getElementById('featured-projects');
  if (featuredGrid) {
    featuredGrid.innerHTML = ALL_PROJECTS.slice(0, 3).map(renderProjectCard).join('');
  }

  // ── Home: featured people ────────────────────────────────
  const featuredPeople = document.getElementById('featured-people');
  if (featuredPeople) {
    featuredPeople.innerHTML = PEOPLE.map(p => `
      <a href="${p.page}" class="card" style="display:flex;gap:18px;align-items:flex-start;padding:22px;text-decoration:none;color:inherit;">
        <div class="person-avatar" style="background:${p.color};width:52px;height:52px;font-size:1.25rem;box-shadow:0 0 0 2px ${p.color},0 0 0 4px rgba(0,0,0,.08);">${p.initials}</div>
        <div>
          <div class="card-title">${p.name}</div>
          <div class="card-sub">${p.role}</div>
          <p class="card-desc" style="margin-top:6px;">${p.bio.substring(0,100)}…</p>
          <div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap;">
            ${p.tags.map(t => `<span class="badge badge-soon">${t}</span>`).join('')}
          </div>
        </div>
      </a>
    `).join('');
  }

  // ── People directory ─────────────────────────────────────
  const peopleGrid = document.getElementById('people-grid');
  if (peopleGrid) {
    peopleGrid.innerHTML = PEOPLE.map(p => `
      <div class="person-card">
        <div class="person-card-top">
          <div class="person-avatar" style="background:${p.color};">${p.initials}</div>
          <div class="person-name">${p.name}</div>
          <div class="person-role">${p.role}</div>
          <div class="person-focus">${p.focus}</div>
          <div class="person-bio">${p.bio}</div>
          <div class="person-tags">
            ${p.tags.map(t => `<span class="person-tag">${t}</span>`).join('')}
          </div>
        </div>
        <div class="person-projects">
          <h4>Projects &amp; Tools</h4>
          ${p.projects.map(proj => `
            <span class="proj-pill">
              <span class="pname">${proj.name}</span>
              ${typeBadge(proj.type)}
              ${statusBadge(proj.status)}
            </span>
          `).join('')}
        </div>
        <div class="person-foot">
          <a href="${p.page}" class="btn btn-red" style="flex:1;justify-content:center;">
            View Repository →
          </a>
        </div>
      </div>
    `).join('');
  }

  // ── Individual person page ───────────────────────────────
  const personProjects = document.getElementById('person-projects');
  if (personProjects) {
    const personId = document.body.dataset.person;
    const person = PEOPLE.find(p => p.id === personId);
    if (person) {
      const projects = ALL_PROJECTS.filter(p => p.ownerId === person.id);
      personProjects.innerHTML = projects.length
        ? projects.map(renderProjectCard).join('')
        : `<div class="card card-body" style="color:var(--text-muted);font-size:.9rem;">No projects listed yet.</div>`;
    }
  }

  // ── Tools list ───────────────────────────────────────────
  const toolsList = document.getElementById('tools-list');
  if (toolsList) {
    toolsList.innerHTML = MOCK_TOOLS.map(t => `
      <div class="card">
        <div class="card-body">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px;">
            <div>
              <div class="card-title">${t.name}</div>
              <div class="card-sub">${t.owner} &middot; ${t.category}</div>
            </div>
            ${statusBadge(t.status)}
          </div>
          <p class="card-desc">${t.description}</p>
        </div>
        <div class="card-foot">
          <span class="text-xs text-muted" style="margin-right:auto;">${t.deploymentPath}</span>
          <a href="${t.repoUrl}" class="btn btn-outline btn-sm">Repo ↗</a>
          <a href="${t.liveUrl}" class="btn btn-red btn-sm">Open ↗</a>
        </div>
      </div>
    `).join('');
  }

  // ── Apps list ────────────────────────────────────────────
  const appsList = document.getElementById('apps-list');
  if (appsList) {
    appsList.innerHTML = MOCK_APPS.map(a => `
      <div class="card">
        <div class="card-body">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:8px;">
            <div>
              <div class="card-title">${a.name}</div>
              <div class="card-sub">${a.owner} &middot; ${a.category}</div>
            </div>
            ${statusBadge(a.status)}
          </div>
          <p class="card-desc">${a.description}</p>
          <div class="card-meta" style="margin-top:12px;">
            <span class="badge badge-soon">Auth: ${a.authRequired ? 'Required' : 'None'}</span>
            <span class="badge badge-soon">DB: ${a.dbRequired ? 'Yes' : 'No'}</span>
            <span class="badge badge-soon">${a.environment}</span>
          </div>
        </div>
        <div class="card-foot">
          <span class="text-xs text-muted" style="margin-right:auto;">${a.deploymentPath}</span>
          <a href="${a.repoUrl}" class="btn btn-outline btn-sm">Repo ↗</a>
          <a href="${a.liveUrl}" class="btn btn-red btn-sm">Open ↗</a>
        </div>
      </div>
    `).join('');
  }

  // ── Agents ───────────────────────────────────────────────
  const agentBlock = document.getElementById('agents-block');
  if (agentBlock) {
    const a = MOCK_AGENTS[0];
    agentBlock.innerHTML = `
      <div class="agent-block">
        <div class="agent-block-inner">
          <div class="agent-icon">🤖</div>
          <span class="agent-tag">Future Capability</span>
          <h3 style="margin-top:14px;">${a.name}</h3>
          <p>${a.description}</p>
          <div class="agent-ideas">
            ${a.examples.map(ex => `<span class="agent-idea">${ex}</span>`).join('')}
          </div>
        </div>
      </div>`;
  }

  // ── Accordion ────────────────────────────────────────────
  document.querySelectorAll('.accordion-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const isOpen = btn.classList.contains('open');
      document.querySelectorAll('.accordion-btn.open').forEach(b => {
        b.classList.remove('open');
        b.nextElementSibling.classList.remove('open');
      });
      if (!isOpen) {
        btn.classList.add('open');
        btn.nextElementSibling.classList.add('open');
      }
    });
  });
  document.querySelector('.accordion-btn')?.click();

  // ── Deployment path selector ─────────────────────────────
  document.querySelectorAll('.path-card').forEach(card => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.path-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      const target = card.dataset.path;
      document.querySelectorAll('.path-detail').forEach(d => d.classList.remove('active'));
      document.getElementById(target)?.classList.add('active');
    });
  });
  document.querySelector('.path-card')?.click();

  // ── Tool form ────────────────────────────────────────────
  const toolForm = document.getElementById('tool-form');
  const toolSuccess = document.getElementById('tool-success');
  toolForm?.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    ['tool-name', 'tool-purpose'].forEach(id => {
      const el = document.getElementById(id);
      const err = document.getElementById(id + '-err');
      if (!el?.value.trim()) {
        el?.classList.add('error'); err?.classList.add('show'); valid = false;
      } else {
        el?.classList.remove('error'); err?.classList.remove('show');
      }
    });
    if (valid) {
      toolForm.reset();
      toolSuccess?.classList.add('show');
      toolSuccess?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  toolForm?.querySelectorAll('input, textarea, select').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      el.parentElement.querySelector('.error-msg')?.classList.remove('show');
      toolSuccess?.classList.remove('show');
    });
  });

  // ── App form ─────────────────────────────────────────────
  const appForm = document.getElementById('app-form');
  const appSuccess = document.getElementById('app-success');
  const reqAppFields = ['app-name', 'app-purpose', 'app-repo', 'app-biz-owner', 'app-tech-owner'];
  appForm?.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    reqAppFields.forEach(id => {
      const el = document.getElementById(id);
      const err = document.getElementById(id + '-err');
      if (!el?.value.trim()) {
        el?.classList.add('error'); err?.classList.add('show'); valid = false;
      } else {
        el?.classList.remove('error'); err?.classList.remove('show');
      }
    });
    if (valid) {
      appForm.reset();
      appSuccess?.classList.add('show');
      appSuccess?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
  appForm?.querySelectorAll('input, textarea, select').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      el.parentElement.querySelector('.error-msg')?.classList.remove('show');
      appSuccess?.classList.remove('show');
    });
  });

});
