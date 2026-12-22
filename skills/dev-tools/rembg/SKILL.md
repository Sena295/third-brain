---
name: rembg
description: Remove fundo de imagens localmente com rembg (ONNX/U2Net), por CLI, Python ou servidor HTTP. Use ao recortar produtos, fotos de pessoas, gerar PNG transparente ou processar lotes de imagens.
---

# rembg

Remoção de fundo offline, sem API paga. Roda modelos ONNX localmente.

## Instalação local

- Venv: `C:\Users\usuario\dev\.venvs\rembg` (Python 3.12, backend `rembg[cpu,cli]` com onnxruntime 1.29)
- CLI: `C:/Users/usuario/dev/.venvs/rembg/Scripts/rembg.exe`

```bash
# um arquivo
rembg i entrada.jpg saida.png

# pasta inteira
rembg p pasta_entrada pasta_saida

# servidor HTTP em localhost:7000
rembg s --host 0.0.0.0 --port 7000
```

```python
from rembg import remove
from PIL import Image

Image.open("entrada.jpg").convert("RGBA")  # garanta RGBA
saida = remove(Image.open("entrada.jpg"))
saida.save("saida.png")
```

## Escolha do modelo

- `u2net` — padrão, uso geral.
- `u2netp` — leve e rápido, qualidade menor.
- `u2net_human_seg` — pessoas.
- `isnet-general-use` — costuma ganhar do u2net em bordas finas.
- `birefnet-general` — a melhor qualidade disponível, e a mais pesada.
- `sam` — segmentação guiada por ponto/caixa.

Passe com `-m`: `rembg i -m isnet-general-use entrada.jpg saida.png`. O modelo é baixado na primeira execução e fica em `~/.u2net`.

## Qualidade

- `alpha matting` (`-a`, com `-ae 15`) melhora muito cabelo e pelo, e custa tempo.
- Salve sempre em **PNG ou WebP**. JPEG não tem canal alpha e devolve fundo preto.
- Fundo uniforme e contraste alto entre objeto e fundo dão o melhor resultado — quando puder controlar a foto, controle.
- Nesta máquina roda em CPU (não há CUDA); em lote grande, prefira `u2netp` ou processe em paralelo por arquivo.

## Armadilhas

- Objeto transparente (vidro, garrafa) e sombras são os casos que o modelo erra; revise manualmente.
- O modo servidor (`rembg s`) não tem autenticação: só exponha em rede local.

Repo: https://github.com/danielgatis/rembg
