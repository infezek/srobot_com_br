export type Projeto = {
  nome: string;
  texto: string;
  href: string;
  acao: string;
  /** Cor do marca-texto do projeto. */
  cor: string;
};

/**
 * Projetos listados abaixo do destaque da página inicial.
 * Para incluir outro, adicione um item: a grade se ajusta sozinha.
 */
export const projetos: Projeto[] = [
  {
    nome: "Tutor Bíblia",
    texto:
      "Para quem estuda a Bíblia. Versículo diário, plano de estudo e chat com IA para tirar dúvidas. Disponível para Android e iOS.",
    href: "/tutorbiblia",
    acao: "Conhecer o Tutor Bíblia",
    cor: "#7FD6FF",
  },
];
