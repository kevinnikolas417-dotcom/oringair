# ORIGEM — loja em PHP + MySQL

## O que é isto
Versão em PHP puro (sem frameworks) da loja "ORIGEM", pronta para hospedagem compartilhada como a Hostinger. Usa MySQL para guardar produtos e pedidos de verdade — diferente do protótipo anterior em React, que só guardava tudo na memória do navegador.

## Passo a passo na Hostinger

### 1. Criar o banco de dados
No hPanel: **Bancos de dados > Bancos de dados MySQL**
- Crie um banco (ex: `u123456789_origem`)
- Crie um usuário e senha, e associe ao banco com todas as permissões
- Anote: nome do banco, usuário e senha

### 2. Importar as tabelas
No hPanel: **Bancos de dados > phpMyAdmin**
- Abra o banco que você criou
- Vá em **Importar** e selecione o arquivo `db.sql` (está nesta pasta)
- Isso cria as tabelas `products` e `orders`, já com os 5 modelos de iPhone cadastrados

### 3. Editar as credenciais
Abra o arquivo `config.php` e troque:
```php
define('DB_NAME', 'u000000000_origem');   // pelo nome real do seu banco
define('DB_USER', 'u000000000_origem');   // pelo usuário real
define('DB_PASS', 'troque_esta_senha');   // pela senha real
define('ADMIN_PASSWORD', 'origem2026');   // por uma senha forte, só sua
```

### 4. Enviar os arquivos
No hPanel: **Arquivos > Gerenciador de arquivos**, ou via FTP (FileZilla)
- Envie todo o conteúdo desta pasta para `public_html` (ou para a subpasta do seu domínio)
- Mantenha a estrutura de pastas (`includes/`, `assets/`, `admin/`)

### 5. Testar
- Acesse seu domínio — deve abrir a home da loja
- Acesse `seudominio.com/admin` para entrar no painel administrativo com a senha que você definiu

## Estrutura de arquivos
```
config.php              → credenciais do banco e senha do admin
db.sql                  → script para criar as tabelas e produtos iniciais
index.php               → página inicial
catalog.php             → catálogo completo
product.php             → página de um produto (?slug=iphone-17-pro)
cart.php                → sacola (adicionar, atualizar, remover)
checkout.php            → finalização de compra
order-success.php       → confirmação de pedido
includes/
  functions.php         → toda a lógica (banco, carrinho, produtos)
  header.php / footer.php
  product-card.php
assets/
  style.css             → todo o visual do site
admin/
  login.php / logout.php
  index.php             → lista de produtos
  product-edit.php      → cadastrar/editar produto
  product-delete.php
  orders.php            → lista de pedidos recebidos
```

## O que ainda falta para produção real
- **Pagamento de verdade**: o checkout salva o pedido no banco, mas não cobra ninguém. É preciso integrar um gateway como Mercado Pago, Pagar.me ou Stripe.
- **Senha de admin mais forte**: hoje é uma senha simples comparada em texto. Para múltiplos administradores, vale criar uma tabela `admins` com `password_hash()`/`password_verify()`.
- **HTTPS**: ative o certificado SSL gratuito da Hostinger (hPanel > SSL) antes de publicar — essencial para checkout.
- **Fotos reais dos produtos**: as ilustrações em CSS são só placeholders; troque por fotos reais dos aparelhos que você revende.
- **E-mail de confirmação**: hoje o texto promete um e-mail, mas nenhum é enviado. Dá para usar a função `mail()` do PHP ou um serviço como Brevo/SendGrid.
