# Vazamento por Supabase sem RLS

- **Post:** https://www.instagram.com/p/DfAF9_ZRt-p/
- **Autor:** @rammonfrost
- **Publicado em:** 27/10/2026
- **Categoria:** Tech e IA

## Resumo

Ative Row Level Security, nunca guarde cartão (use Stripe), LGPD: comunicar ANPD em 3 dias úteis

## Links

- (nenhum link explícito no post)

## Legenda original

Você já foi acordado às 3h da manhã pelo cliente avisando que vazaram 67.329 cartões do projeto que você fez, e a primeira coisa que pensou foi "foi hack russo"?
Na maioria das vezes não foi. Foi um bot qualquer encontrando uma tabela do Supabase sem RLS (Row Level Security), que deixa os dados acessíveis a quem tiver a URL do projeto e a chave pública. Nem o Pentágono segura um banco que nunca teve a regra de acesso ligada.
E se são dados de cartão, o problema é ainda maior: número de cartão nunca deveria estar no seu banco. Use um processador de pagamento, como a Stripe, que guarda o cartão por você. Com a LGPD, o prazo para comunicar um incidente à ANPD e aos titulares é de 3 dias úteis a partir do momento em que você toma conhecimento, e fica em dobro para agentes de pequeno porte. Na prática, o primeiro passo é conter o vazamento: ligar o RLS, trocar as chaves e avisar o cliente.
Se você também já ouviu "foi hack russo" quando o culpado era uma configuração esquecida, fica e me segue. Salva esse post pra ligar o RLS antes do próximo deploy.
#vibecoding #supabase #segurancadigital #cibersegurança #devbrasil
