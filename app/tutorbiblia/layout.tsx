import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Tutor Bíblia: versículo diário, plano de estudo e chat com IA | srobot",
  description:
    "Leia a Bíblia completa, receba um versículo por dia, siga planos de estudo e tire dúvidas no chat com IA. Aplicativo para Android e iOS.",
  keywords: ["Srobot", "Tutor Bíblia", "Estudo Bíblico", "Aplicativo Bíblia"],
  alternates: { canonical: "/tutorbiblia" },
};

export default function TutorBibliaLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
