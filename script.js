const NOMI = { pdf: "PDF", windows: "Windows", android: "Android" };
const elenco = document.getElementById("elenco");

function crea(tag, testo) {
  const el = document.createElement(tag);
  if (testo) el.textContent = testo;
  return el;
}

function mostra(tipo) {
  elenco.replaceChildren();
  const lista = PRODOTTI.filter(p => tipo === "tutti" || p.tipo === tipo);
  if (!lista.length) elenco.append(crea("p", "Ancora nessun file in questa sezione."));
  for (const p of lista) {
    const art = crea("article"), info = crea("div");
    info.append(
      crea("h2", p.nome),
      crea("p", p.descrizione),
      crea("p", [NOMI[p.tipo], p.peso].filter(Boolean).join(", "))
    );
    const a = crea(p.link ? "a" : "span", p.link ? "Scarica" : "In arrivo");
    if (p.link) { a.className = "scarica"; a.href = p.link; a.setAttribute("download", ""); }
    art.append(info, a);
    elenco.append(art);
  }
}

document.querySelectorAll("nav button").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll("nav button").forEach(x => x.setAttribute("aria-pressed", x === b));
  mostra(b.dataset.tipo);
}));
mostra("tutti");
