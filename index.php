<?php
$base_url = '';
$page_title = 'Início';
require_once __DIR__ . '/includes/functions.php';
require_once __DIR__ . '/includes/header.php';

$products = get_products();
?>

<section class="hero">
  <p class="eyebrow">Produtos Apple 100% originais</p>
  <h1>A linha iPhone.<br>Sem enrolação.</h1>
  <p class="subhead">Nota fiscal, garantia Apple e procedência verificada em cada aparelho que vendemos.</p>
</section>

<?php if (!empty($products)):
  $hero = $products[0];
  $heroColor = $hero['colors'][0]['hex'] ?? '#1c1c1e';
?>
<div class="hero-glyph">
  <div class="phone-glyph pd-glyph-sm" style="--phone-color: <?php echo h($heroColor); ?>;">
    <div class="phone-glyph-body" style="width:150px;height:320px;border-radius:34px;">
      <div class="phone-glyph-screen" style="width:128px;height:296px;border-radius:26px;"></div>
    </div>
  </div>
</div>
<?php endif; ?>

<section class="features">
  <div class="feature">
    <h3>Originais, sempre</h3>
    <p>Todo aparelho é lacrado de fábrica, com IMEI verificável.</p>
  </div>
  <div class="feature">
    <h3>Envio rastreado</h3>
    <p>Do estoque até sua porta, com rastreio em tempo real.</p>
  </div>
  <div class="feature">
    <h3>7 dias para trocar</h3>
    <p>Direito de arrependimento sem burocracia.</p>
  </div>
</section>

<section class="product-section">
  <div class="section-head">
    <h2>Escolha o seu</h2>
    <a href="catalog.php" class="link-accent">Ver linha completa &rarr;</a>
  </div>
  <div class="product-grid">
    <?php if (empty($products)): ?>
      <p class="cart-empty">Nenhum produto cadastrado ainda. Acesse o painel administrativo para adicionar o primeiro.</p>
    <?php else: foreach ($products as $p): ?>
      <?php include __DIR__ . '/includes/product-card.php'; ?>
    <?php endforeach; endif; ?>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
