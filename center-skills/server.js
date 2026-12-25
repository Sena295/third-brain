'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const os = require('os');
const { spawn } = require('child_process');

const PORT = Number(process.env.PORT || 8842);
const HOST = '127.0.0.1';
const PUBLIC_DIR = path.join(__dirname, 'public');
const HOME = os.homedir();
const DATA_DIR = process.env.CENTER_SKILLS_DATA || path.join(process.env.LOCALAPPDATA || __dirname, 'CenterSkills', 'data');
const STATE_FILE = path.join(DATA_DIR, 'state.json');
const MOVES_JSON = path.join(DATA_DIR, 'movimentos.json');
const MOVES_LOG = path.join(DATA_DIR, 'movimentos.log');
const VAULT_DIR = process.env.OBSIDIAN_VAULT || path.join(HOME, 'Mentalista', 'Mentalista', 'Main');
const ACERVO_ROOT = process.env.SKILLS_ACERVO || path.join('G:', 'SENA', 'Features', 'Skills');
const CLAUDE_ACTIVE_DIR = path.join(HOME, '.claude', 'skills');
const CLAUDE_OLD_DIR = path.join(HOME, '.claude', 'skills_OLD');
const CLAUDE_PROJECTS_DIR = path.join(HOME, '.claude', 'projects');

fs.mkdirSync(DATA_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  '.trash',
  'Chaves',
  'chaves',
  '.remote-plugin-install-staging',
  '.plugin-appserver',
  '__pycache__',
]);

const SUPERPOWERS_NAMES = new Set([
  'brainstorming',
  'writing-plans',
  'executing-plans',
  'using-superpowers',
  'systematic-debugging',
  'test-driven-development',
  'verification-before-completion',
  'requesting-code-review',
  'receiving-code-review',
  'dispatching-parallel-agents',
  'subagent-driven-development',
  'finishing-a-development-branch',
  'using-git-worktrees',
  'writing-skills',
  'diagnosing-superpowers',
]);

const DAILY_NAMES = new Set([
  'segundo-cerebro',
  'docx',
  'xlsx',
  'pptx',
  'pdf',
  'compact',
  'loop',
  'skill-creator',
  'deep-research',
  'built-in-browser',
  'chrome-browser',
  'computer-use',
  'google-workspace',
]);

const PSTACK_NAMES = new Set([
  'interrogate',
  'architect',
  'tdd',
  'why',
  'how',
  'reflect',
  'unslop',
  'poteto-mode',
  'review',
  'ship',
  'plan',
  'debug',
]);

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatDateBR(dateInput) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(d.getTime())) return '—';
  return `${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
}

function formatDateTimeBR(dateInput) {
  const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
  if (Number.isNaN(d.getTime())) return '—';
  return `${formatDateBR(d)} ${pad2(d.getHours())}:${pad2(d.getMinutes())}:${pad2(d.getSeconds())}`;
}

function readJsonSafe(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return fallback;
  }
}

function writeJsonAtomic(file, data) {
  const tmp = `${file}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(tmp, file);
}

let state = readJsonSafe(STATE_FILE, {
  theme: 'dark',
  testing: {},
  notes: {},
  favorites: {},
});

function ensureStateShape() {
  if (!state || typeof state !== 'object') state = {};
  if (!state.theme) state.theme = 'dark';
  if (!state.testing || typeof state.testing !== 'object') state.testing = {};
  if (!state.notes || typeof state.notes !== 'object') state.notes = {};
  if (!state.favorites || typeof state.favorites !== 'object') state.favorites = {};
}
ensureStateShape();

function saveState() {
  writeJsonAtomic(STATE_FILE, state);
}

function loadMoves() {
  const list = readJsonSafe(MOVES_JSON, []);
  return Array.isArray(list) ? list : [];
}

function recordMove(entry) {
  const full = {
    id: crypto.randomUUID(),
    at: formatDateTimeBR(new Date()),
    iso: new Date().toISOString(),
    ...entry,
  };
  const list = loadMoves();
  list.unshift(full);
  if (list.length > 1000) list.length = 1000;
  writeJsonAtomic(MOVES_JSON, list);
  const line = `[${full.at}] ${full.action} | ${full.status} | ${full.skillName} | ${full.from} -> ${full.to}${full.error ? ' | ERRO: ' + full.error : ''}\n`;
  fs.appendFileSync(MOVES_LOG, line, 'utf8');
  return full;
}

