---
name: pipecat
description: Constrói agentes de voz e multimodais em tempo real com Pipecat (pipelines de STT, LLM, TTS, VAD e transporte WebRTC). Use ao criar bots de voz, atendimento telefônico, avatares falantes ou qualquer pipeline de áudio em tempo real.
---

# Pipecat

Framework Python de pipelines para conversa em tempo real. Você monta uma lista de processadores; frames de áudio e texto atravessam essa lista nos dois sentidos.

## Instalação local

- Venv: `C:\Users\usuario\dev\.venvs\pipecat` (Python 3.12, Pipecat 1.7.0)
- Extras instalados: `silero, openai, deepgram, cartesia, webrtc`
- Rodar: `C:/Users/usuario/dev/.venvs/pipecat/Scripts/python.exe seu_bot.py`
- Novo provedor: `uv pip install --python C:/Users/usuario/dev/.venvs/pipecat/Scripts/python.exe "pipecat-ai[elevenlabs,daily]"`

## Anatomia mínima

```python
from pipecat.pipeline.pipeline import Pipeline
from pipecat.pipeline.task import PipelineTask
from pipecat.pipeline.runner import PipelineRunner

pipeline = Pipeline([
    transport.input(),      # áudio entrando (WebRTC, Daily, telefonia)
    stt,                    # fala -> texto
    context_aggregator.user(),
    llm,                    # resposta
    tts,                    # texto -> fala
    transport.output(),
    context_aggregator.assistant(),
])
await PipelineRunner().run(PipelineTask(pipeline))
```

## Conceitos que importam

- **Frames** — tudo é frame (áudio, texto, controle). Processador que não entende um frame precisa repassá-lo, senão o pipeline trava.
- **VAD** — o Silero decide quando o usuário parou de falar. É o parâmetro que mais afeta a naturalidade; ajuste `stop_secs` antes de culpar o LLM.
- **Interrupção** — usuário falando por cima cancela o TTS. Sem isso o bot parece robô.
- **Latência** — meça as três pernas (STT, LLM, TTS) separadamente. Streaming em todas é obrigatório; abaixo de ~800ms boca a boca a conversa flui.
- **Contexto** — o `context_aggregator` mantém o histórico; sem ele o bot esquece a frase anterior.
- **Function calling** — o LLM chama ferramentas no meio da conversa; responda rápido ou emita uma fala de espera.

## Armadilhas

- Chaves por provedor em `.env` (Deepgram, OpenAI, Cartesia). Nada de hardcode.
- Sample rate incompatível entre transporte e TTS é a causa número um de áudio picotado.
- Em Windows, teste com o transporte WebRTC local antes de plugar telefonia.
- Trabalho síncrono dentro do pipeline estoura o áudio: mantenha tudo assíncrono.

Docs: https://docs.pipecat.ai
