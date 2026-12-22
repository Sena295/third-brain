---
name: careerforge
description: Roda o CareerForge (ai-job-search) dentro do Claude Code para achar vagas, escrever CV e carta de apresentação sob medida e compilar em PDF pronto para envio, tudo local. Use ao procurar emprego, adaptar currículo por vaga ou preparar candidatura, sem automatizar o envio.
---

# CareerForge

Kit de busca de emprego que roda como skills e comandos dentro do Claude Code. Você conversa em linguagem natural; ele pesquisa vagas, adapta CV e carta por vaga e gera PDF via LaTeX. Local-first: seus dados ficam na sua máquina.

## Instalação

Repositório: `https://github.com/suraj-davariya/ai-job-search`. Não está instalado nesta máquina.

```bash
git clone https://github.com/suraj-davariya/ai-job-search && cd ai-job-search
cp CLAUDE.md.template CLAUDE.md     # preencha seu perfil, preferências e histórico
```

Abra a pasta no Claude Code. As skills e comandos ficam em `.claude/`. Para gerar PDF é preciso ter LaTeX instalado; o dashboard (opcional) roda com `npm run dev` em `dashboard/`.

## Comandos

`setup` · `search` · `apply` · `upskill` · `expand` · `reset`. Fluxo típico:

1. `/setup` — monta seu perfil (candidato, estilo de escrita, avaliação de vaga).
2. `/search` — encontra vagas pelo scraper e filtra pelos seus critérios.
3. `/apply` — gera CV e carta adaptados à vaga e compila em PDF.
4. `/upskill` — sugere lacunas de habilidade a partir das vagas alvo.

As skills embutidas (`career-development`, `job-application-assistant`, `job-scraper`) guiam cada etapa.

## O que ele NÃO faz

Não submete candidatura por você e não faz login em site de emprego no seu lugar — ele produz os documentos e a análise; o envio é seu. Isso é uma vantagem: nada de bot violando termos de uso ou arriscando sua conta.

## Ceticismo saudável

- **CV gerado por LLM precisa de revisão sua.** Confira cada fato: modelo inventa data, cargo e número quando falta informação. Você assina o documento.
- **Dados de vaga vêm de scraping** e envelhecem rápido; confirme a vaga na fonte antes de investir tempo.
- **Adaptar demais o CV por vaga vira exagero.** Ajuste ênfase, não invente experiência — recrutador e verificação de referência pegam.
- **É um projeto em evolução** feito com Claude Code; trate os comandos como úteis, não como pipeline infalível.
