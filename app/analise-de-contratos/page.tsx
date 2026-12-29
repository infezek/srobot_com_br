import type { Metadata } from "next";
import { mostrarContato } from "@/lib/site";
import { Ilustracao } from "../_components/Ilustracao";
import { BotoesContato, Cabecalho, Pagina } from "../_components/Pagina";
import lendo from "../_img/robo-lendo.svg";
import s from "../site.module.css";

export const metadata: Metadata = {
  title: "Análise de contratos para advogados | srobot",
  description:
    "Marca as cláusulas de risco no próprio texto do contrato e explica o motivo de cada marcação. A decisão continua sendo do advogado.",
  alternates: { canonical: "/analise-de-contratos" },
};

const pontos = [
  {
    clausula: "Cl. 5ª",
    titulo: "Revisão unilateral do aluguel",
    texto: "Só a locadora pode rever o valor, sem índice nem prazo.",
  },
  {
    clausula: "Cl. 8ª",
    titulo: "Renúncia às benfeitorias",
    texto: "Inclui até obras necessárias. Avalie negociar essa parte.",
  },
  {
    clausula: "Cl. 11ª",
    titulo: "Sócios respondem pela dívida",
    texto: "Sem limite de valor ou de tempo para a responsabilidade.",
  },
];

const buscas = [
  ["Prazos e renovação", "Avisos prévios, renovações automáticas e datas que não podem passar."],
  ["Multas e rescisão", "Percentuais altos e penalidades que valem só para uma das partes."],
  ["Preço e reajuste", "Índice ausente, revisão unilateral e custos fora do valor principal."],
  ["Responsabilidade e garantias", "Solidariedade, fiança e limites de indenização."],
  ["Sigilo e dados pessoais", "Deveres de confidencialidade e pontos ligados à LGPD."],
  ["O que está faltando", "Cláusulas comuns nesse tipo de contrato que não aparecem no texto."],
];

/** Pares [pergunta, resposta]. A seção aparece a partir de duas perguntas. */
const duvidas = [
  [
    "Ela substitui a leitura do advogado?",
    "Não. Ela ajuda a encontrar mais rápido os pontos que merecem leitura cuidadosa. A análise jurídica continua sendo sua.",
  ],
];

const mostrarDuvidas = duvidas.length > 1;

export default function AnaliseDeContratos() {
  return (
    <Pagina>
      <div className={s.faixa}>
        <Cabecalho
          links={[
            { href: "/#projetos", nome: "Todos os projetos" },
            ...(mostrarDuvidas ? [{ href: "#duvidas", nome: "Dúvidas" }] : []),
          ]}
          acao="Pedir demonstração"
        />
        <div className={`${s.largura} ${s.faixaTexto}`}>
          <h1 className={s.h1Grande}>Leia o contrato já sabendo onde parar</h1>
          <div className={s.faixaApoio}>
            <p>
              A análise de contratos marca as cláusulas de risco no próprio
              texto e explica o motivo de cada marcação.
            </p>
            <a href={mostrarContato ? "#contato" : "#exemplo"} className={s.botao}>
              {mostrarContato ? "Pedir demonstração" : "Ver um exemplo"}
            </a>
          </div>
        </div>
      </div>

      <main>
        <section
          id="exemplo"
          aria-label="Exemplo da tela de análise"
          className={`${s.largura} ${s.exemplo}`}
        >
          <div className={`${s.folha} ${s.demoProduto}`}>
            <div className={s.barra}>
              <strong>Contrato de locação comercial.pdf</strong>
              <span>3 pontos de atenção</span>
            </div>
            <div className={s.analise}>
              <div className={s.documento}>
                <p>
                  <strong>Cláusula 3ª.</strong> O prazo da locação é de 60
                  meses, com início na data de assinatura deste instrumento.
                </p>
                <p>
                  <strong>Cláusula 5ª.</strong> O aluguel será pago até o quinto
                  dia útil de cada mês.{" "}
                  <mark>
                    O valor poderá ser revisto a qualquer tempo pela LOCADORA.
                  </mark>
                </p>
                <p>
                  <strong>Cláusula 8ª.</strong>{" "}
                  <mark>
                    As benfeitorias, inclusive as necessárias, não serão
                    indenizadas,
                  </mark>{" "}
                  incorporando-se ao imóvel ao término da locação.
                </p>
                <p>
                  <strong>Cláusula 11ª.</strong>{" "}
                  <mark>
                    Os sócios da LOCATÁRIA respondem solidariamente por todas as
                    obrigações
                  </mark>{" "}
                  assumidas neste contrato.
                </p>
              </div>
              <fieldset className={s.pontos}>
                <legend className={s.soLeitor}>Pontos de atenção</legend>
                {pontos.map((ponto, i) => (
                  <label key={ponto.clausula} className={s.ponto}>
                    <input
                      type="radio"
                      name="ponto"
                      value={i + 1}
                      defaultChecked={i === 0}
                      className={s.radio}
                    />
                    <span className={s.pontoTopo}>
                      <strong>{ponto.titulo}</strong>
                      <span>{ponto.clausula}</span>
                    </span>
                    <span className={s.pontoTexto}>{ponto.texto}</span>
                  </label>
                ))}
              </fieldset>
            </div>
          </div>
          <p className={s.legendaFora}>
            Exemplo ilustrativo. Toque em um ponto para achar o trecho no texto.
          </p>
        </section>

        <section className={`${s.largura} ${s.colunas}`}>
          <div className={s.colunaTitulo}>
            <h2 className={s.h2}>O que ela procura no texto</h2>
            <Ilustracao
              src={lendo}
              alt="Robô da srobot lendo um contrato com trechos marcados"
              className={s.imagemColuna}
            />
          </div>
          <dl className={s.buscas}>
            {buscas.map(([termo, descricao]) => (
              <div key={termo}>
                <dt>{termo}</dt>
                <dd>{descricao}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={s.escura}>
          <div className={`${s.largura} ${s.escuraConteudo}`}>
            <h2 className={s.h2Grande}>
              A ferramenta marca. Quem decide é o advogado.
            </h2>
            <p>
              Cada marcação mostra o trecho original e o motivo, para você
              conferir, discordar ou descartar.
            </p>
          </div>
        </section>

        {mostrarDuvidas && (
          <section id="duvidas" className={`${s.largura} ${s.colunas}`}>
            <div className={s.colunaTitulo}>
              <h2 className={s.h2}>Dúvidas comuns</h2>
            </div>
            <div className={s.duvidas}>
              {duvidas.map(([pergunta, resposta], i) => (
                <details key={pergunta} open={i === 0}>
                  <summary>{pergunta}</summary>
                  <p>{resposta}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {mostrarContato && (
          <section id="contato" className={`${s.largura} ${s.contato}`}>
            <div className={s.contatoCaixa}>
              <div className={s.contatoTexto}>
                <h2 className={s.h2Grande}>
                  Veja a análise em um contrato de exemplo
                </h2>
                <BotoesContato mensagem="Olá! Quero uma demonstração da análise de contratos." />
              </div>
            </div>
          </section>
        )}
      </main>
    </Pagina>
  );
}
