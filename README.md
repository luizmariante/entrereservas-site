# entrereservas.com.br

Site estático do Entre Reservas, publicado pelo GitHub Pages.

- `/` página de divulgação (`index.html` e `pagina.css`, com fontes em `fontes/` e telas em `imagens/`). Durante o teste, o botão principal abre um e-mail para contato@entrereservas.com.br; no lançamento, trocar pelo link da Google Play. "Já participo do teste", no rodapé, leva à versão web de desenvolvimento e deve sair no lançamento.
- As demais páginas usam `estilo.css`.
- Uso do nome Airbnb: só em texto corrido, nunca em títulos, e com o aviso de independência junto ao botão ([diretrizes](https://www.airbnb.com/help/article/3233)).
- `/convite/` avisa que o convite por link não é mais usado (a faxineira entra na equipe pelo código dela, desde 22/12/2026) e leva ao app. Fica para quem abrir um link antigo.
- `/termos/` Termos de uso e `/privacidade/` Política de privacidade, abertos pelo app no cadastro e em Configurações da conta.
- `/excluir-conta/` como excluir a conta, com e sem o app (o Google Play exige esta página). Pedidos por e-mail são atendidos com `select public.excluir_conta_pelo_suporte('e-mail');` no SQL Editor do Supabase.
