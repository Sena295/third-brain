---
name: plausible
description: Opera a instância local do Plausible Analytics (Community Edition em Docker) — instalação do script, eventos personalizados, metas e API de estatísticas. Use ao instrumentar um site com analytics sem cookies, ou ao consultar dados do Plausible.
---

# Plausible Analytics

Analytics leve, sem cookies e sem dado pessoal. O script tem ~1 KB, e por não usar cookie não exige banner de consentimento na maioria dos casos.

## Instalação local

- Stack Community Edition em `C:\Users\usuario\dev\plausible-ce` (Postgres + ClickHouse + app)
- UI: **http://localhost:8000** (crie a conta de admin no primeiro acesso)
- `docker compose up -d` / `down` / `logs -f plausible` dentro dessa pasta
- Configuração em `.env` (`BASE_URL`, `SECRET_KEY_BASE`, `TOTP_VAULT_KEY`) e a porta em `compose.override.yml`

> Para expor na internet, troque `BASE_URL` pelo domínio real e ponha um proxy com TLS na frente. `BASE_URL` errado quebra links e o script.

## Instrumentar um site

```html
<script defer data-domain="seusite.com" src="http://localhost:8000/js/script.js"></script>
```

Variantes do script: `script.hash.js` (SPA com hash routing), `script.outbound-links.js`, `script.file-downloads.js`, `script.tagged-events.js`, `script.manual.js` (você dispara os pageviews). Combine no nome: `script.outbound-links.tagged-events.js`.

## Eventos e metas

```js
window.plausible = window.plausible || function() { (window.plausible.q = window.plausible.q || []).push(arguments) }
plausible('Assinatura', { props: { plano: 'pro' } })
```

Cadastre a meta no painel (Site settings → Goals) — evento sem meta cadastrada não aparece no relatório. Props são a forma de segmentar sem criar dez metas.

## API

- **Stats API**: `GET /api/v2/query` com Bearer token (Settings → API Keys) para puxar métricas para dashboards próprios.
- **Events API**: `POST /api/event` para enviar eventos de servidor ou app mobile (exige `User-Agent` e `X-Forwarded-For`).

## Notas

- Em SPA, dispare pageview a cada mudança de rota; senão só a primeira carga conta.
- Bloqueadores derrubam parte do tráfego; servir o script pelo seu próprio domínio (proxy) recupera boa parte.
- O ClickHouse é quem guarda os eventos: o backup precisa incluir os dois volumes, não só o Postgres.

Repo: https://github.com/plausible/analytics · CE: https://github.com/plausible/community-edition
