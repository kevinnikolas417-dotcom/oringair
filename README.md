# ORIGEM — versão HTML/CSS/JS (estática, para Netlify)

## O que é isto
Site 100% estático — sem PHP, sem Node, sem banco de dados. Roda direto no Netlify sem nenhuma configuração de build especial.

## Como publicar

### Opção A — Arrastar e soltar (mais simples)
1. No painel do Netlify, vá em **Deploys** e arraste a pasta `origem-html` inteira para a área de upload.
2. Pronto — o site já fica no ar.

### Opção B — Via GitHub (o que você já está usando)
1. Apague todos os arquivos atuais do repositório `oringair`.
2. Use **Add file → Upload files** e arraste **todos os 11 arquivos** deste zip de uma vez (todos soltos, sem pasta — é assim que já estão organizados). Como não há mais nenhuma subpasta, esse passo não tem mais como dar errado.
3. No Netlify, em **Site settings > Build & deploy > Build settings**, deixe:
   - **Build command:** (vazio)
   - **Publish directory:** `.` (a raiz)
4. Como não há build a rodar, o deploy é praticamente instantâneo — e a home vai carregar de verdade, sem 404.

## Estrutura de arquivos
Tudo fica solto na raiz do repositório — **sem nenhuma subpasta** — justamente para evitar o problema de upload de pastas no GitHub.

```
index.html          → página inicial
catalog.html         → catálogo completo
product.html         → página de produto (?id=iphone-17-pro)
cart.html            → sacola
checkout.html        → checkout (envia pedidos via Netlify Forms)
order-success.html   → confirmação
admin.html           → editor de produtos (não aparece em nenhum menu — acesse digitando /admin.html na URL)
style.css            → todo o visual
products.js          → catálogo de produtos (edite este arquivo para adicionar/mudar produtos)
store.js             → carrinho e funções compartilhadas
```

Para acessar o painel administrativo depois de publicado: `seusite.netlify.app/admin.html`

## Como os pedidos chegam até você
O checkout usa o **Netlify Forms** — um recurso nativo do Netlify que recebe envios de formulários sem precisar de backend. Depois do primeiro deploy:
1. No painel do Netlify, vá em **Forms** — o formulário "pedido" vai aparecer automaticamente.
2. Em **Site settings > Forms > Form notifications**, configure para receber um e-mail (ou notificação no Slack) a cada novo pedido.

## Sobre o painel /admin — o que ele faz e o que não faz
Como o site não tem servidor nem banco de dados, **não existe cadastro de produto que apareça na hora para todos os visitantes** — isso só é possível com um backend (como a versão em PHP+MySQL para a Hostinger).

O que o `/admin` faz aqui: deixa você editar os produtos numa interface amigável, e no final gera um arquivo `products.js` atualizado para você baixar. Depois é só:
1. Substituir o arquivo `js/products.js` do seu repositório pelo que foi baixado.
2. Commit + push no GitHub.
3. O Netlify republica sozinho — e aí sim todo mundo vê o catálogo atualizado.

Se um dia vocês quiserem cadastro de produto "em tempo real" (sem precisar editar arquivo e reimplantar toda vez), aí sim vale migrar para a versão com backend (PHP na Hostinger, ou um backend Node.js com banco de dados).

## O que ainda falta para produção real
- **Pagamento de verdade**: os pedidos chegam por e-mail via Netlify Forms, mas ninguém é cobrado automaticamente. É preciso integrar um link de pagamento (Mercado Pago Checkout Pro é o mais simples de plugar sem backend) ou um gateway completo.
- **HTTPS**: o Netlify já ativa automaticamente — nada a fazer aqui.
- **Fotos reais dos produtos**: as ilustrações em CSS são só placeholders.
- **Domínio próprio**: em Site settings > Domain management, você pode apontar seu domínio (ex: origem.com.br) para o site do Netlify.