function getSourcesConfig() {
  return [
    {
      id: 'claude-active',
      label: 'Claude Code (Ativas)',
      agent: 'Claude Code',
      dir: CLAUDE_ACTIVE_DIR,
      mode: 'direct',
      ignoreTop: new Set(['shell', 'synced']),
      baseState: 'active',
      canToggle: true,
      copyTarget: true,
    },
    {
      id: 'claude-old',
      label: 'Claude Code (Desativadas)',
      agent: 'Claude Code',
      dir: CLAUDE_OLD_DIR,
      mode: 'direct',
      ignoreTop: new Set([]),
      baseState: 'disabled',
      canToggle: true,
      copyTarget: false,
    },
    {
      id: 'claude-plugins',
      label: 'Claude Code (Plugins)',
      agent: 'Claude Plugins',
      dir: path.join(HOME, '.claude', 'plugins', 'cache'),
      mode: 'recursive',
      ignoreTop: new Set([]),
      baseState: 'active',
      canToggle: false,
      copyTarget: false,
    },
    {
      id: 'antigravity',
      label: 'Antigravity',
      agent: 'Antigravity',
      dirs: [
        path.join(HOME, '.gemini', 'antigravity', 'builtin', 'skills'),
        path.join(ACERVO_ROOT, 'antigravity-builtin'),
        path.join(ACERVO_ROOT, 'antigravity-cli-builtin'),
      ],
      mode: 'recursive',
      ignoreTop: new Set([]),
      baseState: 'active',
      canToggle: false,
      copyTarget: false,
    },
    {
      id: 'cursor',
      label: 'Cursor',
      agent: 'Cursor',
      dir: path.join(HOME, '.cursor'),
      mode: 'recursive',
      ignoreTop: new Set([]),
      baseState: 'active',
      canToggle: false,
      copyTarget: true,
      copyDir: path.join(HOME, '.cursor', 'skills'),
    },
    {
      id: 'grok',
      label: 'Grok CLI',
      agent: 'Grok CLI',
      dir: path.join(HOME, '.grok', 'bundled', 'skills'),
      mode: 'recursive',
      ignoreTop: new Set([]),
      baseState: 'active',
      canToggle: false,
      copyTarget: true,
    },
    {
      id: 'gemini',
      label: 'Gemini CLI',
      agent: 'Gemini CLI',
      dir: path.join(HOME, '.gemini', 'config', 'skills'),
      mode: 'recursive',
      ignoreTop: new Set([]),
      baseState: 'active',
      canToggle: false,
      copyTarget: true,
    },
    {
      id: 'agents',
      label: 'Agents (.agents)',
      agent: 'Agents',
      dir: path.join(HOME, '.agents', 'skills'),
      mode: 'recursive',
      ignoreTop: new Set([]),
      baseState: 'active',
      canToggle: false,
      copyTarget: true,
    },
    {
      id: 'hermes',
      label: 'Hermes',
      agent: 'Hermes',
      dir: path.join(HOME, '.hermes', 'skills'),
      mode: 'recursive',
      ignoreTop: new Set([]),
      baseState: 'active',
      canToggle: false,
      copyTarget: true,
    },
    {
      id: 'codex',
      label: 'Codex',
      agent: 'Codex',
      dir: path.join(HOME, '.codex', 'skills'),
      mode: 'recursive',
      ignoreTop: new Set([]),
      baseState: 'active',
      canToggle: false,
      copyTarget: true,
    },
    {
      id: 'acervo',
      label: 'Acervo Central',
      agent: 'Acervo',
      dir: ACERVO_ROOT,
      mode: 'recursive',
      ignoreTop: new Set(['antigravity-builtin', 'antigravity-cli-builtin']),
      baseState: 'archive',
      canToggle: false,
      copyTarget: true,
    },
  ];
}

function unquoteYaml(val) {
  const s = String(val || '').trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\n/g, '\n');
  }
  return s;
}

function parseSkillMarkdown(raw) {
  const normalized = raw.replace(/\r\n/g, '\n');
  let meta = {};
  let body = normalized;
  if (normalized.startsWith('---\n')) {
    const endIdx = normalized.indexOf('\n---', 4);
    if (endIdx !== -1) {
      const fmBlock = normalized.slice(4, endIdx);
      body = normalized.slice(endIdx + 4).replace(/^\n+/, '');
      const lines = fmBlock.split('\n');
      let currentKey = null;
      let multilineMode = null;
      let buffer = [];
      const flush = () => {
        if (currentKey && multilineMode) {
          meta[currentKey] = buffer.join(multilineMode === '>' ? ' ' : '\n').trim();
          currentKey = null;
          multilineMode = null;
          buffer = [];
        }
      };
      for (const line of lines) {
        if (multilineMode) {
          if (/^\s+/.test(line) || line.trim() === '') {
            buffer.push(line.trim());
            continue;
          }
          flush();
        }
        const m = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
        if (m) {
          const key = m[1].trim();
          const val = m[2].trim();
          if (val === '|' || val === '|-' || val === '>' || val === '>-') {
            currentKey = key;
            multilineMode = val.startsWith('>') ? '>' : '|';
            buffer = [];
          } else {
            meta[key] = unquoteYaml(val);
          }
        }
      }
      flush();
    }
  }
  return { meta, body, normalized };
}

function measureDir(dirPath) {
  let sizeBytes = 0;
  let fileCount = 0;
  let latestMtime = 0;
  const subfolders = [];
  let topEntries = [];
  try {
    topEntries = fs.readdirSync(dirPath, { withFileTypes: true });
  } catch {
    return { sizeBytes: 0, fileCount: 0, latestMtime: 0, subfolders: [] };
  }
  for (const e of topEntries) {
    if (e.isDirectory() && !e.name.startsWith('.') && !SKIP_DIRS.has(e.name)) {
      subfolders.push(e.name);
    }
  }
  const stack = [dirPath];
  while (stack.length > 0) {
    const cur = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(cur, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      if (SKIP_DIRS.has(e.name)) continue;
      const full = path.join(cur, e.name);
      if (e.isDirectory()) {
        stack.push(full);
      } else if (e.isFile()) {
        try {
          const st = fs.statSync(full);
          sizeBytes += st.size;
          fileCount += 1;
          if (st.mtimeMs > latestMtime) latestMtime = st.mtimeMs;
        } catch {}
      }
    }
  }
  return { sizeBytes, fileCount, latestMtime, subfolders };
}

