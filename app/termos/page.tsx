import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { PaginaLegal } from "../_components/PaginaLegal";

export const metadata: Metadata = {
  title: "Termos de uso | srobot",
  description: "Regras para usar o site da srobot.",
  alternates: { canonical: "/termos" },
};

export default function Termos() {
  return (
    <PaginaLegal titulo="Termos de uso">
      <h2>A que estes termos se aplicam</h2>
      <p>
        Estes termos valem para o uso do site {site.url.replace("https://", "")}
        , mantido pela {site.nome}
        {site.cnpj && ` (CNPJ ${site.cnpj})`}. Ao navegar por ele, você concorda com o que
        está escrito aqui.
      </p>
      <p>
        Os produtos podem ter termos próprios. Os do aplicativo Tutor Bíblia
        ficam dentro do próprio aplicativo, na área de perfil.
      </p>

      <h2>O que o site oferece</h2>
      <p>
        O site apresenta os projetos da {site.nome}. As telas de análise de
        contratos mostradas aqui são exemplos ilustrativos, com textos
        fictícios. As informações podem mudar e não são uma proposta comercial.
      </p>

      <h2>Análise de contratos não é consultoria jurídica</h2>
      <p>
        A ferramenta ajuda a localizar trechos que merecem atenção. Ela pode
        errar ou deixar passar pontos importantes, e não substitui a análise de
        um advogado. O conteúdo deste site também não é aconselhamento jurídico.
      </p>

      <h2>Uso permitido</h2>
      <p>Ao usar o site, você não pode:</p>
      <ul>
        <li>violar a lei ou direitos de outras pessoas;</li>
        <li>tentar invadir, sobrecarregar ou prejudicar o funcionamento dele;</li>
        <li>se passar pela {site.nome} ou sugerir um vínculo que não existe.</li>
      </ul>

      <h2>Direitos autorais e marcas</h2>
      <p>
        Os textos, as ilustrações, a marca e o código do site pertencem à{" "}
        {site.nome} ou a quem os licenciou. Você pode compartilhar links e citar
        trechos com indicação da fonte. Outros usos dependem de autorização,
        salvo quando a lei permitir.
      </p>

      <h2>Links para outros sites</h2>
      <p>
        O site leva a páginas de terceiros, como a Play Store e a App Store.
        Elas seguem regras próprias, que a {site.nome} não controla.
      </p>

      <h2>Disponibilidade e responsabilidade</h2>
      <p>
        Buscamos manter o site correto e no ar, mas ele pode ter erros ou ficar
        indisponível. Nada nestes termos limita direitos que a lei garante a
        você, inclusive os do Código de Defesa do Consumidor.
      </p>

      <h2>Privacidade</h2>
      <p>
        A <Link href="/privacidade">política de privacidade</Link> explica quais
        dados são tratados quando você visita o site.
      </p>

      <h2>Mudanças e lei aplicável</h2>
      <p>
        Podemos atualizar estes termos. A versão em vigor é sempre a desta
        página, com a data no topo. Eles seguem as leis do Brasil.
      </p>

      <h2>Contato</h2>
      <p>
        Dúvidas sobre estes termos:{" "}
        <a href={`mailto:${site.emailPrivacidade}`}>{site.emailPrivacidade}</a>.
      </p>
    </PaginaLegal>
  );
}
