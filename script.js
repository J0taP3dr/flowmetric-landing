"use strict";
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

/* Navbar com sombra ao rolar */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("sc", scrollY > 8), { passive: true });

/* Revelação ao entrar na tela (somente transform/opacity) */
const io = "IntersectionObserver" in window && new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
$$(".sec h2, .grid3 > article, .vs-card, .res").forEach(el => { el.classList.add("rv"); io ? io.observe(el) : el.classList.add("in"); });

/* Calculadora de ROI */
const AUTO = 0.7, SETUP = 4900, MENSAL = 1490, SEMANAS = 4.33;
const rc = $("#r-c"), rh = $("#r-h"), rv = $("#r-v");
function calcRoi() {
  const c = +rc.value, h = +rh.value, v = +rv.value;
  $("#o-c").textContent = c; $("#o-h").textContent = h + " h"; $("#o-v").textContent = brl.format(v);
  [rc, rh, rv].forEach(r => r.style.setProperty("--p", (r.value - r.min) / (r.max - r.min) * 100 + "%"));
  const horasMes = c * h * SEMANAS * AUTO;
  const liquidoMes = horasMes * v - MENSAL;
  $("#res-h").textContent = Math.round(horasMes).toLocaleString("pt-BR") + " h";
  $("#res-e").textContent = brl.format(Math.max(0, liquidoMes * 12));
  let p = "Não se paga neste cenário";
  if (liquidoMes > 0) {
    const meses = SETUP / liquidoMes;
    p = meses < 1 ? "Cerca de " + Math.max(1, Math.round(meses * 30)) + " dias"
                  : meses.toFixed(1).replace(".", ",") + " meses";
  }
  $("#res-p").textContent = p;
}
[rc, rh, rv].forEach(r => r.addEventListener("input", calcRoi));
calcRoi();

/* Toggle de preços */
$$(".toggle button").forEach(b => b.addEventListener("click", () => {
  const anual = b.dataset.per === "a";
  $$(".toggle button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
  $$("[data-p]").forEach(s => s.textContent = Math.round(s.dataset.p * (anual ? .8 : 1)).toLocaleString("pt-BR"));
  $$(".price small").forEach(s => s.textContent = anual ? "/mês, cobrado anualmente" : "/mês");
}));

/* FAQ: abre um item por vez */
$$(".faq details").forEach(d => d.addEventListener("toggle", () => {
  if (d.open) $$(".faq details").forEach(o => o !== d && (o.open = false));
}));

/* Formulário: máscara, validação em tempo real e envio simulado */
const form = $("#lead"), whats = $("#whats");
const livres = /@(gmail|hotmail|outlook|yahoo|live|icloud|bol|uol|terra)\./i;
const regras = {
  nome: v => v.trim().split(/\s+/).length >= 2 && v.trim().length >= 5 ? "" : "Informe nome e sobrenome.",
  email: v => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Digite um e-mail válido."
           : livres.test(v) ? "Use seu e-mail corporativo, não um e-mail pessoal." : "",
  whatsapp: v => /^\(\d{2}\) 9\d{4}-\d{4}$/.test(v) ? "" : "Use o formato (31) 99999-9999.",
  porte: v => v ? "" : "Selecione o tamanho da empresa."
};
function maskPhone(v) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d ? "(" + d : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
function validar(el) {
  const msg = regras[el.name](el.value), box = el.closest(".f");
  box.classList.toggle("bad", !!msg); box.classList.toggle("good", !msg && !!el.value);
  $(".err", box).textContent = msg; el.setAttribute("aria-invalid", !!msg);
  return !msg;
}
whats.addEventListener("input", () => { whats.value = maskPhone(whats.value); });
$$("input,select", form).forEach(el => {
  el.addEventListener("blur", () => validar(el));
  el.addEventListener("input", () => el.closest(".f").classList.contains("bad") && validar(el));
  el.addEventListener("change", () => validar(el));
});
form.addEventListener("submit", async e => {
  e.preventDefault();
  const campos = $$("input,select", form);
  const ok = campos.map(validar).every(Boolean);
  if (!ok) return campos.find(c => c.getAttribute("aria-invalid") === "true").focus();
  const btn = $("#send"); btn.disabled = true; btn.textContent = "Enviando...";
  const q = new URLSearchParams(location.search);
  const payload = {
    event: "lead_submitted", timestamp: new Date().toISOString(),
    lead: Object.fromEntries(campos.map(c => [c.name, c.value.trim()])),
    utm: { source: q.get("utm_source"), medium: q.get("utm_medium"), campaign: q.get("utm_campaign") },
    roi: { colaboradores: +rc.value, horasSemana: +rh.value, custoHora: +rv.value, horasMes: $("#res-h").textContent }
  };
  /* Em produção: await fetch(WEBHOOK_URL, {method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(payload)}) */
  await new Promise(r => setTimeout(r, 900));
  $("#payload").textContent = JSON.stringify(payload, null, 2);
  $("#modal").showModal();
  form.reset(); $$(".f", form).forEach(f => f.classList.remove("good", "bad"));
  btn.disabled = false; btn.textContent = "Agendar minha demo";
});
$("#m-x").addEventListener("click", () => $("#modal").close());
$("#modal").addEventListener("click", e => e.target.id === "modal" && e.target.close());

/* Mockup "ao vivo": pequena oscilação nos indicadores */
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let ordens = 128;
  setInterval(() => {
    ordens = Math.max(100, ordens + Math.round(Math.random() * 4 - 2));
    $("#kpi2").textContent = ordens;
    $("#kpi1").textContent = (93.6 + Math.random() * 1.4).toFixed(1).replace(".", ",") + "%";
  }, 2500);
}
