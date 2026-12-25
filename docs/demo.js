'use strict';

const state = {
  data: null,
  view: 'kanban',
  search: '',
  sourceId: 'all',
  mode: 'all',
  modalMdMode: 'rendered',
  toastTimer: null,
};

const $ = (s) => document.querySelector(s);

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
    { a: { x: -0.15 * w, y: 0.62 * h }, b: { x: 0.45 * w, y: 0.34 * h }, c: { x: 1.15 * w, y: 0.30 * h }, n: Math.round(700 * areaScale), rx: 0.32 * w, ini: 0.075, fim: 0.04 },
    { a: { x: 0.42 * w, y: 0.40 * h }, b: { x: 0.72 * w, y: 0.42 * h }, c: { x: 0.80 * w, y: 0.62 * h }, n: Math.round(220 * areaScale), rx: 0.18 * w, ini: 0.028, fim: 0.028 },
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

function showToast(msg) {
  const el = $('#toast');
  if (!el) return;
  if (state.toastTimer) clearTimeout(state.toastTimer);
  el.textContent = msg;
  el.classList.remove('hidden');
  state.toastTimer = setTimeout(() => el.classList.add('hidden'), 3500);
}

function getFiltered() {
  if (!state.data) return [];
  const q = state.search.trim().toLowerCase();
  return state.data.skills.filter((s) => {
    if (state.sourceId !== 'all' && s.sourceId !== state.sourceId) return false;
    if (state.mode === 'multi-agent' && !s.architecture.isMultiAgent) return false;
    if (state.mode === 'scripts' && !s.architecture.capabilities.includes('Scripts locais')) return false;
    if (state.mode === 'references' && !s.architecture.capabilities.includes('Referências') && !s.architecture.capabilities.includes('Playbooks / Templates')) return false;
    if (q) {
      const hay = [
        s.name,
        s.summary,
        s.sourceLabel,
        s.relPath,
        s.architecture.executionMode,
        ...(s.recommendedProjects || []),
        ...(s.applicationTypes || []),
        ...(s.architecture.capabilities || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderKpis() {
  const d = state.data;
  const activeCore = d.skills.filter((s) => s.kanbanColumn === 'active').length;
  const libCount = d.skills.filter((s) => s.kanbanColumn === 'library').length;
  const testCount = d.skills.filter((s) => s.kanbanColumn === 'testing').length;
  const cards = [
    { label: 'Core Ativas', dot: 'dot-active', value: activeCore, sub: 'Superpowers + pstack + diárias', filter: () => { state.view = 'kanban'; state.sourceId = 'all'; state.mode = 'all'; render(); } },
    { label: 'Biblioteca', dot: '', value: libCount, sub: 'Design UI + Dev Tools + Escrita', filter: () => { state.view = 'kanban'; state.sourceId = 'design-ui'; state.mode = 'all'; render(); } },
    { label: 'Em Teste / Automação', dot: 'dot-testing', value: testCount, sub: 'Bots de carreira', filter: () => { state.view = 'kanban'; state.sourceId = 'carreira'; state.mode = 'all'; render(); } },
    { label: 'Total Publicado', dot: '', value: d.totalSkills, sub: `${d.sources.length} coleções no GitHub`, filter: () => { state.view = 'inventory'; state.sourceId = 'all'; state.mode = 'all'; render(); } },
    { label: 'Multi-agent', dot: 'dot-active', value: d.multiAgentCount, sub: 'Orquestração e subagentes', filter: () => { state.view = 'inventory'; state.sourceId = 'all'; state.mode = 'multi-agent'; render(); } },
    { label: 'Fallback MCP', dot: 'dot-active', value: 'GitHub', sub: 'puxar-skills.ps1 pronto', filter: () => { navigator.clipboard?.writeText('git -c core.longpaths=true clone https://github.com/Sena295/third-brain.git && cd third-brain && .\\puxar-skills.ps1').catch(() => {}); showToast('Comando de fallback copiado!'); } },
  ];

  const strip = $('#kpi-strip');
  strip.innerHTML = '';
  for (const c of cards) {
    const el = document.createElement('div');
    el.className = 'kpi-card';
    el.innerHTML = `
      <div class="kpi-label">${c.dot ? `<span class="dot ${c.dot}"></span>` : ''}${esc(c.label)}</div>
      <div class="kpi-value">${esc(c.value)}</div>
      <div class="kpi-sub">${esc(c.sub)}</div>
    `;
    el.onclick = c.filter;
    strip.appendChild(el);
  }
}

function renderCard(s) {
  const card = document.createElement('article');
  card.className = 'card';
  card.title = 'Clique para ver a ficha detalhada e copiar o SKILL.md';
  const multiBadge = s.architecture.isMultiAgent
    ? '<span class="chip chip-strong">Multi-agent</span>'
    : `<span class="chip">${esc(s.architecture.executionMode.split(' ')[0])}</span>`;
  card.innerHTML = `
    <div class="card-top">
      <h3>${esc(s.name)}</h3>
    </div>
    <p class="card-desc">${esc(s.summary)}</p>
    <div class="chips">
      <span class="chip">${esc(s.sourceLabel)}</span>
      ${multiBadge}
      ${s.recommendedProjects[0] ? `<span class="chip">${esc(s.recommendedProjects[0])}</span>` : ''}
    </div>
    <div class="card-foot">
      <div class="card-meta">
        <span>${esc(formatBytes(s.sizeBytes))}</span>
        <span>·</span>
        <span class="mono">${esc(s.hashShort)}</span>
      </div>
      <div class="card-actions">
        <span class="btn btn-sm">Detalhes</span>
      </div>
    </div>
  `;
  card.onclick = () => openModal(s);
  return card;
}

function renderKanban(items) {
  const cols = [
    { id: 'active', label: 'Ativas (Core)', dot: 'dot-active', wide: true, list: items.filter((s) => s.kanbanColumn === 'active') },
    { id: 'library', label: 'Biblioteca (Design & Tools)', dot: 'dot-disabled', wide: false, list: items.filter((s) => s.kanbanColumn === 'library') },
    { id: 'testing', label: 'Automação / Carreira', dot: 'dot-testing', wide: false, list: items.filter((s) => s.kanbanColumn === 'testing') },
  ];
  const board = document.createElement('div');
  board.className = 'board';
  for (const col of cols) {
    const sec = document.createElement('section');
    sec.className = `column${col.wide ? ' wide' : ''}`;
    sec.innerHTML = `
      <header>
        <span class="dot ${col.dot}"></span>
        <span>${esc(col.label)}</span>
        <span class="count">${col.list.length}</span>
      </header>
      <div class="column-cards"></div>
    `;
    const box = sec.querySelector('.column-cards');
    if (col.list.length === 0) {
      box.innerHTML = '<div class="empty-box" style="padding:20px 12px;font-size:12.5px">Nenhuma skill nesta coluna com os filtros atuais.</div>';
    } else {
      for (const sk of col.list) box.appendChild(renderCard(sk));
    }
    board.appendChild(sec);
  }
  return board;
}

function renderTable(items) {
  if (items.length === 0) {
    const d = document.createElement('div');
    d.className = 'empty-box';
    d.textContent = 'Nenhuma skill encontrada com os filtros atuais.';
    return d;
  }
  const wrap = document.createElement('div');
  wrap.className = 'table-wrap';
  wrap.innerHTML = `
    <table>
      <thead>
        <tr>
          <th>Skill</th>
          <th>Coleção</th>
          <th>Arquitetura</th>
          <th>Projetos recomendados</th>
          <th class="num">Tamanho</th>
          <th>Ação</th>
        </tr>
      </thead>
      <tbody></tbody>
    </table>
  `;
  const tbody = wrap.querySelector('tbody');
  for (const s of items) {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>
        <div class="cell-name">${esc(s.name)}</div>
        <div class="cell-desc">${esc(s.summary)}</div>
      </td>
      <td><span class="chip">${esc(s.sourceLabel)}</span></td>
      <td><span class="chip ${s.architecture.isMultiAgent ? 'chip-strong' : ''}">${esc(s.architecture.isMultiAgent ? 'Multi-agent' : s.architecture.executionMode)}</span></td>
      <td><div class="chips">${s.recommendedProjects.slice(0, 2).map((p) => `<span class="chip">${esc(p)}</span>`).join('')}</div></td>
      <td class="num">${esc(formatBytes(s.sizeBytes))}</td>
      <td><button type="button" class="btn btn-sm">Detalhes</button></td>
    `;
    tr.querySelector('.cell-name').onclick = () => openModal(s);
    tr.querySelector('button').onclick = () => openModal(s);
    tbody.appendChild(tr);
  }
  return wrap;
}

function renderMd(md) {
  const lines = String(md || '').split('\n');
  let html = '';
  let inCode = false;
  let inList = false;
  const closeList = () => { if (inList) { html += '</ul>'; inList = false; } };
  const inline = (txt) => esc(txt).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+)\*/g, '<em>$1</em>');
  for (const rawLine of lines) {
    if (rawLine.trim().startsWith('```')) {
      closeList();
      if (!inCode) { html += '<pre><code>'; inCode = true; } else { html += '</code></pre>'; inCode = false; }
      continue;
    }
    if (inCode) { html += `${esc(rawLine)}\n`; continue; }
    const line = rawLine.trim();
    if (!line) { closeList(); continue; }
    const h = line.match(/^(#{1,3})\s+(.+)$/);
    if (h) { closeList(); html += `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`; continue; }
    const li = line.match(/^[-*+]\s+(.+)$/) || line.match(/^\d+\.\s+(.+)$/);
    if (li) { if (!inList) { html += '<ul>'; inList = true; } html += `<li>${inline(li[1])}</li>`; continue; }
    closeList();
    html += `<p>${inline(line)}</p>`;
  }
  closeList();
  if (inCode) html += '</code></pre>';
  return html;
}

function openModal(sk) {
  const overlay = $('#detail-overlay');
  const modal = $('#detail-modal');
  overlay.classList.remove('hidden');

  const draw = () => {
    const mdHtml = state.modalMdMode === 'raw' ? `<pre class="md-raw">${esc(sk.bodyMarkdown)}</pre>` : renderMd(sk.bodyMarkdown);
    modal.innerHTML = `
      <div class="modal-header">
        <div class="modal-title-wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <h2 id="modal-title">${esc(sk.name)}</h2>
            <span class="chip chip-active">GitHub · third-brain</span>
            <span class="chip">${esc(sk.sourceLabel)}</span>
            ${sk.architecture.isMultiAgent ? '<span class="chip chip-strong">Multi-agent</span>' : ''}
          </div>
          <p class="modal-sub">${esc(sk.relPath)}</p>
        </div>
        <div style="display:flex;gap:6px;flex-shrink:0">
          <a class="btn btn-sm btn-primary" href="${esc(sk.githubUrl)}" target="_blank" rel="noreferrer" style="text-decoration:none">Abrir no GitHub</a>
          <button type="button" class="btn btn-sm" id="m-close">Fechar</button>
        </div>
      </div>

      <div class="intel-grid">
        <section class="intel-card">
          <h4>O que executa</h4>
          <p>${esc(sk.summary)}</p>
          ${sk.headings.length ? `<ul class="outline-list">${sk.headings.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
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
            <dd><div class="chips">${(sk.architecture.capabilities.length ? sk.architecture.capabilities : ['Instrução Markdown']).map((c) => `<span class="chip">${esc(c)}</span>`).join('')}</div></dd>
          </dl>
        </section>

        <section class="intel-card">
          <h4>Projetos & Aplicações recomendados</h4>
          <div class="chips">${sk.recommendedProjects.map((p) => `<span class="chip chip-strong">${esc(p)}</span>`).join('')}</div>
          <div class="chips" style="margin-top:4px">${sk.applicationTypes.map((a) => `<span class="chip">${esc(a)}</span>`).join('')}</div>
        </section>

        <section class="intel-card">
          <h4>Metadados & Cópia rápida</h4>
          <dl class="intel-kv">
            <dt>Tamanho / Arquivos</dt>
            <dd>${esc(formatBytes(sk.sizeBytes))} · ${sk.fileCount} arquivo(s)${sk.subfolders.length ? ` · ${esc(sk.subfolders.join(', '))}` : ''}</dd>
            <dt>Hash SHA-256</dt>
            <dd class="mono">${esc(sk.hashShort)}</dd>
            <dt>Raw SKILL.md</dt>
            <dd><a href="${esc(sk.rawUrl)}" target="_blank" rel="noreferrer" style="color:var(--text)">Abrir arquivo bruto</a></dd>
          </dl>
        </section>
      </div>

      <section class="md-section">
        <div class="md-head">
          <span>SKILL.md</span>
          <div style="display:flex;gap:6px">
            <button type="button" class="btn btn-sm ${state.modalMdMode === 'rendered' ? 'btn-primary' : ''}" id="m-md-r">Formatado</button>
            <button type="button" class="btn btn-sm ${state.modalMdMode === 'raw' ? 'btn-primary' : ''}" id="m-md-raw">Bruto</button>
            <button type="button" class="btn btn-sm" id="m-copy">Copiar MD</button>
          </div>
        </div>
        <div class="md-body">${mdHtml}</div>
      </section>
    `;

    $('#m-close').onclick = () => overlay.classList.add('hidden');
    $('#m-md-r').onclick = () => { state.modalMdMode = 'rendered'; draw(); };
    $('#m-md-raw').onclick = () => { state.modalMdMode = 'raw'; draw(); };
    $('#m-copy').onclick = async () => {
      try {
        await navigator.clipboard.writeText(sk.bodyMarkdown);
        showToast('SKILL.md copiado para a área de transferência.');
      } catch {
        showToast('Não foi possível copiar automaticamente.');
      }
    };
  };
  draw();
}

function render() {
  if (!state.data) return;
  document.querySelectorAll('.tab').forEach((t) => t.classList.toggle('active', t.dataset.view === state.view));
  $('#filter-source').value = state.sourceId;
  $('#filter-mode').value = state.mode;
  const items = getFiltered();
  const main = $('#main-content');
  main.innerHTML = '';
  main.appendChild(state.view === 'kanban' ? renderKanban(items) : renderTable(items));
  $('#page-footer').innerHTML = `
    <span>Center Skills · Sena · Demo interativa hospedada no GitHub Pages</span>
    <span>Atualizado em ${esc(state.data.generatedAt)} · ${state.data.totalSkills} skills catalogadas</span>
  `;
}

async function init() {
  drawSpaceSky();
  window.addEventListener('resize', drawSpaceSky);
  document.querySelectorAll('.tab').forEach((t) => {
    t.onclick = () => { state.view = t.dataset.view; render(); };
  });
  $('#filter-search').addEventListener('input', (e) => { state.search = e.target.value; render(); });
  $('#filter-source').addEventListener('change', (e) => { state.sourceId = e.target.value; render(); });
  $('#filter-mode').addEventListener('change', (e) => { state.mode = e.target.value; render(); });
  $('#detail-overlay').addEventListener('click', (e) => { if (e.target.id === 'detail-overlay') e.currentTarget.classList.add('hidden'); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#detail-overlay').classList.add('hidden'); });

  try {
    const res = await fetch('./skills-snapshot.json');
    state.data = await res.json();
    const sel = $('#filter-source');
    sel.innerHTML = '<option value="all">Todas as coleções</option>';
    for (const s of state.data.sources) {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = `${s.label} (${s.count})`;
      sel.appendChild(opt);
    }
    renderKpis();
    render();
  } catch (err) {
    $('#main-content').innerHTML = `<div class="empty-box">Falha ao carregar catálogo: ${esc(err.message)}</div>`;
  }
}

init();
