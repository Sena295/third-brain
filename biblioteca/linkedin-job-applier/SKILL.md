---
name: linkedin-job-applier
description: Opera o LinkedIn AI Job Applier Ultimate, bot em Python que auto-candidata no LinkedIn e Indeed, gera CV por vaga, responde perguntas via LLM (Gemini/OpenAI/Claude/Ollama) e manda relatório no Telegram. Use com cautela — automatizar o LinkedIn viola os termos e pode banir a conta.
---

# LinkedIn AI Job Applier Ultimate

Bot que candidata automaticamente a vagas no LinkedIn e Indeed: lê seu currículo, gera CV adaptado por vaga, responde às perguntas da candidatura com um LLM e envia relatórios detalhados no Telegram. Fork ativo do antigo AIHawk (`Jobs_Applier_AI_Agent_AIHawk`).

## Instalação

Repositório: `https://github.com/beatwad/LinkedIn-AI-Job-Applier-Ultimate`. Python 3.12, usa `uv`. Não está instalado nesta máquina.

```bash
git clone https://github.com/beatwad/LinkedIn-AI-Job-Applier-Ultimate
cd LinkedIn-AI-Job-Applier-Ultimate
uv sync
cp .env_example .env      # preencha llm_api_key e credenciais (fica só local)
# configure resume e preferências nos arquivos de config (Pydantic valida)
python main.py
```

LLM padrão sugerido é Gemini ou OpenRouter (mais barato, às vezes gratuito). Suporta proxy para as chamadas de LLM. Tem timer embutido para rodar a cada 24h e `dashboard.py` para acompanhar.

## Ceticismo saudável — importante

- **Automatizar o LinkedIn e o Indeed viola os termos de uso deles.** Ambos detectam automação e o risco real é **restrição ou banimento permanente da sua conta** — que vale mais que qualquer candidatura. Isso é seu risco, não do autor.
- **A UI dos sites muda o tempo todo** e quebra o bot sem aviso; o próprio README diz que a funcionalidade pode cair a qualquer momento. Nunca assuma que "aplicou" sem conferir.
- **Respostas geradas por LLM entram na sua candidatura com o seu nome.** O bot pula perguntas quando não tem informação, mas revise: uma resposta inventada custa a vaga e a credibilidade.
- **Candidatura em massa reduz sua taxa de resposta.** Poucas candidaturas bem-feitas superam centenas automáticas.
- **Segredos ficam no `.env`** — nunca versione esse arquivo nem cole credencial em log ou config compartilhada.
- Alternativa sem violar termos: [[careerforge]] gera os documentos e deixa o envio com você.
