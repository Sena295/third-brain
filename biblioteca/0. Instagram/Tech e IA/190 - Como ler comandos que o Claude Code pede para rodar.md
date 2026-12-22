# Como ler comandos que o Claude Code pede para rodar

- **Post:** https://www.instagram.com/p/Dc3yQRABVC8/
- **Autor:** @joaoferreira_dev
- **Publicado em:** 04/09/2026
- **Categoria:** Tech e IA

## Resumo

Verbo, força (flags) e alvo; nunca aprovar rm -rf, git reset --hard/push --force, curl | bash; revise 'sempre permitir'

## Links

- (nenhum link explícito no post)

## Legenda original

Você aceita tudo o que o Claude Code pede sem ler? Cuidado. 🚨💀
Deixar uma IA rodar comandos no terminal é muito produtivo, mas aprovar no piloto automático é a receita perfeita para apagar projeto, perder commit ou rodar script perigoso na sua máquina.
O segredo para não fazer besteira é ler qualquer comando em 3 partes:
1️⃣ O Verbo: A primeira palavra diz a ferramenta (git, npm, rm, curl). Só de bater o olho você já sabe o nível do estrago.
2️⃣ A Força: São as flags (-r, -f, --hard, --force). É a diferença entre apagar um arquivo simples ou varrer a pasta inteira sem confirmação e sem lixeira.
3️⃣ O Alvo: O que vem no final (., /, caminhos de pastas). Quanto mais genérico o alvo, maior tem que ser a sua atenção.
🚩 3 comandos para NUNCA aprovar no automático:
• rm -rf (apaga sem volta)
• git reset --hard / git push --force / git clean -fd (destroem código local/histórico)
• Qualquer comando com pipe jogando pro bash (tipo curl ... | bash)
⚠️ O maior perigo:
Aquele "sempre permitir" que você clicou semanas atrás. Se você liberou git push *, um git push --force pode passar direto sem te perguntar nada. Dá uma olhada na sua lista de permissões antes que seja tarde.
Na dúvida: peça para a própria IA explicar exatamente o que o comando faz antes de rodar.
💾 Salva esse post para consultar quando o prompt de permissão aparecer e não arriscar seu código!
👇 E segue o perfil para mais dicas práticas de engenharia de software e ferramentas de IA!
#ClaudeCode #InteligenciaArtificial #DevOps #Terminal #Linux #Git #EngenhariaDeSoftware #Desenvolvedor #CleanCode #Programacao