function classifyOriginGroup(name, relPath, sourceId, textLower) {
  const n = name.toLowerCase();
  const rel = relPath.toLowerCase();
  if (SUPERPOWERS_NAMES.has(n) || rel.includes('superpowers')) return 'Superpowers';
  if (PSTACK_NAMES.has(n) || n.startsWith('principle-') || rel.includes('pstack')) return 'pstack';
  if (DAILY_NAMES.has(n)) return 'Uso diário';
  if (sourceId === 'antigravity' || n.startsWith('agy-') || n.includes('antigravity') || rel.includes('antigravity')) return 'Antigravity';
  if (n.startsWith('maestri')) return 'Maestri';
  if (n.includes('gol') || n.includes('piv') || n.includes('yuno') || textLower.includes('gol linhas')) return 'GOL / Negócio';
  if (/(design|ui|ux|figma|css|frontend|canvas|layout|theme|brand|visual|svg|animation)/.test(n)) return 'Design & UI';
  if (/(deploy|docker|cloudflare|vercel|supabase|ci|cd|git|infra|server|aws|k8s|nginx|security|auth)/.test(n)) return 'Infra & DevOps';
  if (/(research|doc|pdf|docx|xlsx|pptx|note|obsidian|brain|summary|write|copy|content)/.test(n)) return 'Pesquisa & Docs';
  if (/(test|debug|tdd|qa|lint|review|refactor|code|architect|plan|api|sql|db|python|node|react|next|typescript)/.test(n)) return 'Engenharia';
  return 'Geral';
}

