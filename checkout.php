<?php
$base_url = '';
require_once __DIR__ . '/includes/functions.php';

$items = cart_items();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && !empty($items)) {
    $nome = trim($_POST['nome'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $cep = trim($_POST['cep'] ?? '');
    $endereco = trim($_POST['endereco'] ?? '');
    $cidade = trim($_POST['cidade'] ?? '');
    $pagamento = $_POST['pagamento'] ?? 'pix';
    $total = cart_total();
    $itemsJson = json_encode(array_values($items), JSON_UNESCAPED_UNICODE);

    $stmt = db()->prepare("INSERT INTO orders (nome, email, cep, endereco, cidade, pagamento, items, total) VALUES (?,?,?,?,?,?,?,?)");
    $stmt->bind_param('sssssssd', $nome, $email, $cep, $endereco, $cidade, $pagamento, $itemsJson, $total);
    $stmt->execute();
    $orderId = db()->insert_id;

    cart_clear();
    header('Location: order-success.php?id=' . $orderId);
    exit;
}

$page_title = 'Finalizar compra';
require_once __DIR__ . '/includes/header.php';
?>

<div class="checkout-page">
  <h1>Finalizar compra</h1>

  <?php if (empty($items)): ?>
    <p class="cart-empty">Sua sacola está vazia. <a href="catalog.php" class="link-accent">Ver produtos</a></p>
  <?php else: ?>
    <form method="post" class="checkout-grid">
      <div>
        <p class="pd-label">Dados de entrega</p>
        <input type="text" name="nome" placeholder="Nome completo" required>
        <input type="email" name="email" placeholder="E-mail" required>
        <input type="text" name="cep" placeholder="CEP" required>
        <input type="text" name="endereco" placeholder="Endereço" required>
        <input type="text" name="cidade" placeholder="Cidade" required>

        <p class="pd-label" style="margin-top:24px;">Pagamento</p>
        <div class="payment-options">
          <label class="payment-chip selected">
            <input type="radio" name="pagamento" value="pix" checked onclick="selectPayment(this)"> Pix
          </label>
          <label class="payment-chip">
            <input type="radio" name="pagamento" value="cartao" onclick="selectPayment(this)"> Cartão
          </label>
          <label class="payment-chip">
            <input type="radio" name="pagamento" value="boleto" onclick="selectPayment(this)"> Boleto
          </label>
        </div>
        <p class="checkout-note">Este site ainda não está conectado a um gateway de pagamento real (ex: Mercado Pago, Pagar.me). O pedido é registrado, mas a cobrança precisa ser configurada à parte.</p>
      </div>

      <div>
        <div class="order-summary">
          <p class="order-summary-title">Resumo do pedido</p>
          <?php foreach ($items as $item): ?>
            <div class="order-summary-row">
              <span><?php echo h($item['name']); ?> (<?php echo h($item['storage']); ?>) x<?php echo (int)$item['qty']; ?></span>
              <span><?php echo format_brl($item['price'] * $item['qty']); ?></span>
            </div>
          <?php endforeach; ?>
          <div class="order-summary-total">
            <span>Total</span>
            <span><?php echo format_brl(cart_total()); ?></span>
          </div>
        </div>
        <button type="submit" class="btn-primary btn-accent" style="margin-top:16px;">Confirmar pedido</button>
      </div>
    </form>
  <?php endif; ?>
</div>

<script>
function selectPayment(input) {
  document.querySelectorAll('.payment-chip').forEach(function(c) { c.classList.remove('selected'); });
  input.closest('.payment-chip').classList.add('selected');
}
</script>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
