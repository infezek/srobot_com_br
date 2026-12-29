import Link from "next/link";
import type { ReactNode } from "react";
import { projetos } from "@/lib/projetos";
import {
  linksLegais,
  linkWhatsapp,
  mostrarContato,
  site,
  temContato,
} from "@/lib/site";
import { texto, titulo } from "../fontes";
import s from "../site.module.css";
import { GoogleAnalytics } from "./GoogleAnalytics";

export function Pagina({ children }: { children: ReactNode }) {
  return (
    <div id="topo" className={`${titulo.variable} ${texto.variable} ${s.pagina}`}>
      {children}
      <footer className={`${s.largura} ${s.rodape}`}>
        <nav aria-label="Rodapé" className={s.rodapeLinks}>
          <ul>
            <li>
              <Link href="/analise-de-contratos">Análise de contratos</Link>
            </li>
            {projetos.map((projeto) => (
              <li key={projeto.href}>
                <Link href={projeto.href}>{projeto.nome}</Link>
              </li>
            ))}
          </ul>
          <ul>
            {linksLegais.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.nome}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={s.rodapeBase}>
          <span>
            © {new Date().getFullYear()} {site.nome}. Todos os direitos
            reservados.
            {site.cnpj && ` CNPJ ${site.cnpj}`}
          </span>
          {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
        </div>
      </footer>
      <GoogleAnalytics />
    </div>
  );
}

export function Cabecalho({
  links,
  acao,
}: {
  links: { href: string; nome: string }[];
  /** Leva à seção #contato. Omita em páginas que não têm essa seção. */
  acao?: string;
}) {
  return (
    <header className={`${s.largura} ${s.cabecalho}`}>
      <Link href="/" className={s.marca}>
        <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
          <path d="M19 10V5" stroke="#17171A" strokeWidth="2.6" />
          <circle cx="19" cy="4" r="2.8" fill="#17171A" />
          <rect x="3" y="10" width="32" height="25" rx="8" className={s.marcaRosto} stroke="#17171A" strokeWidth="2.6" />
          <rect x="8.5" y="16" width="21" height="12" rx="6" fill="#17171A" />
          <circle cx="14.5" cy="22" r="2.3" fill="#fff" />
          <circle cx="23.5" cy="22" r="2.3" fill="#fff" />
        </svg>
        {site.nome}
      </Link>
      <nav aria-label="Principal" className={s.menu}>
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.nome}
          </Link>
        ))}
        {mostrarContato && acao && (
          <a href="#contato" className={s.menuAcao}>
            {acao}
          </a>
        )}
      </nav>
    </header>
  );
}

export function BotoesContato({ mensagem }: { mensagem: string }) {
  if (!temContato) {
    return (
      <p className={s.avisoDev}>
        Só em desenvolvimento: preencha whatsapp ou email em lib/site.ts para
        publicar esta seção.
      </p>
    );
  }
  return (
    <div className={s.botoes}>
      {site.whatsapp && (
        <a href={linkWhatsapp(mensagem)} className={s.botao}>
          Chamar no WhatsApp
        </a>
      )}
      {site.email && (
        <a href={`mailto:${site.email}`} className={s.botaoContorno}>
          Enviar um e-mail
        </a>
      )}
    </div>
  );
}
