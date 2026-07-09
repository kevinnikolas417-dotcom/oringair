// ============================================================
// CATÁLOGO DE PRODUTOS
// ============================================================
// Este arquivo é a fonte real dos produtos do site. Como é um
// site 100% estático (sem banco de dados), qualquer cliente que
// visitar o site vê exatamente o que estiver aqui.
//
// Para adicionar/editar/remover um produto:
//   1. Edite o array abaixo (ou use /admin para gerar um novo
//      conteúdo pronto para colar aqui).
//   2. Salve o arquivo.
//   3. Suba a alteração para o GitHub (commit + push).
//   4. O Netlify publica a mudança sozinho em ~1 minuto.
// ============================================================

window.ORIGEM_PRODUCTS = [
  // ------------------------------------------------------------
  // iPHONES
  // ------------------------------------------------------------
  {
    id: "iphone-17e",
    name: "iPhone 17e",
    tag: "O essencial, bem feito",
    basePrice: 5499,
    category: "iphone",
    colors: [
      { name: "Preto", hex: "#1c1c1e" },
      { name: "Branco", hex: "#f2f2f4" }
    ],
    storages: [
      { gb: "128GB", delta: 0 },
      { gb: "256GB", delta: 700 }
    ],
    specs: ["Chip A19", "Tela 6.1 polegadas", "Câmera única 48MP", "Face ID"]
  },
  {
    id: "iphone-17",
    name: "iPhone 17",
    tag: "Equilíbrio perfeito",
    basePrice: 7499,
    category: "iphone",
    colors: [
      { name: "Preto", hex: "#2b2b2d" },
      { name: "Branco-gelo", hex: "#f0efe9" },
      { name: "Sálvia", hex: "#a9b79a" },
      { name: "Lavanda", hex: "#c9c0d8" },
      { name: "Azul-névoa", hex: "#a9c0d4" }
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 1400 }
    ],
    specs: ["Chip A19", "Tela 6.3 polegadas ProMotion", "Câmera dupla 48MP", "Botão de Câmera"]
  },
  {
    id: "iphone-air",
    name: "iPhone Air",
    tag: "O mais fino já feito",
    basePrice: 8999,
    category: "iphone",
    colors: [
      { name: "Preto sideral", hex: "#242426" },
      { name: "Branco-nuvem", hex: "#efeeea" },
      { name: "Azul-claro", hex: "#b7cfe0" },
      { name: "Dourado-claro", hex: "#e3d2ae" }
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 1500 },
      { gb: "1TB", delta: 2900 }
    ],
    specs: ["Chip A19 Pro", "Tela 6.5 polegadas ProMotion", "Design ultrafino", "eSIM"]
  },
  {
    id: "iphone-17-pro",
    name: "iPhone 17 Pro",
    tag: "Desempenho de outro nível",
    basePrice: 9999,
    category: "iphone",
    colors: [
      { name: "Laranja Cósmico", hex: "#c4622f" },
      { name: "Prateado", hex: "#d8d8da" },
      { name: "Azul-profundo", hex: "#33455c" }
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 1600 },
      { gb: "1TB", delta: 3100 }
    ],
    specs: ["Chip A19 Pro", "Tela 6.3 polegadas ProMotion", "Câmera tripla 48MP", "Estrutura em titânio"]
  },
  {
    id: "iphone-17-pro-max",
    name: "iPhone 17 Pro Max",
    tag: "O topo da linha",
    basePrice: 11499,
    category: "iphone",
    colors: [
      { name: "Laranja Cósmico", hex: "#c4622f" },
      { name: "Prateado", hex: "#d8d8da" },
      { name: "Azul-profundo", hex: "#33455c" }
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 1700 },
      { gb: "1TB", delta: 3300 },
      { gb: "2TB", delta: 6200 }
    ],
    specs: ["Chip A19 Pro", "Tela 6.9 polegadas ProMotion", "Câmera tripla 48MP", "Bateria de longa duração"]
  },

  // ------------------------------------------------------------
  // MACBOOKS
  // ------------------------------------------------------------
  {
    id: "macbook-air-m3",
    name: "MacBook Air (M3, 13\")",
    tag: "Fino. Leve. Um colosso.",
    basePrice: 12499,
    category: "macbook",
    colors: [
      { name: "Meia-noite", hex: "#2e3641" },
      { name: "Estelar", hex: "#f3e5d8" },
      { name: "Cinza-espacial", hex: "#5d5e62" },
      { name: "Prateado", hex: "#e3e4e5" }
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 2000 },
      { gb: "1TB", delta: 4000 }
    ],
    specs: ["Chip M3 CPU 8-core", "Até 18h de bateria", "Tela Liquid Retina", "Design sem ventoinha"]
  },
  {
    id: "macbook-pro-m3",
    name: "MacBook Pro (M3, 14\")",
    tag: "Mente brilhante. Força bruta.",
    basePrice: 18499,
    category: "macbook",
    colors: [
      { name: "Preto-espacial", hex: "#2c2d30" },
      { name: "Prateado", hex: "#e3e4e5" }
    ],
    storages: [
      { gb: "512GB", delta: 0 },
      { gb: "1TB", delta: 2500 },
      { gb: "2TB", delta: 6500 }
    ],
    specs: ["Chip M3 Pro ou Max", "Tela Liquid Retina XDR", "Portas Thunderbolt 4", "Áudio espacial profissional"]
  },

  // ------------------------------------------------------------
  // IPADS
  // ------------------------------------------------------------
  {
    id: "ipad-air-m2",
    name: "iPad Air (M2)",
    tag: "Leveza pura. Força de gigante.",
    basePrice: 6999,
    category: "ipad",
    colors: [
      { name: "Cinza-espacial", hex: "#5d5e62" },
      { name: "Azul", hex: "#c0cfde" },
      { name: "Roxo", hex: "#d1cadc" },
      { name: "Estelar", hex: "#efeae1" }
    ],
    storages: [
      { gb: "128GB", delta: 0 },
      { gb: "256GB", delta: 1200 },
      { gb: "512GB", delta: 3200 }
    ],
    specs: ["Chip M2 potente", "Tela Liquid Retina 11\"", "Compatível com Apple Pencil Pro", "Câmera frontal horizontal"]
  },
  {
    id: "ipad-pro-m4",
    name: "iPad Pro (M4)",
    tag: "Fininho e poderoso ao extremo.",
    basePrice: 12299,
    category: "ipad",
    colors: [
      { name: "Preto-espacial", hex: "#2c2d30" },
      { name: "Prateado", hex: "#e3e4e5" }
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 2200 },
      { gb: "1TB", delta: 6200 },
      { gb: "2TB", delta: 14200 }
    ],
    specs: ["Chip M4 de última geração", "Tela Ultra Retina XDR (OLED)", "Design ultrafino avançado", "Tecnologia ProMotion 120Hz"]
  }
];

// Função utilitária para retornar os produtos de forma global no site
function getProducts() {
  return window.ORIGEM_PRODUCTS;
}
