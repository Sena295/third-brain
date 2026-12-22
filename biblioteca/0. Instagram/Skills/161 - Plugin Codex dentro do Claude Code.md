# Plugin Codex dentro do Claude Code

- **Post:** https://www.instagram.com/p/Ddg5HBWuBGU/
- **Autor:** @eugustavosextaro
- **Publicado em:** 20/09/2026
- **Categoria:** Skills

## Resumo

/plugin marketplace add openai/codex-plugin-cc; /codex:review, adversarial-review, rescue, status, result, transfer

## Como usar

1. Skills do Claude Code são pastas com um `SKILL.md`. Instale com a CLI da Vercel: `npx skills add <owner>/<repo>` (ou `npx skills add <owner>/<repo> --skill <nome>` para uma só), ou clone o repositório e copie a pasta da skill para `~/.claude/skills/` (global) ou `.claude/skills/` (só no projeto).
2. Se o repositório for um plugin/marketplace: no Claude Code rode `/plugin marketplace add <owner>/<repo>` e depois `/plugin install <nome>`.
3. Reinicie a sessão; a skill é acionada sozinha pelo contexto ou pelo comando `/nome-da-skill`.
4. Confira o README de cada repositório: o comando exato de instalação pode variar.

## Links

- https://github.com/openai/codex-plugin-cc -- Usa o Codex de dentro do Claude Code

## Legenda original

Novidades fresquinhas para os vibecoders de plantão!
🛠️ COMO EU FIZ O CODEX RODAR JUNTO COM O CLAUDE CODE
Dentro do Claude Code, executa isso aqui:
/plugin marketplace add openai/codex-plugin-cc
/plugin install codex@openai-codex
/reload-plugins
/codex:setup
⚙️ Caso o Codex ainda não esteja instalado na sua máquina:
npm install -g @openai/codex
E faz o login:
codex login
🚀 COMANDOS QUE VIRARAM ROTINA PRA MIM:
🔍 /codex:review --base main
Confere linha por linha o que mudou em relação à main. Sempre rodo antes de subir um PR.
⚠️ /codex:adversarial-review
Modo mais rigoroso. Caça bug escondido, brecha de segurança, race condition e escolha ruim de arquitetura.
🧯 /codex:rescue fix the failing tests
Quando o Claude trava numa tarefa, repasso pro Codex investigar.
💨 Com --background ele resolve nos bastidores enquanto eu continuo trabalhando no Claude.
📊 /codex:status
Acompanha em que pé está a tarefa.
📥 /codex:result
Puxa o resultado assim que fica pronto.
🔁 /codex:transfer
Leva o contexto de uma conversa do Claude direto pro Codex.
✨ O pulo do gato: nenhuma IA trabalha sozinha aqui. Uma constrói, a outra questiona e corrige ao mesmo tempo.
👨‍💻⚡👨‍💻 É tipo ter dupla de programadores de IA no mesmo código, cada um cobrindo o ponto cego do outro.
