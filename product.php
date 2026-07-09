<?php
$base_url = '';
require_once __DIR__ . '/includes/functions.php';

$slug = $_GET['slug'] ?? '';
$product = $slug ? get_product_by_slug($slug) : null;

$page_title = $product ? $product['name'] : 'Produto';
require_once __DIR__ . '/includes/header.php';

if (!$product): ?>
  <div class="pd-wrap" style="text-align:center; padding-top:80px;">
    <p class="cart-empty">Este produto não está disponível.</p>
    <a href="catalog.php" class="link-accent">Voltar ao catálogo</a>
  </div>
<?php require_once __DIR__ . '/includes/footer.php'; exit; endif; ?>

<div class="pd-wrap">
  <a href="catalog.php" class="pd-back">&larr; Linha iPhone</a>
  <div class="pd-grid">
    <div class="pd-glyph">
      <div class="phone-glyph" id="glyph" style="--phone-color: <?php echo h($product['colors'][0]['hex'] ?? '#1c1c1e'); ?>;">
        <div class="phone-glyph-body"><div class="phone-glyph-screen"></div></div>
      </div>
    </div>

    <div>
      <p class="pd-tag"><?php echo h($product['tag']); ?></p>
      <h1 class="pd-title"><?php echo h($product['name']); ?></h1>
      <p class="pd-price" id="price-display"><?php echo format_brl($product['base_price']); ?></p>

      <form method="post" action="cart.php">
        <input type="hidden" name="action" value="add">
        <input type="hidden" name="product_id" value="<?php echo (int)$product['id']; ?>">
        <input type="hidden" name="product_name" value="<?php echo h($product['name']); ?>">

        <p class="pd-label">Cor</p>
        <div class="color-options">
          <?php foreach ($product['colors'] as $i => $c): ?>
            <label class="color-swatch <?php echo $i === 0 ? 'selected' : ''; ?>" style="background: <?php echo h($c['hex']); ?>;" title="<?php echo h($c['name']); ?>">
              <input type="radio" name="color" value="<?php echo h($c['name']); ?>|<?php echo h($c['hex']); ?>" data-hex="<?php echo h($c['hex']); ?>" <?php echo $i === 0 ? 'checked' : ''; ?>>
            </label>
          <?php endforeach; ?>
        </div>

        <p class="pd-label">Armazenamento</p>
        <div class="storage-options">
          <?php foreach ($product['storages'] as $i => $s): ?>
            <label class="storage-chip <?php echo $i === 0 ? 'selected' : ''; ?>">
              <input type="radio" name="storage" value="<?php echo h($s['gb']); ?>|<?php echo (float)$s['delta']; ?>" data-delta="<?php echo (float)$s['delta']; ?>" <?php echo $i === 0 ? 'checked' : ''; ?>>
              <?php echo h($s['gb']); ?>
            </label>
          <?php endforeach; ?>
        </div>

        <button type="submit" class="btn-primary">Adicionar à sacola</button>
      </form>

      <div class="pd-specs">
        <p class="pd-label">Especificações</p>
        <ul>
          <?php foreach ($product['specs'] as $s): ?>
            <li><?php echo h($s); ?></li>
          <?php endforeach; ?>
        </ul>
      </div>
    </div>
  </div>
</div>

<script>
(function() {
  const basePrice = <?php echo (float)$product['base_price']; ?>;
  const priceEl = document.getElementById('price-display');
  const glyph = document.getElementById('glyph');
  const colorInputs = document.querySelectorAll('input[name="color"]');
  const storageInputs = document.querySelectorAll('input[name="storage"]');

  function formatBRL(v) {
    return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  function updatePrice() {
    let delta = 0;
    storageInputs.forEach(function(i) { if (i.checked) delta = parseFloat(i.dataset.delta || '0'); });
    priceEl.textContent = formatBRL(basePrice + delta);
  }

  colorInputs.forEach(function(input) {
    input.addEventListener('change', function() {
      document.querySelectorAll('.color-swatch').forEach(function(s) { s.classList.remove('selected'); });
      input.closest('.color-swatch').classList.add('selected');
      glyph.style.setProperty('--phone-color', input.dataset.hex);
    });
  });

  storageInputs.forEach(function(input) {
    input.addEventListener('change', function() {
      document.querySelectorAll('.storage-chip').forEach(function(s) { s.classList.remove('selected'); });
      input.closest('.storage-chip').classList.add('selected');
      updatePrice();
    });
  });
})();
</script>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
