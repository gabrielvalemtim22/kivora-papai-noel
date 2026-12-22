import { WHATSAPP, price, brl, cleanName } from "/config.js";

const FROM = [["Mamãe","a sua mamãe"],["Papai","o seu papai"],["Mamãe e papai","a mamãe e o papai",1],["Vovó","a sua vovó"],["Vovô","o seu vovô"],["Vovó e vovô","a vovó e o vovô",1],["Madrinha","a sua madrinha"],["Padrinho","o seu padrinho"],["Titia","a sua titia"],["Titio","o seu titio"],["Bisavó","a sua bisavó"],["Bisavô","o seu bisavô"],["A família toda","a sua família toda"]];
const FROM_ADULT = [["Meu amor","o seu amor"],["Filhos","os seus filhos",1],["Netos","os seus netos",1],["Mãe","a sua mãe"],["Pai","o seu pai"],["Irmãos","os seus irmãos",1],["Amigos","os seus amigos",1],["A família toda","a sua família toda"]];
const PROUD = {
  kid: ["Aprendeu a ler","Escreve o próprio nome","Anda de bicicleta","Aprendeu a nadar","Deu tchau para a chupeta","Deu tchau para a fralda","Dorme na própria caminha","Fez amigos novos","Se esforçou na escola","Ajudou em casa","Dividiu os brinquedos","Recebeu o bebê da família","Passou de ano","Ganhou uma medalha","Fez todo mundo sorrir"],
  big: ["Se esforçou nos estudos","Passou de ano","Começou um trabalho novo","Superou um ano difícil","Cuidou da família","Realizou um sonho","Cuidou da própria saúde","Aprendeu algo novo","Fez todo mundo sorrir"]
};
// no plural, para irmãos e grupos
const PROUD_PL = ["Aprenderam coisas novas","Se esforçaram na escola","Ajudaram em casa","Dividiram os brinquedos","Fizeram amigos novos","Cuidaram um do outro","Passaram de ano","Fizeram todo mundo sorrir"];
const DEAL = {
  kid: ["escovar os dentes todo dia","guardar os brinquedos depois de brincar","obedecer a mamãe e o papai","dormir na hora certa","comer frutas e verduras","tomar banho sem reclamar","ajudar em casa","pedir por favor e agradecer","fazer a lição de casa com capricho","dividir os brinquedos","usar menos o celular e o tablet","ler um livrinho antes de dormir","falar sempre a verdade"],
  big: ["descansar mais","rir mais","usar menos o celular","visitar mais a família","cuidar da saúde","tirar um sonho do papel","ajudar em casa","falar sempre a verdade"]
};
const GROUP = ["Queridos netinhos","Queridos filhos","Queridos sobrinhos","Queridas crianças","Queridos afilhados"];

const a = { nomes: [""], whats: "" };
let at = 0;
const q = new URLSearchParams(location.search), pre = cleanName(q.get("nome") || "").trim();
const qtd = Math.min(30, parseInt(q.get("qtd"), 10) || 0);
if (qtd > 1) { a.pub = "grupo"; setQtd(qtd); at = 2; }

function setQtd(n) { a.qtd = n; a.grupo = undefined; a.nomes = n > 3 ? [] : Array.from({ length: n }, (_, i) => a.nomes[i] || (i ? "" : pre)); }
const group = () => a.pub === "grupo", adult = () => a.pub === "adulto" || a.pub === "adolescente";
const steps = () => ["pub", ...(group() ? ["qtd", a.qtd > 3 ? "grupo" : "nomes"] : ["nomes", "idade"]), "de", "tchau", "orgulho", "trato", "whats", "fim"];
const who = () => { if (a.grupo) return low(a.grupo); const n = a.nomes.map(s => s.trim()).filter(Boolean); return n.length > 1 ? n.slice(0, -1).join(", ") + " e " + n.at(-1) : n[0] || ""; };
const cap = s => s[0].toUpperCase() + s.slice(1), low = s => s[0].toLowerCase() + s.slice(1);
const hug = s => s.replace(/(^| e )(as|os|a|o) /g, (_, p, w) => p + "n" + w + " ");
const total = () => price(group() ? a.qtd : 1);

const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const next = () => { at++; render(true); };
function options(list, pick, cls = "") {
  return el("div", { className: "opts " + cls }, ...list.map(o => {
    const b = el("button", { className: "opt" + (o.sel ? " sel" : ""), type: "button", onclick: () => { pick(o.v); next(); } }, String(o.t));
    if (o.s) b.append(el("small", {}, o.s));
    return b;
  }));
}
const simple = (list, key, cls) => options(list.map(t => ({ t: cap(t), v: t, sel: a[key] === t })), v => a[key] = v, cls);
const go = () => el("button", { className: "btn", style: "margin-top:12px" }, "Continuar");
function form(inputs, valid) {
  const b = go(), f = el("form", { onsubmit: e => { e.preventDefault(); if (valid()) next(); } }, ...inputs, b);
  const chk = () => { b.disabled = !valid(); letter(); };
  f.addEventListener("input", chk); chk(); return f;
}

