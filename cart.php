<?php
$base_url = '';
require_once __DIR__ . '/includes/functions.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $action = $_POST['action'] ?? '';

    if ($action === 'add') {
        $productId = (int)($_POST['product_id'] ?? 0);
        $productName = $_POST['product_name'] ?? '';
        [$colorName, $colorHex] = array_pad(explode('|', $_POST['color'] ?? '|'), 2, '');
        [$storageGb, $storageDelta] = array_pad(explode('|', $_POST['storage'] ?? '|0'), 2, '0');
        $product = get_product_by_id($productId);
        if ($product) {
            $price = (float)$product['base_price'] + (float)$storageDelta;
            cart_add($productId, $productName, $colorName, $colorHex, $storageGb, $price);
        }
    } elseif ($action === 'update') {
        cart_update_qty($_POST['key'] ?? '', (int)($_POST['delta'] ?? 0));
    } elseif ($action === 'remove') {
        cart_remove($_POST['key'] ?? '');
    }

    header('Location: cart.php');
    exit;
}

$page_title = 'Sacola';
require_once __DIR__ . '/includes/header.php';

$items = cart_items();
?>
<div class="cart-page">
  <h1>Sacola</h1>

  <?php if (empty($items)): ?>
    <p class="cart-empty">Sua sacola está vazia.</p>
    <a href="catalog.php" class="link-accent">Ver a linha iPhone &rarr;</a>
  <?php else: ?>
    <?php foreach ($items as $key => $item): ?>
      <div class="cart-row">
        <div class="phone-glyph" style="--phone-color: <?php echo h($item['hex']); ?>;">
          <div class="phone-glyph-body" style="width:44px;height:94px;border-radius:12px;">
            <div class="phone-glyph-screen" style="width:36px;height:86px;border-radius:9px;"></div>
          </div>
        </div>
        <div class="cart-row-info">
          <p class="cart-row-name"><?php echo h($item['name']); ?></p>
          <p class="cart-row-meta"><?php echo h($item['color']); ?> &middot; <?php echo h($item['storage']); ?></p>
          <p class="cart-row-price"><?php echo format_brl($item['price']); ?></p>
          <div class="qty-controls">
            <form method="post" style="display:inline;">
              <input type="hidden" name="action" value="update">
              <input type="hidden" name="key" value="<?php echo h($key); ?>">
              <input type="hidden" name="delta" value="-1">
              <button type="submit">-</button>
            </form>
            <span><?php echo (int)$item['qty']; ?></span>
            <form method="post" style="display:inline;">
              <input type="hidden" name="action" value="update">
              <input type="hidden" name="key" value="<?php echo h($key); ?>">
              <input type="hidden" name="delta" value="1">
              <button type="submit">+</button>
            </form>
            <form method="post" style="display:inline;">
              <input type="hidden" name="action" value="remove">
              <input type="hidden" name="key" value="<?php echo h($key); ?>">
              <button type="submit" class="remove-link">Remover</button>
            </form>
          </div>
        </div>
      </div>
    <?php endforeach; ?>

    <div class="cart-total-row">
      <span>Total</span>
      <span><?php echo format_brl(cart_total()); ?></span>
    </div>

    <a href="checkout.php" class="btn-primary" style="display:block; text-align:center; margin-top:20px; text-decoration:none;">Finalizar compra</a>
  <?php endif; ?>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
