import type { Metadata } from "next";
import Link from "next/link";
import { projetos } from "@/lib/projetos";
import { mostrarContato } from "@/lib/site";
import { Ilustracao } from "./_components/Ilustracao";
import { BotoesContato, Cabecalho, Pagina } from "./_components/Pagina";
import contrato from "./_img/contrato.svg";
import acenando from "./_img/robo-acenando.svg";
import espiando from "./_img/robo-espiando.svg";
import programando from "./_img/robo-programando.svg";
import s from "./site.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const clausulas = [
  {
    numero: 4,
    trecho:
      "Renova-se automaticamente por igual período, salvo aviso com 90 dias de antecedência.",
    titulo: "Renovação automática",
    nota: "O prazo de aviso é longo. Vale anotar a data-limite ou negociar 30 dias.",
  },
  {
    numero: 7,
    trecho:
      "Na rescisão antecipada, a CONTRATANTE pagará multa de 50% do valor restante.",
    titulo: "Multa para um lado só",
    nota: "Só a contratante paga, e o percentual é alto. Avalie pedir reciprocidade e redução.",
  },
  {
    numero: 12,
    trecho: "O preço será reajustado anualmente, a critério da CONTRATADA.",
    titulo: "Reajuste sem índice",
    nota: "O texto não define um índice. Considere fixar IPCA ou IGP-M.",
  },
];

const passos = [
  {
    titulo: "Acompanhamos quem faz o trabalho",
    texto:
      "Antes de escrever código, entendemos a rotina e onde o tempo se perde.",
  },
  {
    titulo: "Testamos um protótipo com casos reais",
    texto: "Uma versão simples já mostra o que ajuda e o que atrapalha.",
  },
  {
    titulo: "Colocamos no ar e continuamos por perto",
    texto:
      "O produto melhora com o uso, com ajustes a partir do que os clientes contam.",
  },
];

function Clausula({ item }: { item: (typeof clausulas)[number] }) {
  return (
    <label className={s.clausula}>
      <input
        type="radio"
        name="clausula"
        value={item.numero}
        defaultChecked={item.numero === 7}
        className={s.radio}
      />
      <strong>{item.numero}.</strong> <mark>{item.trecho}</mark>
    </label>
  );
}

export default function Inicio() {
  const [quatro, sete, doze] = clausulas;

  return (
    <Pagina>
      <Cabecalho
        links={[
          { href: "#projetos", nome: "Projetos" },
          { href: "#como", nome: "Como trabalhamos" },
        ]}
        acao="Falar com a gente"
      />

      <main>
        <section className={`${s.largura} ${s.abertura}`}>
          <div className={s.aberturaTexto}>
            <h1 className={s.h1}>Software para o trabalho que toma o seu dia</h1>
            <p className={s.chamada}>
              Criamos ferramentas para públicos específicos. Para advogados, uma
              que lê o contrato e marca as cláusulas que pedem atenção.
            </p>
            <div className={s.botoes}>
              <Link href="/analise-de-contratos" className={s.botao}>
                Conhecer a análise de contratos
              </Link>
              <a href="#projetos" className={s.botaoTexto}>
                Ver todos os projetos
              </a>
            </div>
          </div>

          <div className={s.aberturaDemo}>
            <Ilustracao
              src={espiando}
              alt="Robô da srobot espiando por cima de um contrato, com um marca-texto na mão"
              className={s.espiando}
              prioridade
            />
            <div className={`${s.folha} ${s.demoInicio}`}>
              <fieldset className={s.contrato}>
                <legend className={s.contratoTitulo}>
                  Contrato de prestação de serviços
                </legend>
                <Clausula item={quatro} />
                <Clausula item={sete} />
                <p className={s.clausulaNeutra}>
                  <strong>9.</strong> As partes manterão sigilo sobre as
                  informações trocadas.
                </p>
                <Clausula item={doze} />
              </fieldset>
              <div className={s.notas} aria-live="polite">
                {clausulas.map((item) => (
                  <div key={item.numero} className={s.nota}>
                    <p className={s.notaTitulo}>{item.titulo}</p>
                    <p>{item.nota}</p>
                  </div>
                ))}
              </div>
              <p className={s.legenda}>
                Exemplo ilustrativo. Toque em um trecho marcado.
              </p>
            </div>
          </div>
        </section>

        <section id="projetos" className={s.projetos}>
          <div className={s.largura}>
            <div className={s.projetosTopo}>
              <h2 className={s.h2}>Projetos</h2>
              <p>
                Cada projeto atende um público e tem a sua própria cor de
                marca-texto.
              </p>
            </div>

            <article className={s.destaque}>
              <div className={s.destaqueTexto}>
                <h3>
                  <mark>Análise de contratos</mark>
                </h3>
                <p>
                  Para advogados e escritórios. Envie o contrato, veja as
                  cláusulas de risco marcadas no próprio texto e decida o que
                  negociar.
                </p>
                <Link href="/analise-de-contratos" className={s.botaoClaro}>
                  Ver o projeto
                </Link>
              </div>
              <Ilustracao src={contrato} alt="" className={s.destaqueImagem} />
            </article>

            <div className={s.grade}>
              {projetos.map((projeto) => (
                <article key={projeto.nome} className={s.projeto}>
                  <div className={s.projetoTexto}>
                    <h3>{projeto.nome}</h3>
                    <p>{projeto.texto}</p>
                    <Link href={projeto.href} className={s.botaoTexto}>
                      {projeto.acao}
                    </Link>
                  </div>
                  <svg viewBox="0 0 300 64" className={s.caneta} aria-hidden="true">
                    <path d="M5 18h127v28H5a5 5 0 0 1-5-5V23a5 5 0 0 1 5-5z" fill={projeto.cor} />
                    <path d="M112 24l20-4v24l-20-3z" fill="#17171A" />
                    <path d="M132 14l20-6v48l-20-6z" fill="#8C8E96" />
                    <rect x="152" y="6" width="148" height="52" rx="7" fill={projeto.cor} />
                    <path d="M172 6h11v52h-11z" fill="#17171A" />
                  </svg>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="como" className={`${s.largura} ${s.colunas}`}>
          <div className={s.colunaTitulo}>
            <h2 className={s.h2}>Como um projeto nasce aqui</h2>
            <p className={s.apoio}>
              O mesmo caminho vale para os nossos produtos e para software sob
              encomenda.
            </p>
            <Ilustracao
              src={programando}
              alt="Robô da srobot programando em uma mesa"
              className={s.imagemColuna}
            />
          </div>
          <ol className={s.passos}>
            {passos.map((passo) => (
              <li key={passo.titulo}>
                <div>
                  <h3>{passo.titulo}</h3>
                  <p>{passo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {mostrarContato && (
          <section id="contato" className={`${s.largura} ${s.contato}`}>
            <div className={s.contatoCaixa}>
              <div className={s.contatoTexto}>
                <h2 className={s.h2Grande}>
                  Qual tarefa você faria questão de nunca mais repetir?
                </h2>
                <p>
                  Conte para a gente. Pode virar o próximo projeto, ou um
                  sistema só para a sua empresa.
                </p>
                <BotoesContato mensagem="Olá! Vim pelo site da srobot e quero falar sobre um projeto." />
              </div>
              <Ilustracao
                src={acenando}
                alt="Robô da srobot acenando"
                className={s.contatoImagem}
              />
            </div>
          </section>
        )}
      </main>
    </Pagina>
  );
}
