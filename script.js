// script.js
(() => {
  "use strict";

  const WHATSAPP = "527208093967";
  const MAX_QTY = 20;

  const ITEMS = [
    { id: "chica",    nombre: "Cubeta Chica (50 bolas)",          detalle: "50 bolas",                precio: 150 },
    { id: "grande",   nombre: "Cubeta Grande (100 bolas)",        detalle: "100 bolas",               precio: 150 },
    { id: "pasto50",  nombre: "Área de pasto (50 bolas)",         detalle: "50 bolas en pasto",       precio: 100 },
    { id: "pasto100", nombre: "Área de pasto (100 bolas)",        detalle: "100 bolas en pasto",      precio: 200 },
    { id: "premium",  nombre: "Bolas premium (100 bolas)",        detalle: "100 bolas nivel pro",     precio: 250 },
    { id: "bastones", nombre: "Renta de bastones",                detalle: "Por bastón",              precio: 35 }
  ];

  const money = (n) => "$" + n.toLocaleString("es-MX");
  const qty = Object.fromEntries(ITEMS.map((i) => [i.id, 0]));

  const rowsEl = document.getElementById("calc-rows");
  const totalEl = document.getElementById("total");
  const listEl = document.getElementById("summary-list");
  const waBtn = document.getElementById("whatsapp-btn");

  // Construye las filas de la calculadora
  ITEMS.forEach((item) => {
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML =
      `<div class="row__info"><strong>${item.nombre}</strong><small>${item.detalle} · ${money(item.precio)}</small></div>` +
      `<div class="stepper" data-item="${item.id}">` +
      `<button type="button" class="stepper__btn" data-action="minus" aria-label="Quitar ${item.nombre}">−</button>` +
      `<output id="qty-${item.id}" aria-live="polite">0</output>` +
      `<button type="button" class="stepper__btn" data-action="plus" aria-label="Agregar ${item.nombre}">+</button>` +
      `</div>`;
    rowsEl.appendChild(row);
  });

  function buildOrder() {
    const lines = [];
    let total = 0;
    ITEMS.forEach((item) => {
      const n = qty[item.id];
      if (n > 0) {
        const sub = n * item.precio;
        total += sub;
        lines.push({ text: `${n} × ${item.nombre}`, sub });
      }
    });
    return { lines, total };
  }

  function render() {
    const { lines, total } = buildOrder();

    ITEMS.forEach((item) => {
      document.getElementById(`qty-${item.id}`).textContent = qty[item.id];
    });

    listEl.innerHTML = "";
    if (lines.length === 0) {
      const li = document.createElement("li");
      li.className = "muted";
      li.textContent = "Aún no eliges nada.";
      listEl.appendChild(li);
    } else {
      lines.forEach((l) => {
        const li = document.createElement("li");
        const a = document.createElement("span");
        const b = document.createElement("strong");
        a.textContent = l.text;
        b.textContent = money(l.sub);
        li.append(a, b);
        listEl.appendChild(li);
      });
    }

    totalEl.textContent = money(total);

    if (lines.length === 0) {
      waBtn.classList.add("is-disabled");
      waBtn.setAttribute("aria-disabled", "true");
      waBtn.href = "#";
    } else {
      const msg =
        "¡Hola! Quiero apartar en Golf Range La Marquesa:\n\n" +
        lines.map((l) => `• ${l.text}: ${money(l.sub)}`).join("\n") +
        `\n\n*Total: ${money(total)}*\n\n¿Tienen disponibilidad?`;
      waBtn.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
      waBtn.classList.remove("is-disabled");
      waBtn.setAttribute("aria-disabled", "false");
    }
  }

  rowsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const id = btn.closest(".stepper").dataset.item;
    const delta = btn.dataset.action === "plus" ? 1 : -1;
    qty[id] = Math.max(0, Math.min(MAX_QTY, qty[id] + delta));
    render();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
  render();
})();