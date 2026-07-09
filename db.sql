-- Importe este arquivo em hPanel > phpMyAdmin, dentro do banco que você criar.

CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  name VARCHAR(150) NOT NULL,
  tag VARCHAR(150) DEFAULT '',
  base_price DECIMAL(10,2) NOT NULL DEFAULT 0,
  colors JSON,
  storages JSON,
  specs JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(150),
  email VARCHAR(150),
  cep VARCHAR(20),
  endereco VARCHAR(255),
  cidade VARCHAR(150),
  pagamento VARCHAR(30),
  items JSON,
  total DECIMAL(10,2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO products (slug, name, tag, base_price, colors, storages, specs) VALUES
('iphone-17e', 'iPhone 17e', 'O essencial, bem feito', 5499.00,
 '[{"name":"Preto","hex":"#1c1c1e"},{"name":"Branco","hex":"#f2f2f4"}]',
 '[{"gb":"128GB","delta":0},{"gb":"256GB","delta":700}]',
 '["Chip A19","Tela 6.1 polegadas","Câmera única 48MP","Face ID"]'),

('iphone-17', 'iPhone 17', 'Equilíbrio perfeito', 7499.00,
 '[{"name":"Preto","hex":"#2b2b2d"},{"name":"Branco-gelo","hex":"#f0efe9"},{"name":"Sálvia","hex":"#a9b79a"},{"name":"Lavanda","hex":"#c9c0d8"},{"name":"Azul-névoa","hex":"#a9c0d4"}]',
 '[{"gb":"256GB","delta":0},{"gb":"512GB","delta":1400}]',
 '["Chip A19","Tela 6.3 polegadas ProMotion","Câmera dupla 48MP","Botão de Câmera"]'),

('iphone-air', 'iPhone Air', 'O mais fino já feito', 8999.00,
 '[{"name":"Preto sideral","hex":"#242426"},{"name":"Branco-nuvem","hex":"#efeeea"},{"name":"Azul-claro","hex":"#b7cfe0"},{"name":"Dourado-claro","hex":"#e3d2ae"}]',
 '[{"gb":"256GB","delta":0},{"gb":"512GB","delta":1500},{"gb":"1TB","delta":2900}]',
 '["Chip A19 Pro","Tela 6.5 polegadas ProMotion","Design ultrafino","eSIM"]'),

('iphone-17-pro', 'iPhone 17 Pro', 'Desempenho de outro nível', 9999.00,
 '[{"name":"Laranja Cósmico","hex":"#c4622f"},{"name":"Prateado","hex":"#d8d8da"},{"name":"Azul-profundo","hex":"#33455c"}]',
 '[{"gb":"256GB","delta":0},{"gb":"512GB","delta":1600},{"gb":"1TB","delta":3100}]',
 '["Chip A19 Pro","Tela 6.3 polegadas ProMotion","Câmera tripla 48MP","Estrutura em titânio"]'),

('iphone-17-pro-max', 'iPhone 17 Pro Max', 'O topo da linha', 11499.00,
 '[{"name":"Laranja Cósmico","hex":"#c4622f"},{"name":"Prateado","hex":"#d8d8da"},{"name":"Azul-profundo","hex":"#33455c"}]',
 '[{"gb":"256GB","delta":0},{"gb":"512GB","delta":1700},{"gb":"1TB","delta":3300},{"gb":"2TB","delta":6200}]',
 '["Chip A19 Pro","Tela 6.9 polegadas ProMotion","Câmera tripla 48MP","Bateria de longa duração"]');
