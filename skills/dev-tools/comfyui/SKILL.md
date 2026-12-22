---
name: comfyui
description: Roda e monta workflows de geração de imagem em nós no ComfyUI local. Use ao gerar imagens com Stable Diffusion/Flux, montar pipelines de img2img, inpainting, upscale ou ControlNet, e ao instalar custom nodes.
---

# ComfyUI

Editor de workflows em nós para modelos de difusão. Cada nó é uma etapa (carregar modelo, codificar prompt, amostrar, salvar) e você liga as saídas às entradas.

## Instalação local

- Repo: `C:\Users\usuario\dev\ComfyUI`
- Venv: `C:\Users\usuario\dev\.venvs\comfyui` (Python 3.12, **torch 2.13.0+cpu**)
- Iniciar: `cd C:\Users\usuario\dev\ComfyUI` e `..\.venvs\comfyui\Scripts\python.exe main.py --cpu`
- UI: http://127.0.0.1:8188

### GPU nesta máquina

A placa é uma **AMD RX 580**, e no Windows não há ROCm para PyTorch. Por isso está instalado o torch **CPU**: funciona, mas uma imagem SDXL leva minutos, não segundos. Alternativas, se a velocidade incomodar:

- `torch-directml` (`pip install torch-directml` + `main.py --directml`) — usa a GPU AMD via DirectML; instável em alguns nós, mas bem mais rápido que CPU.
- Rodar o ComfyUI sob WSL2 não resolve: ROCm não suporta RX 580.
- Modelos menores (SD 1.5, SDXL-Turbo, Flux Schnell quantizado) são o caminho prático no CPU.

## Modelos

Nada vem incluso. Coloque os arquivos em:

- `models/checkpoints` — o modelo base (.safetensors)
- `models/vae`, `models/loras`, `models/controlnet`, `models/upscale_models`

Reinicie ou clique em "Refresh" para o ComfyUI enxergar arquivos novos.

## Trabalhando com workflows

- Workflow é um JSON: exporte, versione, compartilhe. Uma imagem PNG gerada pelo ComfyUI carrega o workflow embutido — arraste a imagem para a tela e o grafo volta.
- O `seed` fixo é o que torna o resultado reproduzível. Para variar, `control_after_generate: randomize`.
- Latente errado é o erro mais comum: o tamanho do `EmptyLatentImage` precisa combinar com o que o modelo espera (SD 1.5 em 512, SDXL em 1024).
- Custom nodes via ComfyUI-Manager. Instale poucos e conhecidos: node quebrado impede o app inteiro de subir.
- `--lowvram` / `--novram` para memória apertada; no CPU o gargalo é RAM, então feche o resto.

## API

O ComfyUI expõe `POST /prompt` com o JSON do workflow e `GET /history/{id}` para o resultado — é assim que se automatiza geração em lote a partir de outro programa.

Repo: https://github.com/comfyanonymous/ComfyUI
