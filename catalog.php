<?php
$base_url = '';
$page_title = 'Linha iPhone';
require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/header.php';

$products = get_products();
?>
<div class="catalog-page">
  <h1>Linha iPhone</h1>
  <p>Todos os modelos, todos originais.</p>

  <?php if (empty($products)): ?>
    <p class="cart-empty">Nenhum produto cadastrado no momento.</p>
  <?php else: ?>
    <div class="product-grid">
      <?php foreach ($products as $p): ?>
        <?php include __DIR__ . '/includes/product-card.php'; ?>
      <?php endforeach; ?>
    </div>
  <?php endif; ?>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
