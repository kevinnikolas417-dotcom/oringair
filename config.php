<?php
// ============================================================
// CONFIGURAÇÃO — edite estes valores antes de subir para a Hostinger
// ============================================================

// Dados do banco de dados MySQL (crie em hPanel > Bancos de dados > MySQL)
define('DB_HOST', 'localhost');
define('DB_NAME', 'u000000000_origem');   // nome do banco criado no hPanel
define('DB_USER', 'u000000000_origem');   // usuário do banco
define('DB_PASS', 'troque_esta_senha');   // senha do banco

// Senha de acesso ao painel administrativo (/admin)
// Troque por algo forte antes de publicar o site.
define('ADMIN_PASSWORD', 'origem2026');

// ============================================================
// Não é necessário editar nada abaixo desta linha
// ============================================================

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

error_reporting(E_ALL);
ini_set('display_errors', '1'); // mude para '0' quando o site estiver em produção
date_default_timezone_set('America/Sao_Paulo');
