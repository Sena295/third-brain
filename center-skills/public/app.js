'use strict';

const state = {
  data: null,
  view: 'kanban',
  search: '',
  sourceId: 'all',
  group: 'all',
  mode: 'all',
  kanbanScope: 'claude',
  sortKey: 'usageCount',
  sortDir: 'desc',
  modalSkillId: null,
  modalMdMode: 'rendered',
  dragId: null,
  toastTimer: null,
};

const $ = (sel) => document.querySelector(sel);

function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatBytes(bytes) {
  const n = Number(bytes || 0);
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function createRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gauss(rng) {
  return Math.sqrt(-2 * Math.log(Math.max(rng(), 1e-9))) * Math.cos(2 * Math.PI * rng());
}

function quadPoint(a, b, c, t) {
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * b.x + t * t * c.x,
    y: u * u * a.y + 2 * u * t * b.y + t * t * c.y,
  };
}

function drawSpaceSky() {
  const canvas = $('#space-canvas');
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  ctx.fillStyle = '#050507';
  ctx.fillRect(0, 0, w, h);

  const rng = createRng(7);
  const areaScale = Math.max(1, Math.min(2.4, (w * h) / (760 * 600)));

  const bands = [
    {
      a: { x: -0.15 * w, y: 0.62 * h },
      b: { x: 0.45 * w, y: 0.34 * h },
      c: { x: 1.15 * w, y: 0.30 * h },
      n: Math.round(700 * areaScale),
      rx: 0.32 * w,
      ini: 0.075,
      fim: 0.04,
    },
    {
      a: { x: 0.42 * w, y: 0.40 * h },
      b: { x: 0.72 * w, y: 0.42 * h },
      c: { x: 0.80 * w, y: 0.62 * h },
      n: Math.round(220 * areaScale),
      rx: 0.18 * w,
      ini: 0.028,
      fim: 0.028,
    },
  ];

  for (const f of bands) {
    for (let k = 0; k <= 8; k += 1) {
      const t = k / 8;
      const p = quadPoint(f.a, f.b, f.c, t);
      const ry = (f.ini + (f.fim - f.ini) * t) * h * 1.7;
      for (let c = 1; c <= 6; c += 1) {
        ctx.fillStyle = 'rgba(201, 204, 214, 0.02)';
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, (f.rx * c) / 12, (ry * c) / 12, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  for (const f of bands) {
    for (let i = 0; i < f.n; i += 1) {
      const t = rng();
      const p = quadPoint(f.a, f.b, f.c, t);
      const q = quadPoint(f.a, f.b, f.c, Math.min(1, t + 0.01));
      const tx = q.x - p.x;
      const ty = q.y - p.y;
      const ln = Math.hypot(tx, ty) || 1;
      const esp = (f.ini + (f.fim - f.ini) * t) * h;
      const off = gauss(rng) * esp;
      const ao = gauss(rng) * 8;
      const px = p.x + (-ty / ln) * off + (tx / ln) * ao;
      const py = p.y + (tx / ln) * off + (ty / ln) * ao;
      if (px < 0 || px > w || py < 0 || py > h) continue;
      const perto = Math.exp(-((off / esp) * (off / esp)) / 2);
      const r = 0.5 + rng() * 0.9 + (rng() < 0.02 ? 0.9 : 0);
      const alfa = Math.min(1, 0.1 + perto * 0.55 * rng() + (rng() < 0.04 ? 0.4 : 0));
      ctx.fillStyle = `rgba(232, 233, 239, ${alfa.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const fieldCount = Math.round(180 * areaScale);
  for (let i = 0; i < fieldCount; i += 1) {
    const px = rng() * w;
    const py = rng() * h;
    const forte = rng() < 0.08;
    const r = forte ? 1 + rng() * 0.9 : 0.45 + rng() * 0.7;
    const alfa = forte ? 0.9 : 0.2 + rng() * 0.6;
    ctx.fillStyle = `rgba(255, 255, 255, ${alfa.toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const grad = ctx.createLinearGradient(0, h * 0.55, 0, h);
  grad.addColorStop(0, 'rgba(3, 3, 4, 0)');
  grad.addColorStop(1, 'rgba(3, 3, 4, 0.9)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, h * 0.55, w, h * 0.45);
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Erro HTTP ${res.status}`);
    err.retryable = Boolean(data.retryable);
    err.status = res.status;
    throw err;
  }
  return data;
}

function showToast(message, retryFn = null) {
  const el = $('#toast');
  if (!el) return;
  if (state.toastTimer) clearTimeout(state.toastTimer);
  el.innerHTML = '';
  const span = document.createElement('span');
  span.textContent = message;
  el.appendChild(span);
  if (retryFn) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-sm btn-primary';
    btn.textContent = 'Tentar novamente';
    btn.onclick = () => {
      el.classList.add('hidden');
      retryFn();
    };
    el.appendChild(btn);
  }
  el.classList.remove('hidden');
  state.toastTimer = setTimeout(() => el.classList.add('hidden'), retryFn ? 9000 : 4500);
}

function populateFilters() {
  if (!state.data) return;
  const srcSelect = $('#filter-source');
  const grpSelect = $('#filter-group');

  const prevSrc = state.sourceId;
  srcSelect.innerHTML = '<option value="all">Todos os agentes / origens</option>';
  for (const s of state.data.sources) {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.label} (${s.count})`;
    srcSelect.appendChild(opt);
  }
  srcSelect.value = prevSrc;

  const groups = Array.from(new Set(state.data.skills.map((s) => s.originGroup))).sort((a, b) => a.localeCompare(b));
  const prevGrp = state.group;
  grpSelect.innerHTML = '<option value="all">Todas as famílias</option>';
  for (const g of groups) {
    const opt = document.createElement('option');
    opt.value = g;
    opt.textContent = g;
    grpSelect.appendChild(opt);
  }
  grpSelect.value = prevGrp;
}

function getFilteredSkills(forKanban = false) {
  if (!state.data) return [];
  const q = state.search.trim().toLowerCase();
  return state.data.skills.filter((s) => {
    if (forKanban && state.kanbanScope === 'claude' && state.sourceId === 'all') {
      if (s.sourceId !== 'claude-active' && s.sourceId !== 'claude-old') return false;
    }
    if (forKanban && state.kanbanScope === 'all' && state.sourceId === 'all' && s.baseState === 'archive') {
      return false;
    }
    if (state.sourceId !== 'all' && s.sourceId !== state.sourceId) return false;
    if (state.group !== 'all' && s.originGroup !== state.group) return false;
    if (state.mode === 'multi-agent' && !s.architecture.isMultiAgent) return false;
    if (state.mode === 'used' && s.usageCount <= 0) return false;
    if (state.mode === 'unused' && s.usageCount > 0) return false;
    if (state.mode === 'duplicated' && s.duplicateCount <= 1) return false;
    if (state.mode === 'divergent' && s.hashStatus !== 'divergente') return false;
    if (state.mode === 'favorite' && !s.favorite) return false;
    if (q) {
      const hay = [
        s.name,
        s.folderName,
        s.description,
        s.summary,
        s.agent,
        s.sourceLabel,
        s.originGroup,
        s.folderPath,
        s.architecture.executionMode,
        ...(s.recommendedProjects || []),
        ...(s.applicationTypes || []),
        ...(s.architecture.capabilities || []),
        s.customNote || '',
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderKpis() {
  const s = state.data.summary;
  const kpis = [
    {
      label: 'Ativas (Claude)',
      dot: 'dot-active',
      value: s.claudeActive,
      sub: 'Em .claude\\skills',
      tip: 'Skills ativas na pasta principal do Claude Code (excluindo shell e synced)',
      action: () => {
        state.view = 'kanban';
        state.sourceId = 'claude-active';
        state.mode = 'all';
        syncControlsAndRender();
      },
    },
    {
      label: 'Em teste',
      dot: 'dot-testing',
      value: s.inTesting,
      sub: 'Marcadas no quadro',
      tip: 'Skills ativas marcadas por você na coluna Em teste',
      action: () => {
        state.view = 'kanban';
        state.sourceId = 'all';
        state.mode = 'all';
        syncControlsAndRender();
      },
    },
    {
      label: 'Desativadas',
      dot: 'dot-disabled',
      value: s.claudeDisabled,
      sub: 'Em .claude\\skills_OLD',
      tip: 'Skills movidas para skills_OLD (preservadas, nada apagado)',
      action: () => {
        state.view = 'kanban';
        state.sourceId = 'claude-old';
        state.mode = 'all';
        syncControlsAndRender();
      },
    },
    {
      label: 'Inventário Total',
      dot: '',
      value: s.totalInstances,
      sub: `${s.uniqueNames} nomes únicos`,
      tip: 'Total de pastas com SKILL.md varridas em todos os agentes e acervo',
      action: () => {
        state.view = 'inventory';
        state.sourceId = 'all';
        state.mode = 'all';
        syncControlsAndRender();
      },
    },
    {
      label: 'Duplicadas',
      dot: s.divergentNamesCount > 0 ? 'dot-danger' : '',
      value: s.duplicateNamesCount,
      sub: `${s.divergentNamesCount} divergentes no hash`,
      tip: 'Nomes de skill que existem em 2 ou mais pastas; divergentes possuem SKILL.md diferente',
      action: () => {
        state.view = 'duplicates';
        state.sourceId = 'all';
        state.mode = 'all';
        syncControlsAndRender();
      },
    },
    {
      label: 'Uso Real',
      dot: 'dot-active',
      value: s.totalUniqueCalls,
      sub: `${s.usedSkillsCount} skills · ${s.jsonlFilesCount} logs`,
      tip: `Chamadas únicas (por tool_use.id) da ferramenta Skill nos .jsonl do Claude Code (${s.totalRawHits} ocorrências brutas)`,
      action: () => {
        state.view = 'inventory';
        state.sourceId = 'all';
        state.mode = 'used';
        syncControlsAndRender();
      },
    },
  ];

  const strip = $('#kpi-strip');
  strip.innerHTML = '';
  for (const k of kpis) {
    const div = document.createElement('div');
    div.className = 'kpi-card';
    div.title = k.tip;
    div.innerHTML = `
      <div class="kpi-label">${k.dot ? `<span class="dot ${k.dot}"></span>` : ''}${esc(k.label)}</div>
      <div class="kpi-value">${esc(k.value)}</div>
      <div class="kpi-sub">${esc(k.sub)}</div>
    `;
    div.onclick = k.action;
    strip.appendChild(div);
  }
}

function statusChipHtml(skill) {
  if (skill.kanbanColumn === 'testing') {
    return '<span class="chip chip-testing" title="Marcada em teste no quadro">Em teste</span>';
  }
  if (skill.baseState === 'disabled') {
    return '<span class="chip chip-disabled" title="Pasta localizada em skills_OLD">Desativada</span>';
  }
  if (skill.baseState === 'archive') {
    return '<span class="chip" title="Pasta no acervo central">Acervo</span>';
  }
  return '<span class="chip chip-active" title="Skill ativa no agente">Ativa</span>';
}

function renderCard(skill) {
  const card = document.createElement('article');
  card.className = 'card';
  card.draggable = true;
  card.dataset.id = skill.id;
  card.title = 'Clique para abrir a ficha detalhada da skill (execução, arquitetura, projetos recomendados e SKILL.md)';

  const multiBadge = skill.architecture.isMultiAgent
    ? '<span class="chip chip-strong" title="Trabalha com múltiplos agentes ou subagentes">Multi-agent</span>'
    : `<span class="chip" title="Modo de execução detectado">${esc(skill.architecture.executionMode.split(' ')[0])}</span>`;

  const dupBadge =
    skill.hashStatus === 'divergente'
      ? `<span class="chip chip-danger" title="Mesmo nome em ${skill.duplicateCount} locais com SKILL.md diferente">Divergente (${skill.duplicateCount})</span>`
      : skill.duplicateCount > 1
        ? `<span class="chip" title="Mesmo nome em ${skill.duplicateCount} locais com hash idêntico">×${skill.duplicateCount}</span>`
        : '';

  const usageBadge =
    skill.usageCount > 0
      ? `<span class="chip chip-active" title="Chamada ${skill.usageCount} vez(es) única(s) nos históricos do Claude Code">${skill.usageCount} uso${skill.usageCount > 1 ? 's' : ''}</span>`
      : '';

  const toggleBtn = skill.canToggle
    ? `<button type="button" class="btn btn-sm ${skill.sourceId === 'claude-old' ? 'btn-status-active' : 'btn-status-disabled'}" data-action="toggle" data-id="${esc(skill.id)}" title="${skill.sourceId === 'claude-old' ? 'Ativar: mover pasta inteira de skills_OLD para skills' : 'Desativar: mover pasta inteira de skills para skills_OLD'}">${skill.sourceId === 'claude-old' ? 'Ativar' : 'Desativar'}</button>`
    : '';

  card.innerHTML = `
    <div class="card-top">
      <h3>${esc(skill.name)}</h3>
      <button type="button" class="star-btn ${skill.favorite ? 'fav' : ''}" data-action="fav" data-id="${esc(skill.id)}" title="${skill.favorite ? 'Remover dos favoritos' : 'Fixar skill favorita no topo'}" aria-label="Favoritar">
        ${skill.favorite ? '★' : '☆'}
      </button>
    </div>
    <p class="card-desc">${esc(skill.summary)}</p>
    <div class="chips">
      <span class="chip" title="Agente ou origem">${esc(skill.agent)}</span>
      <span class="chip" title="Família / categoria">${esc(skill.originGroup)}</span>
      ${multiBadge}
      ${usageBadge}
      ${dupBadge}
    </div>
    <div class="card-foot">
      <div class="card-meta">
        <span title="Tamanho total da pasta da skill">${esc(formatBytes(skill.sizeBytes))}</span>
        <span>·</span>
        <span title="Última modificação (dd/mm/aaaa)">${esc(skill.modifiedAt)}</span>
      </div>
      <div class="card-actions">
        ${toggleBtn}
      </div>
    </div>
  `;

  card.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (btn) {
      e.stopPropagation();
      const act = btn.dataset.action;
      if (act === 'toggle') handleToggle(skill);
      if (act === 'fav') handleFavorite(skill.id);
      return;
    }
    openDetailModal(skill.id);
  });

  card.addEventListener('dragstart', (e) => {
    state.dragId = skill.id;
    card.classList.add('dragging');
    e.dataTransfer.setData('text/plain', skill.id);
    e.dataTransfer.effectAllowed = 'move';
  });

  card.addEventListener('dragend', () => {
    state.dragId = null;
    card.classList.remove('dragging');
    document.querySelectorAll('.column.drop-target').forEach((c) => c.classList.remove('drop-target'));
  });

  return card;
}

function renderKanban() {
  const skills = getFilteredSkills(true);
  const cols = [
    {
      id: 'active',
      label: 'Ativas',
      dot: 'dot-active',
      wide: true,
      tip: 'Skills ativas disponíveis para uso. Arraste um card para cá para ativar.',
      items: skills.filter((s) => s.kanbanColumn === 'active'),
    },
    {
      id: 'testing',
      label: 'Em teste',
      dot: 'dot-testing',
      wide: false,
      tip: 'Skills em avaliação. Permanecem ativas na pasta, destacadas aqui.',
      items: skills.filter((s) => s.kanbanColumn === 'testing'),
    },
    {
      id: 'disabled',
      label: 'Desativadas (_OLD)',
      dot: 'dot-disabled',
      wide: false,
      tip: 'Skills movidas para .claude\\skills_OLD (nada é apagado). Arraste para cá para desativar.',
      items: skills.filter((s) => s.kanbanColumn === 'disabled'),
    },
  ];

  const board = document.createElement('div');
  board.className = 'board';

  for (const col of cols) {
    const section = document.createElement('section');
    section.className = `column${col.wide ? ' wide' : ''}`;
    section.dataset.col = col.id;

    section.innerHTML = `
      <header title="${esc(col.tip)}">
        <span class="dot ${col.dot}"></span>
        <span>${esc(col.label)}</span>
        <span class="count">${col.items.length}</span>
      </header>
      <div class="column-cards"></div>
    `;

    const list = section.querySelector('.column-cards');
    if (col.items.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-box';
      empty.style.padding = '22px 12px';
      empty.style.fontSize = '12.5px';
      empty.textContent = 'Nenhuma skill nesta coluna com os filtros atuais.';
      list.appendChild(empty);
    } else {
      for (const sk of col.items) {
        list.appendChild(renderCard(sk));
      }
    }

    section.addEventListener('dragover', (e) => {
      e.preventDefault();
      section.classList.add('drop-target');
    });
    section.addEventListener('dragleave', (e) => {
      if (!section.contains(e.relatedTarget)) section.classList.remove('drop-target');
    });
    section.addEventListener('drop', (e) => {
      e.preventDefault();
      section.classList.remove('drop-target');
      const id = e.dataTransfer.getData('text/plain') || state.dragId;
      if (id) handleMoveStatus(id, col.id);
    });

    board.appendChild(section);
  }

  return board;
}

function renderInventoryTable() {
  const skills = getFilteredSkills(false).slice();
  const dir = state.sortDir === 'asc' ? 1 : -1;
  skills.sort((a, b) => {
    const k = state.sortKey;
    if (k === 'usageCount' || k === 'sizeBytes' || k === 'modifiedMs' || k === 'duplicateCount') {
      return ((a[k] || 0) - (b[k] || 0)) * dir || a.name.localeCompare(b.name);
    }
    return String(a[k] || '').localeCompare(String(b[k] || '')) * dir;
  });

  if (skills.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-box';
    empty.textContent = 'Nenhuma skill encontrada com os filtros selecionados.';
    return empty;
  }

  const wrap = document.createElement('div');
  wrap.className = 'table-wrap';
  const arrow = (k) => (state.sortKey === k ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '');

  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th data-sort="name" title="Ordenar por nome da skill">Skill${arrow('name')}</th>
          <th data-sort="agent" title="Ordenar por agente ou pasta de origem">Agente / Origem${arrow('agent')}</th>
          <th data-sort="originGroup" title="Ordenar por família">Família${arrow('originGroup')}</th>
          <th title="Arquitetura de execução e suporte multi-agent">Arquitetura</th>
          <th data-sort="usageCount" class="num" title="Ordenar por chamadas reais no Claude Code">Uso${arrow('usageCount')}</th>
          <th data-sort="sizeBytes" class="num" title="Ordenar por tamanho da pasta">Tamanho${arrow('sizeBytes')}</th>
          <th data-sort="modifiedMs" class="num" title="Ordenar por data da última modificação">Data${arrow('modifiedMs')}</th>
          <th title="Hash curto do SKILL.md e status de duplicidade">Hash</th>
          <th title="Estado atual da skill">Estado</th>
          <th title="Ações disponíveis">Ações</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  `;

  wrap.querySelectorAll('th[data-sort]').forEach((th) => {
    th.onclick = () => {
      const k = th.dataset.sort;
      if (state.sortKey === k) state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      else {
        state.sortKey = k;
        state.sortDir = k === 'name' || k === 'agent' ? 'asc' : 'desc';
      }
      renderMain();
    };
  });

  const tbody = wrap.querySelector('tbody');
  for (const s of skills) {
    const tr = document.createElement('tr');
    const hashChip =
      s.hashStatus === 'divergente'
        ? `<span class="chip chip-danger mono" title="Conteúdo divergente entre ${s.duplicateCount} cópias">${esc(s.hashShort)}</span>`
        : s.duplicateCount > 1
          ? `<span class="chip mono" title="Hash idêntico em ${s.duplicateCount} locais">${esc(s.hashShort)} ×${s.duplicateCount}</span>`
          : `<span class="mono" style="color:var(--text-3)" title="Skill única">${esc(s.hashShort)}</span>`;

    tr.innerHTML = `
      <td>
        <div class="cell-name" data-open="${esc(s.id)}" title="${esc(s.folderPath)}">${s.favorite ? '★ ' : ''}${esc(s.name)}</div>
        <div class="cell-desc" title="${esc(s.summary)}">${esc(s.summary)}</div>
      </td>
      <td title="${esc(s.folderPath)}">${esc(s.sourceLabel)}</td>
      <td><span class="chip">${esc(s.originGroup)}</span></td>
      <td>
        <span class="chip ${s.architecture.isMultiAgent ? 'chip-strong' : ''}" title="${esc(s.architecture.multiAgentDetail)}">${esc(s.architecture.isMultiAgent ? 'Multi-agent' : s.architecture.executionMode)}</span>
      </td>
      <td class="num" title="${s.lastUsedAt ? 'Último uso em ' + s.lastUsedAt : 'Sem chamadas registradas'}">${s.usageCount}</td>
      <td class="num" title="${s.fileCount} arquivo(s)">${esc(formatBytes(s.sizeBytes))}</td>
      <td class="num">${esc(s.modifiedAt)}</td>
      <td>${hashChip}</td>
      <td>${statusChipHtml(s)}</td>
      <td>
        <div style="display:flex;gap:6px;white-space:nowrap;">
          <button type="button" class="btn btn-sm" data-open="${esc(s.id)}" title="Abrir ficha detalhada">Detalhes</button>
          ${s.canToggle ? `<button type="button" class="btn btn-sm ${s.sourceId === 'claude-old' ? 'btn-status-active' : 'btn-status-disabled'}" data-toggle="${esc(s.id)}" title="${s.sourceId === 'claude-old' ? 'Mover pasta para skills' : 'Mover pasta para skills_OLD'}">${s.sourceId === 'claude-old' ? 'Ativar' : 'Desativar'}</button>` : ''}
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  }

  tbody.addEventListener('click', (e) => {
    const openEl = e.target.closest('[data-open]');
    if (openEl) {
      openDetailModal(openEl.dataset.open);
      return;
    }
    const togEl = e.target.closest('[data-toggle]');
    if (togEl) {
      const sk = state.data.skills.find((x) => x.id === togEl.dataset.toggle);
      if (sk) handleToggle(sk);
    }
  });

  return wrap;
}

function renderDuplicates() {
  const q = state.search.trim().toLowerCase();
  const groups = state.data.duplicateGroups.filter((g) => {
    if (state.mode === 'divergent' && g.hashStatus !== 'divergente') return false;
    if (q) {
      const matchName = g.name.toLowerCase().includes(q);
      const matchPath = g.items.some((i) => i.folderPath.toLowerCase().includes(q) || i.sourceLabel.toLowerCase().includes(q));
      if (!matchName && !matchPath) return false;
    }
    return true;
  });

  if (groups.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-box';
    empty.textContent = 'Nenhum grupo de duplicadas encontrado com os filtros atuais.';
    return empty;
  }

  const grid = document.createElement('div');
  grid.className = 'dup-grid';

  for (const g of groups) {
    const card = document.createElement('div');
    card.className = 'dup-card';
    const badge =
      g.hashStatus === 'divergente'
        ? `<span class="chip chip-danger" title="Existem ${g.distinctHashes} versões distintas de SKILL.md">Divergente (${g.distinctHashes} hashes)</span>`
        : `<span class="chip chip-active" title="Todas as cópias têm exatamente o mesmo SHA-256">Idêntica (${g.count} cópias)</span>`;

    card.innerHTML = `
      <div class="dup-head">
        <h3>${esc(g.name)}</h3>
        ${badge}
      </div>
      <div class="dup-list">
        ${g.items
          .map(
            (it) => `
          <div class="dup-item" data-open="${esc(it.id)}" title="Clique para inspecionar esta cópia da skill">
            <div style="min-width:0">
              <div style="font-size:12.5px;font-weight:600">${esc(it.sourceLabel)}</div>
              <div class="dup-item-path">${esc(it.folderPath)}</div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-shrink:0">
              <span class="mono" style="color:var(--text-2)" title="Hash SHA-256 curto">${esc(it.hashShort)}</span>
              <span style="font-size:11.5px;color:var(--text-3)">${esc(it.modifiedAt)}</span>
            </div>
          </div>`
          )
          .join('')}
      </div>
    `;

    card.addEventListener('click', (e) => {
      const item = e.target.closest('[data-open]');
      if (item) openDetailModal(item.dataset.open);
    });
    grid.appendChild(card);
  }
  return grid;
}

function renderLog() {
  const moves = state.data.moves || [];
  if (moves.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-box';
    empty.textContent = 'Nenhuma movimentação ou cópia registrada ainda. Toda ação de ativar, desativar ou copiar fica registrada aqui.';
    return empty;
  }

  const list = document.createElement('div');
  list.className = 'log-list';
  for (const m of moves) {
    const row = document.createElement('div');
    row.className = 'log-row';
    const badge =
      m.status === 'ok'
        ? `<span class="chip chip-active">${esc(m.action)}</span>`
        : `<span class="chip chip-danger">${esc(m.action)} · ERRO</span>`;
    row.innerHTML = `
      <div style="min-width:0;flex:1">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          ${badge}
          <strong>${esc(m.skillName)}</strong>
          <span style="font-size:12px;color:var(--text-3)">${esc(m.at)}</span>
        </div>
        <div class="log-paths">${esc(m.from)} → ${esc(m.to)}</div>
        ${m.error ? `<div style="margin-top:4px;font-size:12px;color:var(--status-danger)">${esc(m.error)}</div>` : ''}
      </div>
    `;
    list.appendChild(row);
  }
  return list;
}

function renderMain() {
  const main = $('#main-content');
  if (!state.data) return;
  main.innerHTML = '';

  const scopeBtn = $('#btn-kanban-scope');
  scopeBtn.style.display = state.view === 'kanban' ? 'inline-flex' : 'none';
  scopeBtn.textContent = state.kanbanScope === 'claude' ? 'Escopo: Claude Code' : 'Escopo: Todos agentes';
  scopeBtn.classList.toggle('active', state.kanbanScope === 'all');

  if (state.view === 'kanban') main.appendChild(renderKanban());
  else if (state.view === 'inventory') main.appendChild(renderInventoryTable());
  else if (state.view === 'duplicates') main.appendChild(renderDuplicates());
  else if (state.view === 'log') main.appendChild(renderLog());

  const s = state.data.summary;
  $('#page-footer').innerHTML = `
    <span>Center Skills · Sena · Servidor local 127.0.0.1:${esc(s.port)}</span>
    <span>Última varredura: ${esc(s.scannedAt)} · Dados em ${esc(s.dataDir)}</span>
  `;
}

function renderSimpleMarkdown(md) {
  const lines = String(md || '').split('\n');
  let html = '';
  let inCode = false;
  let inList = false;

  const closeList = () => {
    if (inList) {
      html += '</ul>';
      inList = false;
    }
  };

  const inline = (txt) =>
    esc(txt)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');

  for (const rawLine of lines) {
    if (rawLine.trim().startsWith('```')) {
      closeList();
      if (!inCode) {
        html += '<pre><code>';
        inCode = true;
      } else {
        html += '</code></pre>';
        inCode = false;
      }
      continue;
    }
    if (inCode) {
      html += `${esc(rawLine)}\n`;
      continue;
    }
    const line = rawLine.trim();
    if (!line) {
      closeList();
      continue;
    }
    const h = line.match(/^(#{1,3})\s+(.+)$/);
    if (h) {
      closeList();
      const lvl = h[1].length;
      html += `<h${lvl}>${inline(h[2])}</h${lvl}>`;
      continue;
    }
    const li = line.match(/^[-*+]\s+(.+)$/) || line.match(/^\d+\.\s+(.+)$/);
    if (li) {
      if (!inList) {
        html += '<ul>';
        inList = true;
      }
      html += `<li>${inline(li[1])}</li>`;
      continue;
    }
    closeList();
    html += `<p>${inline(line)}</p>`;
  }
  closeList();
  if (inCode) html += '</code></pre>';
  return html || '<p style="color:var(--text-3)">Sem conteúdo adicional no corpo do SKILL.md.</p>';
}

async function openDetailModal(id) {
  const overlay = $('#detail-overlay');
  const modal = $('#detail-modal');
  state.modalSkillId = id;
  overlay.classList.remove('hidden');
  modal.innerHTML = '<div class="loading-box">Carregando detalhes completos da skill...</div>';

  try {
    const res = await api(`/api/skills/${encodeURIComponent(id)}/detail`);
    renderDetailModal(res.skill);
  } catch (err) {
    modal.innerHTML = `<div class="empty-box">${esc(err.message)}</div>`;
  }
}

function closeDetailModal() {
  state.modalSkillId = null;
  $('#detail-overlay').classList.add('hidden');
}

function renderDetailModal(sk) {
  const modal = $('#detail-modal');
  const copyTargets = (state.data ? state.data.sources : []).filter((s) => s.copyTarget && s.id !== sk.sourceId);

  const peersHtml =
    sk.peers && sk.peers.length > 1
      ? sk.peers
          .map(
            (p) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 8px;border:1px solid var(--border);border-radius:6px;margin-top:5px;${p.id === sk.id ? 'background:var(--surface-3);' : 'cursor:pointer;'}" ${p.id !== sk.id ? `data-peer="${esc(p.id)}"` : ''} title="${esc(p.folderPath)}">
            <span style="font-size:12px">${esc(p.sourceLabel)}${p.id === sk.id ? ' (atual)' : ''}</span>
            <span class="mono" style="font-size:11px;color:${p.hashShort === sk.hashShort ? 'var(--status-active)' : 'var(--status-danger)'}">${esc(p.hashShort)}</span>
          </div>`
          )
          .join('')
      : '<span style="color:var(--text-3);font-size:12px">Nenhuma cópia duplicada encontrada em outros agentes.</span>';

  const mdContent =
    state.modalMdMode === 'raw'
      ? `<pre class="md-raw">${esc(sk.rawMarkdown)}</pre>`
      : renderSimpleMarkdown(sk.bodyMarkdown);

  modal.innerHTML = `
    <div class="modal-header">
      <div class="modal-title-wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <h2 id="modal-title">${esc(sk.name)}</h2>
          ${statusChipHtml(sk)}
          <span class="chip">${esc(sk.sourceLabel)}</span>
          <span class="chip">${esc(sk.originGroup)}</span>
          ${sk.architecture.isMultiAgent ? '<span class="chip chip-strong">Multi-agent</span>' : ''}
        </div>
        <p class="modal-sub" title="Caminho completo da pasta no computador">${esc(sk.folderPath)}</p>
      </div>
      <div style="display:flex;gap:6px;flex-shrink:0">
        <button type="button" class="btn btn-sm" id="m-fav" title="Fixar ou desfixar nos favoritos">${sk.favorite ? '★ Favorita' : '☆ Favoritar'}</button>
        <button type="button" class="btn btn-sm" id="m-close" title="Fechar janela (Esc)">Fechar</button>
      </div>
    </div>

    <div class="modal-actions-bar">
      <div class="modal-actions-group">
        ${
          sk.canToggle
            ? `<button type="button" class="btn btn-sm ${sk.sourceId === 'claude-old' ? 'btn-status-active' : 'btn-status-disabled'}" id="m-toggle" title="${sk.sourceId === 'claude-old' ? 'Mover pasta inteira de skills_OLD para skills' : 'Mover pasta inteira de skills para skills_OLD (nunca apaga)'}">${sk.sourceId === 'claude-old' ? 'Ativar (mover para skills)' : 'Desativar (mover para _OLD)'}</button>`
            : ''
        }
        ${
          sk.baseState !== 'disabled'
            ? `<button type="button" class="btn btn-sm ${sk.kanbanColumn === 'testing' ? 'btn-status-testing' : ''}" id="m-testing" title="Alternar marcação na coluna Em teste">${sk.kanbanColumn === 'testing' ? 'Tirar de Em teste' : 'Marcar Em teste'}</button>`
            : ''
        }
        <button type="button" class="btn btn-sm" id="m-open-dir" title="Abrir a pasta real desta skill no Windows Explorer">Abrir pasta</button>
      </div>

      <div class="modal-actions-group">
        <select id="m-copy-target" title="Escolher agente de destino para copiar a pasta inteira (nunca move o original)">
          <option value="">Copiar para outro agente...</option>
          ${copyTargets.map((t) => `<option value="${esc(t.id)}">${esc(t.label)}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-sm btn-primary" id="m-copy-btn" title="Copiar pasta completa para o agente selecionado sem sobrescrever">Copiar pasta</button>
      </div>
    </div>

    <div class="intel-grid">
      <section class="intel-card">
        <h4>O que executa</h4>
        <p>${esc(sk.summary)}</p>
        ${
          sk.headings && sk.headings.length > 0
            ? `<div style="margin-top:4px;font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:0.35px">Etapas / Seções do SKILL.md</div>
               <ul class="outline-list">${sk.headings.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>`
            : ''
        }
      </section>

      <section class="intel-card">
        <h4>Arquitetura & Como trabalha</h4>
        <dl class="intel-kv">
          <dt>Modo de execução</dt>
          <dd><strong>${esc(sk.architecture.executionMode)}</strong></dd>
          <dt>Multi-agent?</dt>
          <dd>${sk.architecture.isMultiAgent ? '<strong>Sim</strong> — ' : 'Não — '}${esc(sk.architecture.multiAgentDetail)}</dd>
          <dt>Disparo / Gatilho</dt>
          <dd>${esc(sk.architecture.invocation)}</dd>
          <dt>Capacidades</dt>
          <dd>
            <div class="chips" style="margin-top:2px">
              ${(sk.architecture.capabilities.length ? sk.architecture.capabilities : ['Instrução Markdown']).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}
            </div>
          </dd>
        </dl>
      </section>

      <section class="intel-card">
        <h4>Projetos & Aplicações recomendados</h4>
        <div style="font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:0.35px">Recomendada para projetos</div>
        <div class="chips">
          ${sk.recommendedProjects.map((p) => `<span class="chip chip-strong">${esc(p)}</span>`).join('')}
        </div>
        <div style="margin-top:6px;font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:0.35px">Tipos de aplicação</div>
        <div class="chips">
          ${sk.applicationTypes.map((a) => `<span class="chip">${esc(a)}</span>`).join('')}
        </div>
      </section>

      <section class="intel-card">
        <h4>Uso real, Arquivos & Duplicadas</h4>
        <dl class="intel-kv">
          <dt>Uso no Claude Code</dt>
          <dd title="Ocorrências brutas nos logs: ${sk.usageRawHits}"><strong>${sk.usageCount}</strong> chamada(s) única(s)${sk.lastUsedAt ? ` · último em ${esc(sk.lastUsedAt)}` : ''}</dd>
          <dt>Tamanho / Arquivos</dt>
          <dd>${esc(formatBytes(sk.sizeBytes))} · ${sk.fileCount} arquivo(s)${sk.subfolders.length ? ` · subpastas: ${esc(sk.subfolders.join(', '))}` : ''}</dd>
          <dt>Modificada em</dt>
          <dd>${esc(sk.modifiedAt)}</dd>
          <dt>Hash SHA-256</dt>
          <dd class="mono" title="${esc(sk.hash)}">${esc(sk.hash.slice(0, 24))}…</dd>
        </dl>
        <div style="margin-top:6px;font-size:11px;color:var(--text-3);text-transform:uppercase;letter-spacing:0.35px">Cópias encontradas (${sk.duplicateCount})</div>
        <div>${peersHtml}</div>
      </section>
    </div>

    <section class="intel-card note-box">
      <h4>Anotação pessoal do Sena</h4>
      <textarea id="m-note" placeholder="Anote quando usar, projetos específicos ou observações sobre esta skill...">${esc(sk.customNote || '')}</textarea>
      <div style="display:flex;justify-content:flex-end">
        <button type="button" class="btn btn-sm" id="m-save-note" title="Salvar anotação localmente em AppData">Salvar anotação</button>
      </div>
    </section>

    <section class="md-section">
      <div class="md-head">
        <span>SKILL.md (${sk.rawMarkdown.length.toLocaleString('pt-BR')} caracteres)</span>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-sm ${state.modalMdMode === 'rendered' ? 'btn-primary' : ''}" id="m-md-rendered" title="Visualizar formatado">Formatado</button>
          <button type="button" class="btn btn-sm ${state.modalMdMode === 'raw' ? 'btn-primary' : ''}" id="m-md-raw" title="Visualizar Markdown bruto">Bruto</button>
          <button type="button" class="btn btn-sm" id="m-md-copy" title="Copiar conteúdo completo do SKILL.md">Copiar MD</button>
        </div>
      </div>
      <div class="md-body">${mdContent}</div>
    </section>
  `;

  $('#m-close').onclick = closeDetailModal;
  $('#m-fav').onclick = async () => {
    await handleFavorite(sk.id);
    if (state.modalSkillId === sk.id) openDetailModal(sk.id);
  };
  const tog = $('#m-toggle');
  if (tog) {
    tog.onclick = async () => {
      const ok = await handleToggle(sk);
      if (ok) closeDetailModal();
    };
  }
  const tst = $('#m-testing');
  if (tst) {
    tst.onclick = async () => {
      const next = sk.kanbanColumn === 'testing' ? 'active' : 'testing';
      await handleMoveStatus(sk.id, next);
      if (state.modalSkillId === sk.id) openDetailModal(sk.id);
    };
  }
  $('#m-open-dir').onclick = async () => {
    try {
      await api('/api/skills/open-folder', { method: 'POST', body: JSON.stringify({ id: sk.id }) });
      showToast('Pasta aberta no Windows Explorer.');
    } catch (err) {
      showToast(err.message);
    }
  };
  $('#m-copy-btn').onclick = async () => {
    const target = $('#m-copy-target').value;
    if (!target) {
      showToast('Escolha um agente de destino antes de copiar.');
      return;
    }
    await handleCopy(sk.id, target);
  };
  $('#m-save-note').onclick = async () => {
    const note = $('#m-note').value;
    try {
      await api('/api/skills/note', { method: 'POST', body: JSON.stringify({ id: sk.id, note }) });
      showToast('Anotação salva.');
      await loadInventory(false);
    } catch (err) {
      showToast(err.message);
    }
  };
  $('#m-md-rendered').onclick = () => {
    state.modalMdMode = 'rendered';
    renderDetailModal(sk);
  };
  $('#m-md-raw').onclick = () => {
    state.modalMdMode = 'raw';
    renderDetailModal(sk);
  };
  $('#m-md-copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(sk.rawMarkdown);
      showToast('SKILL.md copiado para a área de transferência.');
    } catch {
      showToast('Não foi possível copiar automaticamente.');
    }
  };
  modal.querySelectorAll('[data-peer]').forEach((el) => {
    el.onclick = () => openDetailModal(el.dataset.peer);
  });
}

async function handleToggle(skill) {
  try {
    const res = await api('/api/skills/toggle', {
      method: 'POST',
      body: JSON.stringify({ id: skill.id }),
    });
    const verb = skill.sourceId === 'claude-old' ? 'ativada (movida para skills)' : 'desativada (movida para skills_OLD)';
    showToast(`Skill "${skill.name}" ${verb}.`);
    await loadInventory(true);
    return Boolean(res.ok);
  } catch (err) {
    showToast(err.message, err.retryable ? () => handleToggle(skill) : null);
    await loadInventory(true);
    return false;
  }
}

async function handleMoveStatus(id, targetStatus) {
  try {
    await api('/api/skills/status', {
      method: 'POST',
      body: JSON.stringify({ id, status: targetStatus }),
    });
    const labels = { active: 'Ativas', testing: 'Em teste', disabled: 'Desativadas (_OLD)' };
    showToast(`Skill movida para "${labels[targetStatus]}".`);
    await loadInventory(true);
  } catch (err) {
    showToast(err.message, err.retryable ? () => handleMoveStatus(id, targetStatus) : null);
    await loadInventory(true);
  }
}

async function handleCopy(id, targetSourceId) {
  try {
    const res = await api('/api/skills/copy', {
      method: 'POST',
      body: JSON.stringify({ id, targetSourceId }),
    });
    showToast(`Pasta copiada para ${res.move.to}`);
    await loadInventory(true);
  } catch (err) {
    showToast(err.message, err.retryable ? () => handleCopy(id, targetSourceId) : null);
  }
}

async function handleFavorite(id) {
  try {
    await api('/api/skills/favorite', { method: 'POST', body: JSON.stringify({ id }) });
    await loadInventory(false);
  } catch (err) {
    showToast(err.message);
  }
}

function syncControlsAndRender() {
  document.querySelectorAll('.tab').forEach((t) => {
    const active = t.dataset.view === state.view;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  $('#filter-source').value = state.sourceId;
  $('#filter-group').value = state.group;
  $('#filter-mode').value = state.mode;
  renderMain();
}

async function loadInventory(fresh = false) {
  try {
    const data = await api(fresh ? '/api/inventory?fresh=1' : '/api/inventory');
    state.data = data;
    populateFilters();
    renderKpis();
    syncControlsAndRender();
  } catch (err) {
    $('#main-content').innerHTML = `<div class="empty-box">Falha ao carregar inventário: ${esc(err.message)}</div>`;
  }
}

function bindEvents() {
  document.querySelectorAll('.tab').forEach((tab) => {
    tab.onclick = () => {
      state.view = tab.dataset.view;
      syncControlsAndRender();
    };
  });

  $('#filter-search').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderMain();
  });

  $('#filter-source').addEventListener('change', (e) => {
    state.sourceId = e.target.value;
    renderMain();
  });

  $('#filter-group').addEventListener('change', (e) => {
    state.group = e.target.value;
    renderMain();
  });

  $('#filter-mode').addEventListener('change', (e) => {
    state.mode = e.target.value;
    renderMain();
  });

  $('#btn-kanban-scope').onclick = () => {
    state.kanbanScope = state.kanbanScope === 'claude' ? 'all' : 'claude';
    renderMain();
  };

  $('#btn-rescan').onclick = async () => {
    const btn = $('#btn-rescan');
    btn.disabled = true;
    try {
      await api('/api/rescan', { method: 'POST' });
      await loadInventory(true);
      showToast('Inventário e históricos atualizados.');
    } catch (err) {
      showToast(err.message);
    } finally {
      btn.disabled = false;
    }
  };

  $('#detail-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'detail-overlay') closeDetailModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.modalSkillId) closeDetailModal();
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(drawSpaceSky, 120);
  });
}

drawSpaceSky();
bindEvents();
loadInventory(false);
