import React, { useState, useMemo } from "react";
import { ShoppingBag, X, Plus, Minus, Trash2, Check, ChevronLeft, ChevronRight, ShieldCheck, Truck, RotateCcw, Lock, Pencil, LayoutGrid } from "lucide-react";

const INK = "#161618";
const MUTE = "#6E6E73";
const LINE = "#E5E5E7";
const ACCENT = "#0B6E4F";
const OFFWHITE = "#F5F5F7";
const ADMIN_PASSWORD = "origem2026";

const INITIAL_PRODUCTS = [
  {
    id: "17e",
    name: "iPhone 17e",
    tag: "O essencial, bem feito",
    basePrice: 5499,
    colors: [
      { name: "Preto", hex: "#1c1c1e" },
      { name: "Branco", hex: "#f2f2f4" },
    ],
    storages: [
      { gb: "128GB", delta: 0 },
      { gb: "256GB", delta: 700 },
    ],
    specs: ["Chip A19", "Tela 6.1\"", "Câmera única 48MP", "Face ID"],
  },
  {
    id: "17",
    name: "iPhone 17",
    tag: "Equilíbrio perfeito",
    basePrice: 7499,
    colors: [
      { name: "Preto", hex: "#2b2b2d" },
      { name: "Branco-gelo", hex: "#f0efe9" },
      { name: "Sálvia", hex: "#a9b79a" },
      { name: "Lavanda", hex: "#c9c0d8" },
      { name: "Azul-névoa", hex: "#a9c0d4" },
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 1400 },
    ],
    specs: ["Chip A19", "Tela 6.3\" ProMotion", "Câmera dupla 48MP", "Botão de Câmera"],
  },
  {
    id: "air",
    name: "iPhone Air",
    tag: "O mais fino já feito",
    basePrice: 8999,
    colors: [
      { name: "Preto sideral", hex: "#242426" },
      { name: "Branco-nuvem", hex: "#efeeea" },
      { name: "Azul-claro", hex: "#b7cfe0" },
      { name: "Dourado-claro", hex: "#e3d2ae" },
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 1500 },
      { gb: "1TB", delta: 2900 },
    ],
    specs: ["Chip A19 Pro", "Tela 6.5\" ProMotion", "Design ultrafino", "eSIM"],
  },
  {
    id: "17pro",
    name: "iPhone 17 Pro",
    tag: "Desempenho de outro nível",
    basePrice: 9999,
    colors: [
      { name: "Laranja Cósmico", hex: "#c4622f" },
      { name: "Prateado", hex: "#d8d8da" },
      { name: "Azul-profundo", hex: "#33455c" },
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 1600 },
      { gb: "1TB", delta: 3100 },
    ],
    specs: ["Chip A19 Pro", "Tela 6.3\" ProMotion", "Câmera tripla 48MP", "Estrutura em titânio"],
  },
  {
    id: "17promax",
    name: "iPhone 17 Pro Max",
    tag: "O topo da linha",
    basePrice: 11499,
    colors: [
      { name: "Laranja Cósmico", hex: "#c4622f" },
      { name: "Prateado", hex: "#d8d8da" },
      { name: "Azul-profundo", hex: "#33455c" },
    ],
    storages: [
      { gb: "256GB", delta: 0 },
      { gb: "512GB", delta: 1700 },
      { gb: "1TB", delta: 3300 },
      { gb: "2TB", delta: 6200 },
    ],
    specs: ["Chip A19 Pro", "Tela 6.9\" ProMotion", "Câmera tripla 48MP", "Bateria de longa duração"],
  },
];

