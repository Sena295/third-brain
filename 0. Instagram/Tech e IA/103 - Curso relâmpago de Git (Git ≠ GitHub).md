# Curso relâmpago de Git (Git ≠ GitHub)

- **Post:** https://www.instagram.com/p/DeMLyoFvj90/
- **Autor:** @heliofilhou
- **Publicado em:** 07/10/2026
- **Categoria:** Tech e IA

## Resumo

Pasta de trabalho → staging → commit → push; branch, merge, conflito, revert vs reset; git pull antes do push

## Links

- (nenhum link explícito no post)

## Legenda original

Git e GitHub não são a mesma coisa. 🧵
Git é um sistema de controle de versão que roda na sua máquina.
GitHub é um site que hospeda repositórios Git. Só isso.
O modelo mental inteiro cabe numa imagem: uma alteração precisa SUBIR:
📄 Seu diretório de trabalho: você editou um arquivo, nada foi salvo ainda
📦 A staging area: "são exatamente essas as mudanças que eu quero no próximo snapshot"
📚 O repositório: git commit, e vira histórico permanente
☁️ O remoto: git push, e agora existe no disco de outra pessoa também
Todo o resto é só isso:
- branch = uma linha nova que sai de um commit
- merge = essa linha voltando pra principal
- conflito de merge = duas branches mexeram na mesma linha, e o Git não vai chutar
- revert = um commit NOVO que desfaz um antigo (nada é apagado)
- reset = move o ponteiro da sua branch pra trás (poderoso, fácil de usar errado)
O Git tem centenas de comandos. Em 90% do tempo você usa quatro passos:
editar → git add → git commit → git push
E quando estiver trabalhando com outras pessoas: git pull ANTES do push. 🙏
Salva esse post pra próxima vez que um conflito de merge estragar sua tarde e comente GIT que eu te mando um material.
Qual comando ainda te confunde mais? 👇
#git #github #dicasdeprogramação #programação