const views = {
  pub: () => ["Para quem é o vídeo?", "O Papai Noel fala o nome no começo e no fim.", options([["crianca","Uma criança"],["grupo","Irmãos, primos ou um grupo"],["adolescente","Um adolescente"],["adulto","Um adulto"]].map(([v, t]) => ({ v, t, sel: a.pub === v })), v => {
    if (v !== a.pub) { a.de = a.orgulho = a.trato = a.idade = a.grupo = undefined; a.nomes = [a.nomes[0] || pre]; a.qtd = undefined; }
    a.pub = v; if (v === "grupo" && !a.qtd) setQtd(2);
  })],
  qtd: () => {
    const inp = el("input", { className: "field", type: "number", min: 4, max: 30, value: a.qtd > 3 ? a.qtd : 4, id: "qn" });
    const ok = () => Number.isInteger(+inp.value) && +inp.value >= 4 && +inp.value <= 30;
    const more = form([el("label", { className: "lab", htmlFor: "qn", style: "margin-top:28px" }, "Mais de 3? Diga quantas (até 30)"), inp], ok);
    more.onsubmit = e => { e.preventDefault(); if (ok()) { setQtd(+inp.value); next(); } };
    return ["Quantas crianças?", "O Papai Noel fala com todas juntas, em um vídeo só.", options([2, 3].map(n => ({ v: n, t: `${n} crianças`, s: `${brl(price(n))}. Ele fala cada nome.`, sel: a.qtd === n })), setQtd), more];
  },
  nomes: () => [a.nomes.length > 1 ? "Quais são os nomes?" : "Qual é o nome?", "Escreva como a pessoa é chamada em casa.", form(a.nomes.map((n, i) => el("input", {
    className: "field", value: n, maxLength: 24, autocomplete: "off", placeholder: a.nomes.length > 1 ? `Nome da ${i + 1}ª criança` : "Nome", ariaLabel: a.nomes.length > 1 ? `Nome da ${i + 1}ª criança` : "Nome",
    oninput: e => { a.nomes[i] = e.target.value = cleanName(e.target.value); }
  })), () => a.nomes.every(n => n.trim().length > 1))],
  grupo: () => ["Como ele chama a turma?", "Um nome carinhoso para o grupo todo.", simple(GROUP, "grupo")],
  idade: () => {
    if (a.pub === "adulto") {
      const inp = el("input", { className: "field", type: "number", min: 18, max: 105, value: a.idade ?? "", inputMode: "numeric", placeholder: "Idade", ariaLabel: "Idade", oninput: e => a.idade = e.target.value === "" ? undefined : +e.target.value });
      return [`Quantos anos ${who()} tem?`, "De 18 a 105.", form([inp], () => Number.isInteger(a.idade) && a.idade > 17 && a.idade < 106)];
    }
    const [lo, hi] = a.pub === "adolescente" ? [13, 17] : [0, 12];
    return [`Quantos anos ${who()} tem?`, "Conte a idade que vai ter neste Natal.", options(Array.from({ length: hi - lo + 1 }, (_, i) => ({ v: lo + i, t: lo + i || "<1", sel: a.idade === lo + i })), v => a.idade = v, "ages")];
  },
  de: () => ["Quem está mandando?", `O Papai Noel conta que essa pessoa escreveu para ele sobre ${who()}.`, options((a.pub === "adulto" ? FROM_ADULT : FROM).map(f => ({ v: f, t: f[0], sel: a.de?.[0] === f[0] })), v => a.de = v, "c2")],
  tchau: () => ["Como ele se despede?", "Escolha o tom do final.", options([{ v: "abraco", t: "Com um abraço", s: "Para quem vai estar junto no Natal.", sel: a.tchau === "abraco" }, { v: "longe", t: "Mesmo de longe", s: "Para quem não vai conseguir estar perto.", sel: a.tchau === "longe" }], v => a.tchau = v)],
  orgulho: () => ["Qual foi o maior orgulho do ano?", "Ele vai elogiar no vídeo.", simple(group() ? PROUD_PL : PROUD[adult() ? "big" : "kid"], "orgulho", "c2")],
  trato: () => ["Que combinado ele faz?", "“No ano que vem…”", simple(DEAL[adult() ? "big" : "kid"], "trato", "c2")],
  whats: () => ["Qual é o seu WhatsApp?", "É para onde vai o vídeo pronto.", form([el("input", { className: "field", type: "tel", autocomplete: "tel-national", placeholder: "(11) 90000-0000", ariaLabel: "WhatsApp com DDD", value: a.whats, oninput: e => { a.whats = e.target.value = phone(e.target.value); } })], () => a.whats.replace(/\D/g, "").length === 11)],
  fim: () => {
    const sum = el("div", { className: "sum" }, el("span", {}, group() ? `${a.qtd} crianças, um vídeo` : "Uma pessoa, um vídeo"), el("b", {}, brl(total())));
    const copy = el("button", { className: "btn" + (WHATSAPP ? " ghost" : ""), type: "button", onclick: async () => {
      try { await navigator.clipboard.writeText(order()); copy.textContent = "Pedido copiado"; } catch { copy.textContent = "Não foi possível copiar"; }
    } }, "Copiar pedido");
    const act = el("div", { style: "display:flex;flex-wrap:wrap;gap:12px" });
    if (WHATSAPP) act.append(el("a", { className: "btn", target: "_blank", rel: "noopener", href: `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(order())}` }, "Enviar pedido no WhatsApp"));
    act.append(copy);
    return ["A mensagem está pronta.", "Leia tudo como o Papai Noel vai falar. Para mudar algo, é só voltar.", sum, act, el("p", { className: "note" }, WHATSAPP ? "O pagamento, por Pix ou cartão, é combinado na conversa." : "Os pedidos pelo site ainda não abriram. Nada foi enviado nem cobrado.")];
  }
};
const phone = s => { const d = s.replace(/\D/g, "").slice(0, 11); return d.length < 3 ? d && "(" + d : `(${d.slice(0, 2)}) ${d.length < 8 ? d.slice(2) : d.slice(2, 7) + "-" + d.slice(7)}`; };

