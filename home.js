import { price, brl, cleanName } from "/config.js";
const $ = id => document.getElementById(id);

const nome = $("nome"), nm = $("nm");
nome.addEventListener("input", () => { nome.value = cleanName(nome.value); nm.textContent = nome.value.trim() || "Alice"; });

const now = new Date(), xmas = new Date(now.getFullYear(), 11, 25);
const d = Math.round((xmas - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
if (d >= 0 && d <= 60) $("dias").textContent = d === 0 ? "Hoje é Natal. " : d === 1 ? "Falta 1 dia para o Natal. " : `Faltam ${d} dias para o Natal. `;

const nav = () => $("nav").classList.toggle("on", scrollY > 40);
addEventListener("scroll", nav, { passive: true }); nav();
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches, v = $("v");
if (calm) { v.autoplay = false; v.pause(); }
// O toque recomeça o exemplo do início, agora com som e controles.
$("play").addEventListener("click", () => {
  v.parentElement.classList.add("run");
  v.muted = false; v.loop = false; v.controls = true; v.currentTime = 0;
  v.play().catch(() => {});
});
// As telas de TV e celular só tocam enquanto aparecem.
if (!calm) {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .2 });
  document.querySelectorAll("[data-loop]").forEach(x => io.observe(x));
}

let n = 1;
const draw = () => {
  $("qt").textContent = n; $("val").textContent = brl(price(n));
  $("menos").disabled = n === 1; $("mais").disabled = n === 30;
  $("ir").href = n > 1 ? `/quiz?qtd=${n}` : "/quiz";
};
$("menos").onclick = () => { n--; draw(); }; $("mais").onclick = () => { n++; draw(); }; draw();
