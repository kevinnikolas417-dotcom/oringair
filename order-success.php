<?php
$base_url = '';
$page_title = 'Pedido confirmado';
require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/header.php';

$orderId = (int)($_GET['id'] ?? 0);
?>
<div class="success-page">
  <div class="success-check">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><path d="M4 12l5 5L20 6"/></svg>
  </div>
  <h1>Pedido confirmado</h1>
  <p>
    <?php if ($orderId): ?>Número do pedido: <b>#<?php echo $orderId; ?></b>.<br><?php endif; ?>
    Você vai receber um e-mail com os detalhes de rastreio assim que o pedido for despachado.
  </p>
  <a href="index.php" class="btn-secondary">Voltar à loja</a>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