function formatBRL(v) {
  return (Number(v) || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function slugify(name) {
  return (
    name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") || "produto"
  );
}

function PhoneGlyph({ color, size = 220 }) {
  const w = size * 0.46;
  const h = size;
  return (
    <svg width={w} height={h} viewBox="0 0 92 200" fill="none">
      <rect x="2" y="2" width="88" height="196" rx="26" fill={color} stroke="#00000022" strokeWidth="1" />
      <rect x="8" y="8" width="76" height="184" rx="20" fill="#0a0a0c" opacity="0.88" />
      <rect x="34" y="14" width="24" height="7" rx="3.5" fill="#000" opacity="0.5" />
      <g opacity="0.5">
        <circle cx="24" cy="34" r="7" fill={color} />
        <circle cx="24" cy="52" r="7" fill={color} />
        <circle cx="24" cy="70" r="4.5" fill={color} />
      </g>
    </svg>
  );
}

function TopBar({ cartCount, onCart, onNav, view }) {
  return (
    <div style={{ position: "sticky", top: 0, zIndex: 30, background: "rgba(255,255,255,0.86)", backdropFilter: "blur(10px)", borderBottom: `1px solid ${LINE}` }}>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 24px", height: 56, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div onClick={() => onNav("home")} style={{ cursor: "pointer", fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 19, letterSpacing: "-0.02em", color: INK }}>
          ORIGEM
        </div>
        <div style={{ display: "flex", gap: 28, fontSize: 13, color: MUTE, alignItems: "center" }}>
          <span onClick={() => onNav("catalog")} style={{ cursor: "pointer", color: view === "catalog" ? INK : MUTE }}>iPhone</span>
          <span style={{ cursor: "default" }}>Suporte</span>
          <span onClick={() => onNav("admin")} style={{ cursor: "pointer", color: view === "admin" ? INK : MUTE, display: "flex", alignItems: "center", gap: 4 }}>
            <Lock size={12} /> Admin
          </span>
        </div>
        <div onClick={onCart} style={{ cursor: "pointer", position: "relative", display: "flex", alignItems: "center" }}>
          <ShoppingBag size={19} color={INK} strokeWidth={1.6} />
          {cartCount > 0 && (
            <span style={{ position: "absolute", top: -8, right: -9, background: ACCENT, color: "#fff", fontSize: 10, fontWeight: 700, borderRadius: 20, width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {cartCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function Home({ products, onNav }) {
  return (
    <div>
      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "72px 24px 0" }}>
        <div style={{ textAlign: "center" }}>
          <p style={{ fontSize: 13, letterSpacing: "0.08em", color: ACCENT, fontWeight: 700, textTransform: "uppercase", marginBottom: 12 }}>
            Produtos Apple 100% originais
          </p>
          <h1 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: "clamp(36px,6vw,64px)", letterSpacing: "-0.03em", color: INK, margin: "0 0 14px", lineHeight: 1.03 }}>
            A linha iPhone.<br />Sem enrolação.
          </h1>
          <p style={{ fontSize: 18, color: MUTE, maxWidth: 480, margin: "0 auto 36px", lineHeight: 1.5 }}>
            Nota fiscal, garantia Apple e procedência verificada em cada aparelho que vendemos.
          </p>
        </div>
        <div style={{ display: "flex", justifyContent: "center", padding: "0 0 40px" }}>
          <PhoneGlyph color={products[0]?.colors[0]?.hex || "#1c1c1e"} size={320} />
        </div>
      </div>

      <div style={{ background: OFFWHITE, borderTop: `1px solid ${LINE}`, borderBottom: `1px solid ${LINE}` }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 24px", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {[
            { icon: ShieldCheck, t: "Originais, sempre", d: "Todo aparelho é lacrado de fábrica, com IMEI verificável." },
            { icon: Truck, t: "Envio rastreado", d: "Do estoque até sua porta, com rastreio em tempo real." },
            { icon: RotateCcw, t: "7 dias para trocar", d: "Direito de arrependimento sem burocracia." },
          ].map((f, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <f.icon size={22} color={INK} strokeWidth={1.5} style={{ marginBottom: 10 }} />
              <p style={{ fontWeight: 700, fontSize: 15, color: INK, margin: "0 0 4px" }}>{f.t}</p>
              <p style={{ fontSize: 13, color: MUTE, margin: 0, lineHeight: 1.5 }}>{f.d}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1120, margin: "0 auto", padding: "56px 24px 80px" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 24 }}>
          <h2 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 26, color: INK, letterSpacing: "-0.02em", margin: 0 }}>
            Escolha o seu
          </h2>
          <span onClick={() => onNav("catalog")} style={{ cursor: "pointer", fontSize: 13, color: ACCENT, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
            Ver linha completa <ChevronRight size={14} />
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onNav={onNav} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product, onNav }) {
  return (
    <div
      onClick={() => onNav("product", product.id)}
      style={{ border: `1px solid ${LINE}`, borderRadius: 18, padding: "28px 20px", cursor: "pointer", background: "#fff", transition: "border-color .15s", textAlign: "center" }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = INK)}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = LINE)}
    >
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
        <PhoneGlyph color={product.colors[0]?.hex || "#1c1c1e"} size={150} />
      </div>
      <p style={{ fontWeight: 700, fontSize: 15, color: INK, margin: "0 0 2px" }}>{product.name}</p>
      <p style={{ fontSize: 12, color: MUTE, margin: "0 0 10px" }}>{product.tag}</p>
      <p style={{ fontSize: 13, color: INK, margin: 0 }}>A partir de <b>{formatBRL(product.basePrice)}</b></p>
    </div>
  );
}

function Catalog({ products, onNav }) {
  return (
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 24px 80px" }}>
      <h1 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 34, color: INK, letterSpacing: "-0.02em", margin: "0 0 6px" }}>
        Linha iPhone
      </h1>
      <p style={{ fontSize: 15, color: MUTE, margin: "0 0 36px" }}>Todos os modelos, todos originais.</p>
      {products.length === 0 ? (
        <p style={{ color: MUTE, fontSize: 14 }}>Nenhum produto cadastrado no momento.</p>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} onNav={onNav} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProductDetail({ products, productId, onNav, addToCart }) {
  const product = products.find((p) => p.id === productId) || products[0];
  const [colorIdx, setColorIdx] = useState(0);
  const [storageIdx, setStorageIdx] = useState(0);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div style={{ maxWidth: 600, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
        <p style={{ color: MUTE }}>Este produto não está mais disponível.</p>
        <span onClick={() => onNav("catalog")} style={{ cursor: "pointer", color: ACCENT, fontWeight: 600, fontSize: 13 }}>Voltar ao catálogo</span>
      </div>
    );
  }

  const price = product.basePrice + (product.storages[storageIdx]?.delta || 0);

  const handleAdd = () => {
    addToCart({
      id: `${product.id}-${product.colors[colorIdx]?.name}-${product.storages[storageIdx]?.gb}`,
      productId: product.id,
      name: product.name,
      color: product.colors[colorIdx]?.name,
      hex: product.colors[colorIdx]?.hex,
      storage: product.storages[storageIdx]?.gb,
      price,
      qty: 1,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "32px 24px 80px" }}>
      <span onClick={() => onNav("catalog")} style={{ cursor: "pointer", fontSize: 13, color: MUTE, display: "inline-flex", alignItems: "center", gap: 4, marginBottom: 24 }}>
        <ChevronLeft size={14} /> Linha iPhone
      </span>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
        <div style={{ display: "flex", justifyContent: "center", position: "sticky", top: 90, background: OFFWHITE, borderRadius: 24, padding: "60px 0" }}>
          <PhoneGlyph color={product.colors[colorIdx]?.hex || "#1c1c1e"} size={340} />
        </div>
        <div>
          <p style={{ fontSize: 13, color: ACCENT, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 6px" }}>{product.tag}</p>
          <h1 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 38, color: INK, letterSpacing: "-0.02em", margin: "0 0 10px" }}>{product.name}</h1>
          <p style={{ fontSize: 20, color: INK, margin: "0 0 28px" }}>{formatBRL(price)}</p>

          <p style={{ fontSize: 13, fontWeight: 700, color: INK, margin: "0 0 10px" }}>Cor — {product.colors[colorIdx]?.name}</p>
          <div style={{ display: "flex", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
            {product.colors.map((c, i) => (
              <div
                key={c.name}
                onClick={() => setColorIdx(i)}
                title={c.name}
                style={{
                  width: 30, height: 30, borderRadius: "50%", background: c.hex, cursor: "pointer",
                  border: i === colorIdx ? `2px solid ${INK}` : `1px solid ${LINE}`,
                  boxShadow: i === colorIdx ? "0 0 0 1px " + INK : "none",
                }}
              />
            ))}
          </div>

          <p style={{ fontSize: 13, fontWeight: 700, color: INK, margin: "0 0 10px" }}>Armazenamento</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 32, flexWrap: "wrap" }}>
            {product.storages.map((s, i) => (
              <div
                key={s.gb}
                onClick={() => setStorageIdx(i)}
                style={{
                  padding: "10px 16px", borderRadius: 12, cursor: "pointer", fontSize: 13,
                  border: i === storageIdx ? `2px solid ${INK}` : `1px solid ${LINE}`,
                  color: INK, fontWeight: i === storageIdx ? 700 : 400, background: "#fff",
                }}
              >
                {s.gb}
              </div>
            ))}
          </div>

          <button
            onClick={handleAdd}
            style={{
              width: "100%", padding: "15px 0", borderRadius: 14, border: "none", cursor: "pointer",
              background: added ? ACCENT : INK, color: "#fff", fontSize: 15, fontWeight: 700,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background .15s",
            }}
          >
            {added ? (<><Check size={16} /> Adicionado à sacola</>) : "Adicionar à sacola"}
          </button>

          <div style={{ marginTop: 32, paddingTop: 24, borderTop: `1px solid ${LINE}` }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: INK, margin: "0 0 10px" }}>Especificações</p>
            <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
              {product.specs.map((s) => (
                <li key={s} style={{ fontSize: 13, color: MUTE, padding: "6px 0", borderBottom: `1px solid ${LINE}` }}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ open, onClose, cart, updateQty, removeItem, onCheckout }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 50, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
      <div style={{ position: "relative", width: 400, maxWidth: "92vw", height: "100%", background: "#fff", padding: 24, display: "flex", flexDirection: "column", boxShadow: "-8px 0 24px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h2 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 19, margin: 0, color: INK }}>Sacola</h2>
          <X size={20} style={{ cursor: "pointer" }} onClick={onClose} />
        </div>
        {cart.length === 0 ? (
          <p style={{ color: MUTE, fontSize: 14 }}>Sua sacola está vazia.</p>
        ) : (
          <div style={{ flex: 1, overflowY: "auto" }}>
            {cart.map((item) => (
              <div key={item.id} style={{ display: "flex", gap: 12, padding: "16px 0", borderBottom: `1px solid ${LINE}` }}>
                <PhoneGlyph color={item.hex} size={70} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: INK, margin: "0 0 2px" }}>{item.name}</p>
                  <p style={{ fontSize: 12, color: MUTE, margin: "0 0 8px" }}>{item.color} · {item.storage}</p>
                  <p style={{ fontSize: 13, color: INK, margin: "0 0 8px" }}>{formatBRL(item.price)}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <Minus size={13} style={{ cursor: "pointer" }} onClick={() => updateQty(item.id, -1)} />
                    <span style={{ fontSize: 13 }}>{item.qty}</span>
                    <Plus size={13} style={{ cursor: "pointer" }} onClick={() => updateQty(item.id, 1)} />
                    <Trash2 size={13} style={{ cursor: "pointer", marginLeft: 8, color: MUTE }} onClick={() => removeItem(item.id)} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        {cart.length > 0 && (
          <div style={{ paddingTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontSize: 14, color: MUTE }}>Total</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: INK }}>{formatBRL(total)}</span>
            </div>
            <button onClick={onCheckout} style={{ width: "100%", padding: "14px 0", borderRadius: 14, border: "none", background: INK, color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
              Finalizar compra
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Checkout({ cart, onNav, onConfirm }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const [form, setForm] = useState({ nome: "", email: "", cep: "", endereco: "", cidade: "", pagamento: "pix" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px 80px" }}>
      <h1 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 28, color: INK, margin: "0 0 32px" }}>Finalizar compra</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 48 }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 700, color: INK, margin: "0 0 12px" }}>Dados de entrega</p>
          {[
            ["nome", "Nome completo"],
            ["email", "E-mail"],
            ["cep", "CEP"],
            ["endereco", "Endereço"],
            ["cidade", "Cidade"],
          ].map(([k, label]) => (
            <input
              key={k}
              placeholder={label}
              value={form[k]}
              onChange={set(k)}
              style={{ width: "100%", padding: "12px 14px", marginBottom: 10, borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 14, boxSizing: "border-box" }}
            />
          ))}
          <p style={{ fontSize: 13, fontWeight: 700, color: INK, margin: "24px 0 12px" }}>Pagamento</p>
          <div style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            {["pix", "cartao", "boleto"].map((m) => (
              <div
                key={m}
                onClick={() => setForm({ ...form, pagamento: m })}
                style={{
                  padding: "10px 16px", borderRadius: 10, cursor: "pointer", fontSize: 13, textTransform: "capitalize",
                  border: form.pagamento === m ? `2px solid ${INK}` : `1px solid ${LINE}`, fontWeight: form.pagamento === m ? 700 : 400,
                }}
              >
                {m === "cartao" ? "Cartão" : m}
              </div>
            ))}
          </div>
          <p style={{ fontSize: 12, color: MUTE, marginTop: 16, lineHeight: 1.6 }}>
            Este é um protótipo de demonstração — a cobrança real ainda não está conectada a um gateway de pagamento.
          </p>
        </div>
        <div>
          <div style={{ border: `1px solid ${LINE}`, borderRadius: 16, padding: 20 }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: INK, margin: "0 0 14px" }}>Resumo do pedido</p>
            {cart.map((item) => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: MUTE, padding: "8px 0", borderBottom: `1px solid ${LINE}` }}>
                <span>{item.name} ({item.storage}) x{item.qty}</span>
                <span style={{ color: INK }}>{formatBRL(item.price * item.qty)}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 14, fontSize: 15, fontWeight: 700, color: INK }}>
              <span>Total</span>
              <span>{formatBRL(total)}</span>
            </div>
          </div>
          <button
            onClick={() => onConfirm(form)}
            disabled={cart.length === 0}
            style={{ width: "100%", marginTop: 16, padding: "14px 0", borderRadius: 14, border: "none", background: cart.length ? ACCENT : LINE, color: "#fff", fontWeight: 700, fontSize: 14, cursor: cart.length ? "pointer" : "default" }}
          >
            Confirmar pedido
          </button>
        </div>
      </div>
    </div>
  );
}

function Success({ onNav }) {
  return (
    <div style={{ maxWidth: 500, margin: "0 auto", padding: "100px 24px", textAlign: "center" }}>
      <div style={{ width: 56, height: 56, borderRadius: "50%", background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
        <Check size={26} color="#fff" />
      </div>
      <h1 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 26, color: INK, margin: "0 0 10px" }}>Pedido confirmado</h1>
      <p style={{ fontSize: 14, color: MUTE, marginBottom: 32, lineHeight: 1.6 }}>
        Você vai receber um e-mail com os detalhes de rastreio assim que o pedido for despachado.
      </p>
      <button onClick={() => onNav("home")} style={{ padding: "12px 28px", borderRadius: 12, border: "none", background: INK, color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
        Voltar à loja
      </button>
    </div>
  );
}

function AdminLogin({ onLogin }) {
  const [pw, setPw] = useState("");
  const [error, setError] = useState(false);

  const submit = () => {
    if (pw === ADMIN_PASSWORD) {
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <div style={{ maxWidth: 380, margin: "0 auto", padding: "100px 24px" }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: OFFWHITE, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
        <Lock size={18} color={INK} />
      </div>
      <h1 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 22, color: INK, margin: "0 0 6px" }}>Área administrativa</h1>
      <p style={{ fontSize: 13, color: MUTE, margin: "0 0 24px" }}>Acesso restrito para cadastro de produtos.</p>
      <input
        type="password"
        placeholder="Senha de administrador"
        value={pw}
        onChange={(e) => { setPw(e.target.value); setError(false); }}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        style={{ width: "100%", padding: "12px 14px", borderRadius: 10, border: `1px solid ${error ? "#c0392b" : LINE}`, fontSize: 14, boxSizing: "border-box", marginBottom: 8 }}
      />
      {error && <p style={{ fontSize: 12, color: "#c0392b", margin: "0 0 12px" }}>Senha incorreta.</p>}
      <button onClick={submit} style={{ width: "100%", padding: "13px 0", borderRadius: 12, border: "none", background: INK, color: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", marginTop: 8 }}>
        Entrar
      </button>
      <p style={{ fontSize: 11, color: MUTE, marginTop: 20, lineHeight: 1.6 }}>
        Senha de demonstração deste protótipo: <code>{ADMIN_PASSWORD}</code>. Em produção, troque por autenticação real no backend — uma senha fixa no código não protege nada de verdade.
      </p>
    </div>
  );
}

const emptyProduct = () => ({
  id: "",
  name: "",
  tag: "",
  basePrice: "",
  colors: [{ name: "", hex: "#1c1c1e" }],
  storages: [{ gb: "", delta: 0 }],
  specs: [""],
});

const inputStyle = { width: "100%", padding: "11px 13px", borderRadius: 9, border: `1px solid ${LINE}`, fontSize: 13, boxSizing: "border-box", marginBottom: 10 };
const labelStyle = { fontSize: 12, fontWeight: 700, color: INK, textTransform: "uppercase", letterSpacing: "0.04em", margin: "16px 0 8px" };
const addLinkStyle = { display: "inline-flex", alignItems: "center", gap: 4, fontSize: 12, color: ACCENT, fontWeight: 600, cursor: "pointer", marginTop: 2 };

function ProductForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(initial || emptyProduct());

  const updateField = (k, v) => setForm({ ...form, [k]: v });

  const updateListItem = (listKey, idx, key, value) => {
    const list = [...form[listKey]];
    list[idx] = { ...list[idx], [key]: value };
    setForm({ ...form, [listKey]: list });
  };

  const updateSpec = (idx, value) => {
    const specs = [...form.specs];
    specs[idx] = value;
    setForm({ ...form, specs });
  };

  const addListItem = (listKey, blank) => setForm({ ...form, [listKey]: [...form[listKey], blank] });
  const removeListItem = (listKey, idx) => setForm({ ...form, [listKey]: form[listKey].filter((_, i) => i !== idx) });

  const save = () => {
    if (!form.name.trim()) return;
    const id = form.id || slugify(form.name);
    onSave({
      ...form,
      id,
      basePrice: Number(form.basePrice) || 0,
      colors: form.colors.filter((c) => c.name.trim()),
      storages: form.storages.filter((s) => s.gb.trim()).map((s) => ({ gb: s.gb, delta: Number(s.delta) || 0 })),
      specs: form.specs.filter((s) => s.trim()),
    });
  };

  return (
    <div style={{ border: `1px solid ${LINE}`, borderRadius: 16, padding: 24, marginBottom: 32 }}>
      <p style={{ fontSize: 15, fontWeight: 700, color: INK, margin: "0 0 18px" }}>{initial ? "Editar produto" : "Novo produto"}</p>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 10, marginBottom: 10 }}>
        <input placeholder="Nome (ex: iPhone 18 Pro)" value={form.name} onChange={(e) => updateField("name", e.target.value)} style={inputStyle} />
        <input placeholder="Preço base (R$)" type="number" value={form.basePrice} onChange={(e) => updateField("basePrice", e.target.value)} style={inputStyle} />
      </div>
      <input placeholder="Frase curta (ex: O topo da linha)" value={form.tag} onChange={(e) => updateField("tag", e.target.value)} style={{ ...inputStyle, marginBottom: 18 }} />

      <p style={labelStyle}>Cores</p>
      {form.colors.map((c, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center" }}>
          <input placeholder="Nome da cor" value={c.name} onChange={(e) => updateListItem("colors", i, "name", e.target.value)} style={{ ...inputStyle, flex: 1, marginBottom: 0 }} />
          <input type="color" value={c.hex} onChange={(e) => updateListItem("colors", i, "hex", e.target.value)} style={{ width: 40, height: 36, border: `1px solid ${LINE}`, borderRadius: 8, padding: 2, cursor: "pointer" }} />
          <Trash2 size={15} style={{ cursor: "pointer", color: MUTE }} onClick={() => removeListItem("colors", i)} />
        </div>
      ))}
      <span onClick={() => addListItem("colors", { name: "", hex: "#1c1c1e" })} style={addLinkStyle}><Plus size={12} /> Adicionar cor</span>

      <p style={labelStyle}>Armazenamento</p>
      {form.storages.map((s, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center" }}>
          <input placeholder="Capacidade (ex: 256GB)" value={s.gb} onChange={(e) => updateListItem("storages", i, "gb", e.target.value)} style={{ ...inputStyle, flex: 1, marginBottom: 0 }} />
          <input placeholder="Acréscimo R$" type="number" value={s.delta} onChange={(e) => updateListItem("storages", i, "delta", e.target.value)} style={{ ...inputStyle, width: 130, marginBottom: 0 }} />
          <Trash2 size={15} style={{ cursor: "pointer", color: MUTE }} onClick={() => removeListItem("storages", i)} />
        </div>
      ))}
      <span onClick={() => addListItem("storages", { gb: "", delta: 0 })} style={addLinkStyle}><Plus size={12} /> Adicionar opção</span>

      <p style={labelStyle}>Especificações</p>
      {form.specs.map((s, i) => (
        <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center" }}>
          <input placeholder="Ex: Chip A19 Pro" value={s} onChange={(e) => updateSpec(i, e.target.value)} style={{ ...inputStyle, flex: 1, marginBottom: 0 }} />
          <Trash2 size={15} style={{ cursor: "pointer", color: MUTE }} onClick={() => removeListItem("specs", i)} />
        </div>
      ))}
      <span onClick={() => addListItem("specs", "")} style={addLinkStyle}><Plus size={12} /> Adicionar especificação</span>

      <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
        <button onClick={save} style={{ padding: "11px 20px", borderRadius: 10, border: "none", background: INK, color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
          Salvar produto
        </button>
        <button onClick={onCancel} style={{ padding: "11px 20px", borderRadius: 10, border: `1px solid ${LINE}`, background: "#fff", color: INK, fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
          Cancelar
        </button>
      </div>
    </div>
  );
}

function AdminPanel({ products, onSaveProduct, onDeleteProduct }) {
  const [editingId, setEditingId] = useState(undefined);
  const [showForm, setShowForm] = useState(false);

  const editing = editingId !== undefined ? products.find((p) => p.id === editingId) : null;

  const startNew = () => { setEditingId(undefined); setShowForm(true); };
  const startEdit = (id) => { setEditingId(id); setShowForm(true); };

  const handleSave = (data) => {
    onSaveProduct(data, editingId);
    setShowForm(false);
    setEditingId(undefined);
  };

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px 80px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
        <h1 style={{ fontFamily: "Manrope, sans-serif", fontWeight: 800, fontSize: 26, color: INK, margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
          <LayoutGrid size={20} /> Produtos
        </h1>
        {!showForm && (
          <button onClick={startNew} style={{ padding: "10px 18px", borderRadius: 10, border: "none", background: ACCENT, color: "#fff", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            <Plus size={14} /> Novo produto
          </button>
        )}
      </div>
      <p style={{ fontSize: 12, color: MUTE, marginBottom: 28, lineHeight: 1.6 }}>
        As alterações valem para esta sessão do protótipo. Para manter os produtos salvos entre acessos e usuários, é preciso conectar um banco de dados no backend.
      </p>

      {showForm && (
        <ProductForm
          initial={editing}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditingId(undefined); }}
        />
      )}

      {products.length === 0 ? (
        <p style={{ color: MUTE, fontSize: 14 }}>Nenhum produto cadastrado.</p>
      ) : (
        <div>
          {products.map((p) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 0", borderBottom: `1px solid ${LINE}` }}>
              <PhoneGlyph color={p.colors[0]?.hex || "#1c1c1e"} size={54} />
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 700, color: INK, margin: "0 0 2px" }}>{p.name}</p>
                <p style={{ fontSize: 12, color: MUTE, margin: 0 }}>{p.tag} · {formatBRL(p.basePrice)} · {p.colors.length} cores · {p.storages.length} versões</p>
              </div>
              <Pencil size={15} style={{ cursor: "pointer", color: INK }} onClick={() => startEdit(p.id)} />
              <Trash2 size={15} style={{ cursor: "pointer", color: MUTE }} onClick={() => onDeleteProduct(p.id)} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [view, setView] = useState("home");
  const [productId, setProductId] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [adminAuthed, setAdminAuthed] = useState(false);

  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.qty, 0), [cart]);

  const onNav = (v, id) => {
    setView(v);
    if (id) setProductId(id);
    setCartOpen(false);
    window.scrollTo?.(0, 0);
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found) return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p));
      return [...prev, item];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) => prev.map((p) => (p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p)));
  };

  const removeItem = (id) => setCart((prev) => prev.filter((p) => p.id !== id));

  const onConfirm = () => {
    setCart([]);
    onNav("success");
  };

  const saveProduct = (data, editingId) => {
    setProducts((prev) => {
      if (editingId) return prev.map((p) => (p.id === editingId ? data : p));
      if (prev.some((p) => p.id === data.id)) return prev.map((p) => (p.id === data.id ? data : p));
      return [...prev, data];
    });
  };

  const deleteProduct = (id) => setProducts((prev) => prev.filter((p) => p.id !== id));

  return (
    <div style={{ fontFamily: "Inter, -apple-system, sans-serif", background: "#fff", minHeight: "100%" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@700;800&display=swap');`}</style>
      <TopBar cartCount={cartCount} onCart={() => setCartOpen(true)} onNav={onNav} view={view} />
      {view === "home" && <Home products={products} onNav={onNav} />}
      {view === "catalog" && <Catalog products={products} onNav={onNav} />}
      {view === "product" && <ProductDetail products={products} productId={productId} onNav={onNav} addToCart={addToCart} />}
      {view === "checkout" && <Checkout cart={cart} onNav={onNav} onConfirm={onConfirm} />}
      {view === "success" && <Success onNav={onNav} />}
      {view === "admin" &&
        (adminAuthed ? (
          <AdminPanel products={products} onSaveProduct={saveProduct} onDeleteProduct={deleteProduct} />
        ) : (
          <AdminLogin onLogin={() => setAdminAuthed(true)} />
        ))}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        updateQty={updateQty}
        removeItem={removeItem}
        onCheckout={() => onNav("checkout")}
      />
      <div style={{ borderTop: `1px solid ${LINE}`, marginTop: 40 }}>
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "32px 24px", fontSize: 12, color: MUTE, display: "flex", justifyContent: "space-between" }}>
          <span>© 2026 ORIGEM. Revenda autorizada de produtos originais.</span>
          <span>Não afiliada à Apple Inc.</span>
        </div>
      </div>
    </div>
  );
}