// Cada linha é uma lista de trechos; {m} marca o que a pessoa escolheu.
function lines() {
  const g = group(), vc = g ? "vocês" : "você", de = a.de?.[1], m = x => ({ m: x }), L = [];
  L.push([!!who(), "Ho, ho, ho! Olá, ", m(who() || "___"), "!"]);
  if (!g) L.push([a.idade !== undefined, ...(a.idade === 0 ? ["Você ainda nem fez ", m("um aninho"), "!"] : ["Você já está com ", m(a.idade === undefined ? "___" : a.idade === 1 ? "1 ano" : a.idade + " anos"), a.pub === "adulto" ? "! E eu me lembro de cada Natal." : "! Como você cresceu!"])]);
  L.push([!!de, m(de ? cap(de) : "___"), a.de?.[2] ? ` me escreveram contando tudo sobre ${vc}.` : ` me escreveu contando tudo sobre ${vc}.`]);
  L.push([!!a.orgulho, `Eu fiquei sabendo que ${vc} `, m(a.orgulho ? low(a.orgulho) : "___"), ". Que orgulho!"]);
  L.push([!!a.trato, g ? "No ano que vem, vocês vão " : "No ano que vem, você vai ", m(a.trato || "___"), ". Combinado?"]);
  const end = !a.tchau || !de ? ["___"] : a.tchau === "abraco" ? ["Dê um abraço bem apertado ", m(hug(de)), "."] : ["Mesmo de longe, ", m(de), a.de[2] ? ` amam ${vc} muito.` : ` ama ${vc} muito.`];
  L.push([!!(a.tchau && de), ...end, " Feliz Natal, ", m(who() || "___"), "!"]);
  return L;
}
const flat = l => l.slice(1).map(x => x.m ?? x).join("");
// Chega pronto para copiar: dados em cima, fala em texto corrido embaixo.
const order = () => {
  const idade = group() ? `${a.qtd} crianças` : a.idade === 0 ? "menos de 1 ano" : a.idade === 1 ? "1 ano" : `${a.idade} anos`;
  return ["*NOVO PEDIDO KIVORA*", `Para: ${who()} (${idade})`, `De: ${a.de[0]}`, `Valor: ${brl(total()).replace(/\s/g, " ")}`, `Entregar em: ${a.whats}`, "", "*FALA DO PAPAI NOEL*", lines().map(flat).join(" ")].join("\n");
};
function letter() {
  document.getElementById("letter").replaceChildren(...lines().map(l => el("p", { className: l[0] ? "ok" : "" }, ...l.slice(1).map(x => x.m ? el(l[0] ? "mark" : "span", {}, x.m) : x))));
}
function render(focus) {
  const s = steps(), p = at / (s.length - 1), [t, h, ...body] = views[s[at]]();
  const h1 = el("h1", { tabIndex: -1 }, t);
  document.getElementById("step").replaceChildren(h1, el("p", { className: "hint" }, h), ...body);
  const bar = document.getElementById("bar"); bar.firstElementChild.style.transform = `scaleX(${p})`; bar.setAttribute("aria-valuenow", Math.round(p * 100));
  letter();
  if (focus) { scrollTo(0, 0); (document.querySelector("#step form .field") && s[at] !== "qtd" ? document.querySelector("#step .field") : h1).focus({ preventScroll: true }); }
}
document.getElementById("back").onclick = () => { if (at) { at--; render(true); } else location.href = "/"; };
render();
