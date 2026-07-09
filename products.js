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
  {
    id: "iphone-17e",
    name: "iPhone 17e",
    tag: "O essencial, bem feito",
    basePrice: 5499,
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
  }
];
