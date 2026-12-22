# 3 erros com Supabase (RLS, chaves, consultas)

- **Post:** https://www.instagram.com/p/DeXGIR8B3NV/
- **Autor:** @juliacardoso.dev
- **Publicado em:** 11/10/2026
- **Categoria:** Tech e IA

## Resumo

Não desative RLS, service role nunca no frontend, otimize consultas/índices antes de subir plano

## Links

- (nenhum link explícito no post)

## Legenda original

2️⃣ Chave privilegiada no frontend
A chave pública pode ir pro cliente, com as políticas certas. A service role e as chaves secretas ignoram o RLS e precisam ficar no backend. E colocar a chave no .env não torna ela secreta se ela acabar dentro do bundle que vai pro navegador.
3️⃣ Achar que o banco gerenciado resolve tudo
select * em tudo, consulta repetida e falta de índice pesam no desempenho. Antes de aumentar o plano, olhe as consultas lentas e veja o que sua aplicação realmente precisa carregar.
O Supabase facilita muito o desenvolvimento. Mas as permissões e a forma como você consulta os dados continuam sendo responsabilidade sua.
Você já caiu em algum desses? Me conta nos comentários 👇
Salva pra revisar antes do próximo deploy.
#supabase #postgres #backend #seguranca #desenvolvimentoweb
