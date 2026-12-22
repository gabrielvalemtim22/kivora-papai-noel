// Número que recebe os pedidos: só dígitos, com 55 + DDD. Ex.: "5511999999999".
// Enquanto estiver vazio, o quiz funciona, mas avisa que os pedidos ainda não abriram.
export const WHATSAPP = "5511945711418";
export const price = n => n <= 1 ? 29.9 : 29.9 + (n - 1) * 10;
export const brl = v => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const cleanName = s => s.replace(/[^\p{L} '-]/gu, "").slice(0, 24);
