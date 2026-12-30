/**
 * Dados da empresa usados em todo o site.
 * O que ficar vazio não aparece na versão publicada.
 */
export const site = {
  nome: "srobot",
  url: "https://www.srobot.com.br",
  /** Só números, com código do país e DDD. Ex.: "5511999999999" */
  whatsapp: "",
  /** Ex.: "contato@srobot.com.br" */
  email: "srobot404@gmail.com",
  /** Ex.: "00.000.000/0001-00" */
  cnpj: "42.036.330/0001-87",
  /** Canal para pedidos sobre dados pessoais. É o mesmo da política do app. */
  emailPrivacidade: "srobot404@gmail.com",
};

export const linksLegais = [
  { href: "/termos", nome: "Termos de uso" },
  { href: "/privacidade", nome: "Política de privacidade" },
  { href: "/privacidade#cookies", nome: "Cookies" },
];

/** Atualize ao mudar o texto dos termos ou da política. */
export const documentosAtualizadosEm = "29 de dezembro de 2026";

export const temContato = Boolean(site.whatsapp || site.email);

/** Sem contato preenchido, a seção só aparece em `npm run dev`, com um aviso. */
export const mostrarContato =
  temContato || process.env.NODE_ENV === "development";

export function linkWhatsapp(mensagem: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
