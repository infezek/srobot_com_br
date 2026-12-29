import type { ReactNode } from "react";
import { documentosAtualizadosEm } from "@/lib/site";
import s from "../site.module.css";
import { Cabecalho, Pagina } from "./Pagina";

export function PaginaLegal({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) {
  return (
    <Pagina>
      <Cabecalho links={[{ href: "/#projetos", nome: "Projetos" }]} />
      <main className={`${s.largura} ${s.legal}`}>
        <h1 className={s.h1}>{titulo}</h1>
        <p>Última atualização: {documentosAtualizadosEm}</p>
        {children}
      </main>
    </Pagina>
  );
}
