---
name: careerbot
description: Opera o CareerBot (Job-Hunter), bot em Python/Selenium que candidata a vagas automaticamente por critérios, com limite diário. Windows. Use com cautela — automatiza envio de candidatura, o que viola os termos de vários sites de emprego e pode banir sua conta.
---

# CareerBot (Job-Hunter)

Bot experimental que aplica a vagas sozinho quando elas batem com seus critérios, com limite de candidaturas por dia. Só Windows, usa Selenium + ChromeDriver.

## Instalação

Repositório: `https://github.com/darsan-in/Job-Hunter`. Não está instalado nesta máquina.

```bash
git clone https://github.com/darsan-in/Job-Hunter && cd Job-Hunter
python -m pip install selenium
python main.py     # na primeira vez, pressione Enter para instalar o careerbot
```

Configure seus critérios (habilidades, preferências, limite diário) antes de rodar. O `chromedriver.exe` já vem no repositório — confira se a versão bate com o seu Chrome.

## Uso

`python main.py` roda o ciclo; `daemon.bat` deixa em execução contínua. Ele abre o navegador, procura vagas que atendem aos critérios e envia a candidatura.

## Ceticismo saudável — importante

- **Automatizar envio de candidatura viola os termos de uso** da maioria dos sites de emprego e do LinkedIn/Indeed. O risco concreto é **banimento da sua conta**, e ele é seu. Prefira usar o bot para *encontrar e triar* vagas, e enviar você mesmo.
- **Candidatura em massa prejudica você e o recrutador.** Aplicar a tudo sem adaptar reduz sua taxa de resposta e queima sua reputação com empresas. Qualidade supera volume nesta tarefa.
- **É projeto experimental** que depende da UI dos sites; ela muda sem aviso e quebra o bot. Não confie que ele "aplicou" sem verificar.
- **ChromeDriver versionado no repo** pode estar desatualizado ou inseguro; considere baixar o driver oficial correspondente ao seu Chrome.
- Para uma abordagem sem violar termos, veja [[careerforge]], que gera CV e carta mas deixa o envio com você.