function analyzeSkillIntelligence(name, meta, body, subfolders, sourceId, relPath) {
  const desc = String(meta.description || '').trim();
  const combined = `${name}\n${desc}\n${body}`.toLowerCase();
  const headings = [];
  for (const line of body.split('\n')) {
    const m = line.match(/^#{1,3}\s+(.+)$/);
    if (m) {
      const clean = m[1].replace(/[`*_#]/g, '').trim();
      if (clean && headings.length < 10) headings.push(clean);
    }
  }
  const paragraphs = body
    .replace(/```[\s\S]*?```/g, '')
    .split(/\n{2,}/)
    .map((p) => p.replace(/^#+\s*/gm, '').replace(/[*_`>#-]/g, ' ').replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 35 && !p.startsWith('---'));

  const summary = desc || (paragraphs[0] ? paragraphs[0].slice(0, 320) : 'Skill sem descrição no frontmatter.');
  const extraContext = paragraphs.slice(0, 2).join(' ').slice(0, 420);

  const isMultiAgent =
    /\b(multi[- ]?agent|subagent|sub-agent|parallel agents|dispatching|swarm|orchestrat|orquestra|maestri|team of agents|fan[- ]?out|run_workflow)\b/.test(combined);
  const hasWorkflowSteps =
    /\b(phase|step 1|etapa|passo 1|workflow|pipeline|checklist|before completion|gate)\b/.test(combined) || headings.length >= 4;
  const lowerSubs = subfolders.map((s) => s.toLowerCase());
  const hasScripts = lowerSubs.includes('scripts') || /\b(scripts\/|\.py\b|\.ps1\b|\.sh\b|node\s+|python\s+)\b/.test(combined);
  const hasReferences = lowerSubs.includes('references') || lowerSubs.includes('docs');
  const hasPlaybooks = lowerSubs.includes('playbooks') || lowerSubs.includes('templates') || lowerSubs.includes('examples');
  const usesBrowser = /\b(browser|playwright|puppeteer|webview|chrome|dom|screenshot|navigate|portal)\b/.test(combined);
  const usesMcp = /\b(mcp|model context protocol|call_mcp_tool|mcp server)\b/.test(combined);
  const usesGit = /\b(git|worktree|branch|pull request|commit|diff|merge)\b/.test(combined);
  const usesOffice = /\b(docx|xlsx|pptx|pdf|word|excel|powerpoint|spreadsheet|slides|document)\b/.test(combined);

  let executionMode = 'Guia / Prompt direto';
  let multiAgentDetail = 'Execução em agente único (sessão direta).';
  if (isMultiAgent) {
    if (/\b(swarm|parallel|fan[- ]?out|dispatching|team|maestri)\b/.test(combined)) {
      executionMode = 'Multi-agent / Orquestração paralela';
      multiAgentDetail = 'Coordena múltiplos agentes ou subagentes em paralelo, dividindo tarefas e consolidando resultados.';
    } else {
      executionMode = 'Subagente dedicado';
      multiAgentDetail = 'Delega etapas para subagente isolado com contexto próprio e retorno estruturado.';
    }
  } else if (hasScripts && hasWorkflowSteps) {
    executionMode = 'Workflow híbrido (etapas + scripts)';
  } else if (hasScripts) {
    executionMode = 'Utilitário com scripts locais';
  } else if (hasWorkflowSteps) {
    executionMode = 'Workflow guiado em etapas';
  }

  const disableAuto = String(meta['disable-model-invocation'] || '').toLowerCase() === 'true';
  const invocation = disableAuto ? 'Manual (invocação explícita)' : 'Automática (por gatilho) + Manual';

  const recommendedProjects = [];
  const addRec = (label) => {
    if (!recommendedProjects.includes(label)) recommendedProjects.push(label);
  };
  if (/\b(react|next|frontend|html|css|ui|ux|design|figma|web|interface|dashboard|kanban|tailwind|canvas|component)\b/.test(combined)) {
    addRec('Apps Web & Front-end');
  }
  if (/\b(backend|api|server|node|python|database|sql|postgres|supabase|cloudflare|worker|endpoint|rest)\b/.test(combined)) {
    addRec('Back-end, APIs & Dados');
  }
  if (/\b(debug|bug|error|test|tdd|verification|review|refactor|lint|ci|quality)\b/.test(combined)) {
    addRec('Qualidade, Debug & Testes');
  }
  if (/\b(plan|architect|brainstorm|spec|design doc|roadmap|interrogate|requirements)\b/.test(combined)) {
    addRec('Arquitetura & Planejamento');
  }
  if (usesOffice) {
    addRec('Documentos Office & Relatórios');
  }
  if (/\b(obsidian|segundo[- ]?c[eé]rebro|research|pesquisa|conhecimento|nota|vault|memory|mem[oó]ria)\b/.test(combined)) {
    addRec('Pesquisa & Segundo Cérebro');
  }
  if (/\b(skill|plugin|mcp|agent|antigravity|claude|cursor|hook|customization|maestri)\b/.test(combined)) {
    addRec('Agentes, Plugins & Automação');
  }
  if (usesGit) {
    addRec('Fluxo Git & Branches');
  }
  if (usesBrowser) {
    addRec('Automação Web & Browser');
  }
  if (recommendedProjects.length === 0) {
    addRec('Projetos de Software Gerais');
  }

  const applicationTypes = [];
  const addApp = (label) => {
    if (!applicationTypes.includes(label)) applicationTypes.push(label);
  };
  if (usesBrowser) addApp('Web Apps & Portais');
  if (usesOffice) addApp('Arquivos Office / PDF');
  if (/\b(cli|terminal|bash|powershell|shell|script|automation)\b/.test(combined)) addApp('CLI & Automação Local');
  if (/\b(mobile|android|ios|iphone|widget)\b/.test(combined)) addApp('Mobile / Android / iOS');
  if (/\b(desktop|windows|electron|winforms|computer[- ]use)\b/.test(combined)) addApp('Desktop / Windows');
  if (/\b(web|frontend|backend|fullstack|saas|api)\b/.test(combined)) addApp('Sistemas Web / Full-stack');
  if (usesMcp) addApp('Integrações MCP');
  if (applicationTypes.length === 0) addApp('Qualquer repositório / Fluxo de trabalho');

  const capabilities = [];
  if (isMultiAgent) capabilities.push('Multi-agent');
  if (hasScripts) capabilities.push('Scripts locais');
  if (hasReferences) capabilities.push('Referências');
  if (hasPlaybooks) capabilities.push('Playbooks / Templates');
  if (usesBrowser) capabilities.push('Browser / Web');
  if (usesMcp) capabilities.push('MCP');
  if (usesGit) capabilities.push('Git');
  if (usesOffice) capabilities.push('Office / PDF');

  const originGroup = classifyOriginGroup(name, relPath, sourceId, combined);

  return {
    summary,
    extraContext,
    headings,
    originGroup,
    recommendedProjects,
    applicationTypes,
    architecture: {
      executionMode,
      isMultiAgent,
      multiAgentDetail,
      invocation,
      capabilities,
      hasScripts,
      hasReferences,
      hasPlaybooks,
    },
  };
}

function scanUsageHistory() {
  const uniqueById = new Map();
  const rawByKey = new Map();
  let jsonlFilesCount = 0;

  if (!fs.existsSync(CLAUDE_PROJECTS_DIR)) {
    return { byShort: new Map(), byFull: new Map(), totalUniqueCalls: 0, totalRawHits: 0, jsonlFilesCount: 0 };
  }

  const stack = [CLAUDE_PROJECTS_DIR];
  while (stack.length > 0) {
    const cur = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(cur, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      if (SKIP_DIRS.has(e.name)) continue;
      const full = path.join(cur, e.name);
      if (e.isDirectory()) {
        stack.push(full);
      } else if (e.isFile() && e.name.endsWith('.jsonl')) {
        jsonlFilesCount += 1;
        let content;
        try {
          content = fs.readFileSync(full, 'utf8');
        } catch {
          continue;
        }
        const lines = content.split('\n');
        for (const line of lines) {
          if (!line.includes('tool_use') || !line.includes('Skill')) continue;
          let obj;
          try {
            obj = JSON.parse(line);
          } catch {
            continue;
          }
          const ts = obj.timestamp || null;
          const visit = (node) => {
            if (!node || typeof node !== 'object') return;
            if (Array.isArray(node)) {
              for (const item of node) visit(item);
              return;
            }
            if (node.type === 'tool_use' && node.name === 'Skill' && node.input && node.input.skill) {
              const rawName = String(node.input.skill).trim();
              if (rawName) {
                const keyLow = rawName.toLowerCase();
                rawByKey.set(keyLow, (rawByKey.get(keyLow) || 0) + 1);
                const callId = node.id ? String(node.id) : `${keyLow}:${ts || rawByKey.get(keyLow)}`;
                if (!uniqueById.has(callId)) {
                  uniqueById.set(callId, { rawName: keyLow, ts });
                }
              }
            }
            for (const val of Object.values(node)) {
              if (val && typeof val === 'object') visit(val);
            }
          };
          visit(obj);
        }
      }
    }
  }

  const byFull = new Map();
  const byShort = new Map();

  const bump = (map, key, ts, rawHits) => {
    const prev = map.get(key) || { count: 0, rawHits: 0, lastTs: null };
    prev.count += 1;
    prev.rawHits = Math.max(prev.rawHits, rawHits);
    if (ts && (!prev.lastTs || ts > prev.lastTs)) prev.lastTs = ts;
    map.set(key, prev);
  };

  for (const item of uniqueById.values()) {
    const fullKey = item.rawName;
    const shortKey = fullKey.includes(':') ? fullKey.split(':').pop() : fullKey;
    const rawHits = rawByKey.get(fullKey) || 1;
    bump(byFull, fullKey, item.ts, rawHits);
    bump(byShort, shortKey, item.ts, rawHits);
  }

  let totalRawHits = 0;
  for (const v of rawByKey.values()) totalRawHits += v;

  return {
    byShort,
    byFull,
    totalUniqueCalls: uniqueById.size,
    totalRawHits,
    jsonlFilesCount,
  };
}

function collectSkillFoldersFromDir(rootDir, mode, ignoreTop) {
  const found = [];
  if (!rootDir || !fs.existsSync(rootDir)) return found;

  if (mode === 'direct') {
    let entries;
    try {
      entries = fs.readdirSync(rootDir, { withFileTypes: true });
    } catch {
      return found;
    }
    for (const e of entries) {
      if (!e.isDirectory()) continue;
      if (e.name.startsWith('.') || SKIP_DIRS.has(e.name) || ignoreTop.has(e.name)) continue;
      const folderPath = path.join(rootDir, e.name);
      const mdPath = path.join(folderPath, 'SKILL.md');
      if (fs.existsSync(mdPath)) {
        found.push({ folderPath, mdPath, relPath: e.name, folderName: e.name });
      }
    }
    return found;
  }

  const walk = (dir, depth) => {
    if (depth > 8) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      if (!e.isDirectory()) continue;
      if (SKIP_DIRS.has(e.name)) continue;
      if (depth === 0 && (ignoreTop.has(e.name) || (e.name.startsWith('.') && e.name !== '.system'))) continue;
      const full = path.join(dir, e.name);
      const mdPath = path.join(full, 'SKILL.md');
      if (fs.existsSync(mdPath)) {
        found.push({
          folderPath: full,
          mdPath,
          relPath: path.relative(rootDir, full),
          folderName: e.name,
        });
      }
      walk(full, depth + 1);
    }
  };
  walk(rootDir, 0);
  return found;
}

let cachedInventory = null;
let cachedAt = 0;
const CACHE_TTL_MS = 15000;

function buildInventory(force = false) {
  if (!force && cachedInventory && Date.now() - cachedAt < CACHE_TTL_MS) {
    return cachedInventory;
  }

  const sourcesCfg = getSourcesConfig();
  const usage = scanUsageHistory();
  const skills = [];
  const sourceStats = [];
  const seenFolders = new Set();

  for (const src of sourcesCfg) {
    const dirs = src.dirs ? src.dirs : [src.dir];
    let countInSource = 0;
    let existsAny = false;

    for (const dir of dirs) {
      if (!dir || !fs.existsSync(dir)) continue;
      existsAny = true;
      const items = collectSkillFoldersFromDir(dir, src.mode, src.ignoreTop || new Set());
      for (const item of items) {
        const normPath = path.resolve(item.folderPath).toLowerCase();
        if (seenFolders.has(normPath)) continue;
        seenFolders.add(normPath);

        let rawMd = '';
        try {
          rawMd = fs.readFileSync(item.mdPath, 'utf8');
        } catch {
          continue;
        }
        const { meta, body, normalized } = parseSkillMarkdown(rawMd);
        const skillName = String(meta.name || item.folderName).trim();
        const hash = crypto.createHash('sha256').update(normalized, 'utf8').digest('hex');
        const id = crypto.createHash('sha1').update(normPath).digest('hex').slice(0, 12);
        const metrics = measureDir(item.folderPath);
        const intel = analyzeSkillIntelligence(skillName, meta, body, metrics.subfolders, src.id, item.relPath);

        const nameKey = skillName.toLowerCase();
        const folderKey = item.folderName.toLowerCase();
        const usageInfo =
          usage.byShort.get(nameKey) ||
          usage.byShort.get(folderKey) ||
          usage.byFull.get(nameKey) ||
          { count: 0, rawHits: 0, lastTs: null };

        let kanbanColumn = src.baseState === 'disabled' ? 'disabled' : 'active';
        if (src.baseState === 'active' && state.testing[id]) {
          kanbanColumn = 'testing';
        }
        if (src.baseState === 'archive') {
          kanbanColumn = state.testing[id] ? 'testing' : 'archive';
        }

        const customNote = state.notes[id] || '';
        const isFavorite = Boolean(state.favorites[id]);

        skills.push({
          id,
          name: skillName,
          folderName: item.folderName,
          description: String(meta.description || '').trim(),
          sourceId: src.id,
          sourceLabel: src.label,
          agent: src.agent,
          baseState: src.baseState,
          kanbanColumn,
          canToggle: src.canToggle,
          folderPath: item.folderPath,
          mdPath: item.mdPath,
          relPath: item.relPath,
          sizeBytes: metrics.sizeBytes,
          fileCount: metrics.fileCount,
          subfolders: metrics.subfolders,
          modifiedMs: metrics.latestMtime,
          modifiedAt: metrics.latestMtime ? formatDateBR(metrics.latestMtime) : '—',
          hash,
          hashShort: hash.slice(0, 10),
          usageCount: usageInfo.count,
          usageRawHits: usageInfo.rawHits,
          lastUsedAt: usageInfo.lastTs ? formatDateBR(usageInfo.lastTs) : null,
          favorite: isFavorite,
          customNote,
          meta,
          ...intel,
          bodyMarkdown: body,
          rawMarkdown: normalized,
        });
        countInSource += 1;
      }
    }

    sourceStats.push({
      id: src.id,
      label: src.label,
      agent: src.agent,
      paths: dirs,
      exists: existsAny,
      count: countInSource,
      canToggle: src.canToggle,
      copyTarget: Boolean(src.copyTarget),
      copyDir: src.copyDir || src.dir || null,
    });
  }

  const byName = new Map();
  for (const sk of skills) {
    const k = sk.name.toLowerCase();
    if (!byName.has(k)) byName.set(k, []);
    byName.get(k).push(sk);
  }

  const duplicateGroups = [];
  for (const [key, list] of byName.entries()) {
    const hashes = new Set(list.map((s) => s.hash));
    const hashStatus = list.length <= 1 ? 'unico' : hashes.size === 1 ? 'identico' : 'divergente';
    const peers = list.map((s) => ({
      id: s.id,
      sourceId: s.sourceId,
      sourceLabel: s.sourceLabel,
      agent: s.agent,
      baseState: s.baseState,
      hashShort: s.hashShort,
      modifiedAt: s.modifiedAt,
      folderPath: s.folderPath,
    }));
    for (const s of list) {
      s.duplicateCount = list.length;
      s.hashStatus = hashStatus;
      s.peers = peers;
    }
    if (list.length > 1) {
      duplicateGroups.push({
        name: list[0].name,
        key,
        count: list.length,
        distinctHashes: hashes.size,
        hashStatus,
        items: peers,
      });
    }
  }

  duplicateGroups.sort((a, b) => {
    if (a.hashStatus !== b.hashStatus) return a.hashStatus === 'divergente' ? -1 : 1;
    return b.count - a.count || a.name.localeCompare(b.name);
  });

  skills.sort((a, b) => {
    if (b.favorite !== a.favorite) return b.favorite ? 1 : -1;
    if (b.usageCount !== a.usageCount) return b.usageCount - a.usageCount;
    return a.name.localeCompare(b.name);
  });

  const summary = {
    totalInstances: skills.length,
    uniqueNames: byName.size,
    claudeActive: skills.filter((s) => s.sourceId === 'claude-active').length,
    claudeDisabled: skills.filter((s) => s.sourceId === 'claude-old').length,
    inTesting: skills.filter((s) => s.kanbanColumn === 'testing').length,
    duplicateNamesCount: duplicateGroups.length,
    divergentNamesCount: duplicateGroups.filter((g) => g.hashStatus === 'divergente').length,
    usedSkillsCount: new Set(skills.filter((s) => s.usageCount > 0).map((s) => s.name.toLowerCase())).size,
    totalUniqueCalls: usage.totalUniqueCalls,
    totalRawHits: usage.totalRawHits,
    jsonlFilesCount: usage.jsonlFilesCount,
    scannedAt: formatDateTimeBR(new Date()),
    dataDir: DATA_DIR,
    vaultDir: VAULT_DIR,
    port: PORT,
  };

  cachedInventory = {
    summary,
    sources: sourceStats,
    skills,
    duplicateGroups,
    moves: loadMoves().slice(0, 120),
    theme: state.theme,
  };
  cachedAt = Date.now();
  return cachedInventory;
}

function isInsideDir(targetPath, parentDir) {
  const rel = path.relative(path.resolve(parentDir), path.resolve(targetPath));
  return Boolean(rel) && !rel.startsWith('..') && !path.isAbsolute(rel);
}

function copyDirRecursive(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const e of entries) {
    if (SKIP_DIRS.has(e.name)) continue;
    const s = path.join(src, e.name);
    const d = path.join(dst, e.name);
    if (e.isDirectory()) {
      copyDirRecursive(s, d);
    } else if (e.isFile()) {
      fs.copyFileSync(s, d);
    }
  }
}

function moveFolderSafely(src, dst, skillName, actionLabel) {
  if (!fs.existsSync(src)) {
    const msg = `Pasta de origem não encontrada: ${src}`;
    recordMove({ action: actionLabel, status: 'erro', skillName, from: src, to: dst, error: msg });
    return { ok: false, retryable: false, error: msg };
  }
  if (fs.existsSync(dst)) {
    const msg = `Já existe uma pasta com o mesmo nome no destino (${dst}). Nada foi sobrescrito.`;
    recordMove({ action: actionLabel, status: 'erro', skillName, from: src, to: dst, error: msg });
    return { ok: false, retryable: false, error: msg };
  }
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  try {
    fs.renameSync(src, dst);
    const rec = recordMove({ action: actionLabel, status: 'ok', skillName, from: src, to: dst });
    return { ok: true, move: rec, newPath: dst };
  } catch (err) {
    const code = err && err.code ? err.code : '';
    if (code === 'EBUSY' || code === 'EPERM' || code === 'EACCES') {
      const msg = `A pasta está em uso por outro programa (${code}). Feche o arquivo/editor aberto e clique em tentar novamente. Nada foi apagado.`;
      recordMove({ action: actionLabel, status: 'erro', skillName, from: src, to: dst, error: msg });
      return { ok: false, retryable: true, error: msg };
    }
    const msg = `Falha ao mover pasta (${code || err.message}). Nada foi apagado.`;
    recordMove({ action: actionLabel, status: 'erro', skillName, from: src, to: dst, error: msg });
    return { ok: false, retryable: true, error: msg };
  }
}

function findSkillById(id) {
  const inv = buildInventory(false);
  return inv.skills.find((s) => s.id === id) || null;
}

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (c) => {
      total += c.length;
      if (total > 1024 * 1024) {
        reject(new Error('Corpo da requisição excedeu o limite.'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf8');
      if (!text.trim()) return resolve({});
      try {
        resolve(JSON.parse(text));
      } catch {
        reject(new Error('JSON inválido.'));
      }
    });
    req.on('error', reject);
  });
}

function isHostAllowed(hostHeader) {
  if (!hostHeader) return false;
  const h = String(hostHeader).toLowerCase().trim();
  return h === `127.0.0.1:${PORT}` || h === `localhost:${PORT}`;
}

function serveStatic(res, reqPath) {
  const cleanPath = reqPath === '/' ? '/index.html' : reqPath;
  const target = path.resolve(PUBLIC_DIR, `.${cleanPath}`);
  if (!target.startsWith(path.resolve(PUBLIC_DIR))) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Acesso negado');
    return;
  }
  if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Não encontrado');
    return;
  }
  const ext = path.extname(target).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': ext === '.woff2' ? 'public, max-age=31536000' : 'no-cache',
    'X-Content-Type-Options': 'nosniff',
  });
  fs.createReadStream(target).pipe(res);
}

