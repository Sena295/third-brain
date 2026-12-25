# Center Skills · Sena

![Center Skills — Quadro Kanban](docs/banner.png)

Organizador local de skills multi-agente do Sena. Inventaria automaticamente todas as pastas com `SKILL.md` em Claude Code (ativas, `_OLD` e plugins), Antigravity, Cursor, Grok CLI, Gemini CLI, `.agents`, Hermes, Codex e Acervo Central, sem depender de banco de dados, Docker ou janela de terminal aberta.

## Recursos

- **Quadro Kanban em modo escuro espacial** com arrastar e soltar entre **Ativas**, **Em teste** e **Desativadas (`_OLD`)**.
- **Ficha detalhada por skill** ao clicar em qualquer card:
  - **O que executa** (resumo + etapas/seções extraídas do `SKILL.md`)
  - **Arquitetura & Como trabalha** (identifica se é **Multi-agent / Orquestração paralela**, **Subagente dedicado**, **Workflow híbrido**, disparo manual/automático e capacidades)
  - **Projetos & Aplicações recomendados**
  - **Uso real** (chamadas únicas da ferramenta `Skill` nos históricos `.jsonl` do Claude Code, deduplicadas por `tool_use.id`)
  - **Duplicadas por hash SHA-256** (destaca cópias idênticas e divergentes entre agentes)
  - **Visualizador de `SKILL.md`** formatado e bruto, além de anotações pessoais
- **Ativar / Desativar seguro**: move a pasta inteira entre `.claude\skills` e `.claude\skills_OLD`. Nunca apaga nem sobrescreve. Toda movimentação fica gravada em `%LOCALAPPDATA%\CenterSkills\data\movimentos.log`.
- **Copiar entre agentes**: copia a pasta inteira para outro agente sem mover o original e sem sobrescrever pastas existentes.
- **Servidor local seguro**: escuta exclusivamente em `127.0.0.1:8842` com validação do cabeçalho `Host` e verificação de porta ocupada sem encerrar serviços já ativos.

![Ficha detalhada da skill](docs/center-skills-detalhe.png)

## Como executar

### Pelo executável (Windows)

Clique duas vezes em `CenterSkills.exe` (ou `Iniciar.bat`). O servidor Node.js sobe em modo oculto na porta `8842` e abre o painel automaticamente no navegador.

- `Iniciar.bat` — abre o `CenterSkills.exe`
- `Status.bat` — mostra se está ativo, PID, porta e tempo de execução
- `Parar.bat` — encerra apenas o servidor do Center Skills com segurança

### Pelo Node.js diretamente

```bash
node server.js
```

Acesse `http://127.0.0.1:8842`.

### Recompilar `CenterSkills.exe`

```bat
instalador\Gerar CenterSkills.bat
```

## Variáveis de ambiente opcionais

| Variável | Padrão | Função |
|---|---|---|
| `PORT` / `CENTER_SKILLS_PORT` | `8842` | Porta local do servidor em `127.0.0.1` |
| `CENTER_SKILLS_DATA` | `%LOCALAPPDATA%\CenterSkills\data` | Pasta de estado (`state.json`) e log de movimentações |
| `SKILLS_ACERVO` | `G:\SENA\Features\Skills` | Caminho opcional do acervo central |
| `OBSIDIAN_VAULT` | `%USERPROFILE%\Mentalista\Mentalista\Main` | Cofre Obsidian |

## Stack

- **Back-end**: Node.js puro (zero dependências npm)
- **Front-end**: HTML, CSS e JavaScript puros, fonte Inter local, sem Tailwind e sem frameworks
- **Lançador Windows**: C# WinExe compilado com `.NET Framework csc.exe` nativo do Windows
