import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PaginaLegal } from "../_components/PaginaLegal";
import { PreferenciaAnalise } from "../_components/PreferenciaAnalise";

export const metadata: Metadata = {
  title: "Política de privacidade | srobot",
  description:
    "Quais dados o site da srobot trata, para quê, e como exercer os seus direitos.",
  alternates: { canonical: "/privacidade" },
};

export default function Privacidade() {
  return (
    <PaginaLegal titulo="Política de privacidade">
      <h2>A que esta política se aplica</h2>
      <p>
        Esta política trata do site {site.url.replace("https://", "")}. A{" "}
        {site.nome}
        {site.cnpj && ` (CNPJ ${site.cnpj})`} é a controladora dos dados descritos aqui, nos termos da Lei
        Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).
      </p>
      <p>
        O aplicativo Tutor Bíblia tem uma política própria, disponível dentro do
        aplicativo, na área de perfil.
      </p>

      <h2>Quais dados tratamos</h2>
      <p>O site não tem cadastro, formulário nem envio de arquivos.</p>
      <ul>
        <li>
          <strong>Dados de navegação:</strong> páginas visitadas, origem do
          acesso, tipo de aparelho e navegador, e localização aproximada.
        </li>
        <li>
          <strong>Dados técnicos:</strong> endereço IP e registros de acesso,
          recebidos pela hospedagem para entregar as páginas e proteger o site.
        </li>
        <li>
          <strong>Dados de contato:</strong> o que você decidir nos contar se
          nos escrever.
        </li>
      </ul>

      <h2>Para que usamos</h2>
      <ul>
        <li>
          Entender como o site é usado e melhorá-lo, manter o site no ar e
          protegê-lo, com base no legítimo interesse.
        </li>
        <li>
          Responder a quem nos escreve, a pedido da própria pessoa.
        </li>
        <li>Cumprir obrigações legais, quando houver.</li>
      </ul>
      <p>Não vendemos dados pessoais.</p>

      <h2 id="cookies">Cookies e medição de acesso</h2>
      <ul>
        <li>
          <strong>Google Analytics:</strong> usa cookies com nomes que começam
          por <code>_ga</code>, com duração padrão de até dois anos, para
          distinguir visitantes e contar visitas.
        </li>
        <li>
          <strong>Vercel Analytics:</strong> conta visitas sem usar cookies.
        </li>
      </ul>
      <p>
        Você pode desativar o Google Analytics abaixo. A escolha fica guardada
        neste navegador. Os cookies que já existirem podem ser apagados nas
        configurações dele.
      </p>
      <PreferenciaAnalise />

      <h2>Com quem os dados são compartilhados</h2>
      <p>
        Com o Google e a Vercel, que prestam os serviços descritos acima, e com
        autoridades, quando a lei exigir. Essas empresas podem tratar dados fora
        do Brasil, inclusive nos Estados Unidos.
      </p>

      <h2>Por quanto tempo guardamos</h2>
      <p>
        Os dados de medição seguem os prazos configurados nesses serviços. As
        mensagens ficam guardadas enquanto forem necessárias para o atendimento
        ou para cumprir a lei.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Pela LGPD, você pode pedir confirmação do tratamento, acesso, correção,
        exclusão, portabilidade e informações sobre compartilhamento, além de se
        opor ao tratamento. Também pode reclamar à Autoridade Nacional de
        Proteção de Dados (ANPD).
      </p>
      <p>
        Para fazer um pedido, escreva para{" "}
        <a href={`mailto:${site.emailPrivacidade}`}>{site.emailPrivacidade}</a>.
        Podemos pedir informações para confirmar a sua identidade.
      </p>

      <h2>Mudanças nesta política</h2>
      <p>
        Se a política mudar, a nova versão será publicada nesta página, com a
        data no topo.
      </p>
    </PaginaLegal>
  );
}