const server = http.createServer(async (req, res) => {
  if (!isHostAllowed(req.headers.host)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Host não autorizado.');
    return;
  }

  const url = new URL(req.url, `http://${HOST}:${PORT}`);
  const pathname = url.pathname;

  try {
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, {
        ok: true,
        app: 'Center Skills',
        owner: 'Sena',
        port: PORT,
        pid: process.pid,
        uptimeSec: Math.round(process.uptime()),
      });
    }

    if (req.method === 'GET' && pathname === '/api/inventory') {
      const force = url.searchParams.get('fresh') === '1';
      const inv = buildInventory(force);
      const compactSkills = inv.skills.map(({ bodyMarkdown, rawMarkdown, ...rest }) => rest);
      return sendJson(res, 200, {
        summary: inv.summary,
        sources: inv.sources,
        skills: compactSkills,
        duplicateGroups: inv.duplicateGroups,
        moves: inv.moves,
        theme: inv.theme,
      });
    }

    if (req.method === 'GET' && pathname.startsWith('/api/skills/') && pathname.endsWith('/detail')) {
      const id = pathname.slice('/api/skills/'.length, -'/detail'.length);
      const skill = findSkillById(id);
      if (!skill) return sendJson(res, 404, { ok: false, error: 'Skill não encontrada.' });
      return sendJson(res, 200, { ok: true, skill });
    }

    if (req.method === 'POST' && pathname === '/api/rescan') {
      const inv = buildInventory(true);
      return sendJson(res, 200, { ok: true, summary: inv.summary });
    }

    if (req.method === 'POST' && pathname === '/api/theme') {
      const body = await readBody(req);
      const theme = body.theme === 'light' ? 'light' : 'dark';
      state.theme = theme;
      saveState();
      if (cachedInventory) cachedInventory.theme = theme;
      return sendJson(res, 200, { ok: true, theme });
    }

    if (req.method === 'POST' && pathname === '/api/skills/toggle') {
      const body = await readBody(req);
      const skill = findSkillById(String(body.id || ''));
      if (!skill) return sendJson(res, 404, { ok: false, error: 'Skill não encontrada.' });
      if (!skill.canToggle) {
        return sendJson(res, 400, { ok: false, error: 'Ativar/desativar movendo pasta só se aplica às skills do Claude Code.' });
      }
      const activating = skill.sourceId === 'claude-old';
      const expectedRoot = activating ? CLAUDE_OLD_DIR : CLAUDE_ACTIVE_DIR;
      const targetRoot = activating ? CLAUDE_ACTIVE_DIR : CLAUDE_OLD_DIR;
      if (!isInsideDir(skill.folderPath, expectedRoot)) {
        return sendJson(res, 400, { ok: false, error: 'Caminho fora da pasta permitida.' });
      }
      const dst = path.join(targetRoot, skill.folderName);
      const actionLabel = activating ? 'ATIVAR' : 'DESATIVAR';
      const result = moveFolderSafely(skill.folderPath, dst, skill.name, actionLabel);
      if (!result.ok) {
        return sendJson(res, result.retryable ? 423 : 409, result);
      }
      delete state.testing[skill.id];
      saveState();
      cachedInventory = null;
      const inv = buildInventory(true);
      return sendJson(res, 200, { ok: true, move: result.move, summary: inv.summary });
    }

    if (req.method === 'POST' && pathname === '/api/skills/status') {
      const body = await readBody(req);
      const targetStatus = String(body.status || '');
      if (!['active', 'testing', 'disabled'].includes(targetStatus)) {
        return sendJson(res, 400, { ok: false, error: 'Coluna inválida.' });
      }
      const skill = findSkillById(String(body.id || ''));
      if (!skill) return sendJson(res, 404, { ok: false, error: 'Skill não encontrada.' });

      if (skill.canToggle) {
        if (targetStatus === 'disabled' && skill.sourceId === 'claude-active') {
          const dst = path.join(CLAUDE_OLD_DIR, skill.folderName);
          const result = moveFolderSafely(skill.folderPath, dst, skill.name, 'DESATIVAR');
          if (!result.ok) return sendJson(res, result.retryable ? 423 : 409, result);
          delete state.testing[skill.id];
          saveState();
          cachedInventory = null;
          return sendJson(res, 200, { ok: true, move: result.move });
        }
        if ((targetStatus === 'active' || targetStatus === 'testing') && skill.sourceId === 'claude-old') {
          const dst = path.join(CLAUDE_ACTIVE_DIR, skill.folderName);
          const result = moveFolderSafely(skill.folderPath, dst, skill.name, 'ATIVAR');
          if (!result.ok) return sendJson(res, result.retryable ? 423 : 409, result);
          const newId = crypto.createHash('sha1').update(path.resolve(dst).toLowerCase()).digest('hex').slice(0, 12);
          delete state.testing[skill.id];
          if (targetStatus === 'testing') state.testing[newId] = true;
          saveState();
          cachedInventory = null;
          return sendJson(res, 200, { ok: true, move: result.move });
        }
      } else if (targetStatus === 'disabled') {
        return sendJson(res, 400, { ok: false, error: 'Mover para Desativadas só é permitido para skills do Claude Code.' });
      }

      if (targetStatus === 'testing') {
        state.testing[skill.id] = true;
      } else {
        delete state.testing[skill.id];
      }
      saveState();
      cachedInventory = null;
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'POST' && pathname === '/api/skills/copy') {
      const body = await readBody(req);
      const skill = findSkillById(String(body.id || ''));
      if (!skill) return sendJson(res, 404, { ok: false, error: 'Skill não encontrada.' });
      const targetSourceId = String(body.targetSourceId || '');
      const srcCfg = getSourcesConfig().find((s) => s.id === targetSourceId && s.copyTarget);
      if (!srcCfg) return sendJson(res, 400, { ok: false, error: 'Destino de cópia inválido.' });
      const targetBase = srcCfg.copyDir || srcCfg.dir;
      const dst = path.join(targetBase, skill.folderName);
      if (path.resolve(dst).toLowerCase() === path.resolve(skill.folderPath).toLowerCase()) {
        return sendJson(res, 400, { ok: false, error: 'A skill já está nesta pasta de destino.' });
      }
      if (fs.existsSync(dst)) {
        const msg = `Já existe "${skill.folderName}" em ${srcCfg.label}. Cópia cancelada para não sobrescrever.`;
        recordMove({ action: 'COPIAR', status: 'erro', skillName: skill.name, from: skill.folderPath, to: dst, error: msg });
        return sendJson(res, 409, { ok: false, error: msg });
      }
      try {
        copyDirRecursive(skill.folderPath, dst);
        const move = recordMove({ action: 'COPIAR', status: 'ok', skillName: skill.name, from: skill.folderPath, to: dst });
        cachedInventory = null;
        return sendJson(res, 200, { ok: true, move });
      } catch (err) {
        const msg = `Erro ao copiar pasta: ${err.message}`;
        recordMove({ action: 'COPIAR', status: 'erro', skillName: skill.name, from: skill.folderPath, to: dst, error: msg });
        return sendJson(res, 500, { ok: false, retryable: true, error: msg });
      }
    }

    if (req.method === 'POST' && pathname === '/api/skills/favorite') {
      const body = await readBody(req);
      const skill = findSkillById(String(body.id || ''));
      if (!skill) return sendJson(res, 404, { ok: false, error: 'Skill não encontrada.' });
      if (state.favorites[skill.id]) delete state.favorites[skill.id];
      else state.favorites[skill.id] = true;
      saveState();
      cachedInventory = null;
      return sendJson(res, 200, { ok: true, favorite: Boolean(state.favorites[skill.id]) });
    }

    if (req.method === 'POST' && pathname === '/api/skills/note') {
      const body = await readBody(req);
      const skill = findSkillById(String(body.id || ''));
      if (!skill) return sendJson(res, 404, { ok: false, error: 'Skill não encontrada.' });
      const text = String(body.note || '').trim().slice(0, 2000);
      if (text) state.notes[skill.id] = text;
      else delete state.notes[skill.id];
      saveState();
      cachedInventory = null;
      return sendJson(res, 200, { ok: true, note: text });
    }

    if (req.method === 'POST' && pathname === '/api/skills/open-folder') {
      const body = await readBody(req);
      const skill = findSkillById(String(body.id || ''));
      if (!skill || !fs.existsSync(skill.folderPath)) {
        return sendJson(res, 404, { ok: false, error: 'Pasta não encontrada.' });
      }
      const child = spawn('explorer.exe', [skill.folderPath], { detached: true, stdio: 'ignore' });
      child.unref();
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === 'GET' && pathname === '/api/moves') {
      return sendJson(res, 200, { ok: true, moves: loadMoves() });
    }

    if (req.method === 'POST' && pathname === '/api/shutdown') {
      sendJson(res, 200, { ok: true, message: 'Encerrando Center Skills.' });
      setTimeout(() => process.exit(0), 120);
      return;
    }

    if (req.method === 'GET') {
      return serveStatic(res, pathname);
    }

    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Método não permitido');
  } catch (err) {
    sendJson(res, 500, { ok: false, error: err && err.message ? err.message : 'Erro interno no servidor.' });
  }
});

server.on('error', (err) => {
  if (err && err.code === 'EADDRINUSE') {
    process.stderr.write(`Porta ${PORT} já está ocupada por outro programa. Encerrando sem interromper o serviço atual.\n`);
    process.exit(3);
  }
  process.stderr.write(`Erro ao iniciar o servidor: ${err ? err.message : 'desconhecido'}\n`);
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  process.stdout.write(`Center Skills (Sena) no ar em http://${HOST}:${PORT}\n`);
});
