import type { ReactNode } from "react";
import { BotoesLoja } from "../_components/BotoesLoja";
import { Foto } from "../_components/Foto";
import { Cabecalho, Pagina } from "../_components/Pagina";
import {
  arca,
  arcaCelular,
  daniel,
  davi,
  jonas,
  marVermelho,
  paes,
  pastor,
} from "../_img/biblia";
import s from "../site.module.css";
import b from "./biblia.module.css";

const recursos = [
  {
    id: "hoje",
    aba: "Hoje",
    titulo: "Versículo diário",
    texto:
      "Uma reflexão rápida todos os dias. Guarde os seus favoritos e compartilhe com quem precisa ouvir.",
  },
  {
    id: "biblia",
    aba: "Bíblia",
    titulo: "Bíblia completa",
    texto: "Escolha o livro, o capítulo e o versículo e leia ali mesmo.",
  },
  {
    id: "plano",
    aba: "Plano",
    titulo: "Plano de estudo",
    texto:
      "Trilhas por tema, por livro ou por duração, com o seu progresso à vista.",
  },
  {
    id: "chat",
    aba: "Chat",
    titulo: "Chat com IA",
    texto:
      "Pergunte sobre uma passagem, um termo ou o contexto histórico e receba uma explicação simples.",
  },
];

/** Trechos da tradução de Almeida em domínio público. */
const telas: Record<string, ReactNode> = {
  hoje: (
    <>
      <p className={b.telaTitulo}>Versículo do dia</p>
      <div className={b.versiculo}>
        <Foto versoes={pastor} sizes="340px" alt="" />
        <blockquote>O Senhor é o meu pastor; nada me faltará.</blockquote>
        <p className={b.referencia}>Salmos 23:1</p>
      </div>
      <p className={b.acoes}>
        <span>Amém</span>
        <span>Salvar</span>
        <span>Compartilhar</span>
      </p>
    </>
  ),
  biblia: (
    <>
      <p className={b.telaTitulo}>Gênesis 1</p>
      <div className={b.leitura}>
        <p>
          <sup>1</sup> No princípio criou Deus os céus e a terra.
        </p>
        <p>
          <sup>2</sup> E a terra era sem forma e vazia; e havia trevas sobre a
          face do abismo; e o Espírito de Deus se movia sobre a face das águas.
        </p>
        <p>
          <sup>3</sup> E disse Deus: Haja luz. E houve luz.
        </p>
      </div>
      <p className={b.acoes}>
        <span>Anterior</span>
        <span>Próximo</span>
      </p>
    </>
  ),
  plano: (
    <>
      <p className={b.telaTitulo}>Plano de 7 dias</p>
      <div className={b.progresso}>
        <p>
          <strong>Seu progresso</strong>
          <span>3 de 7</span>
        </p>
        <div>
          <span />
        </div>
      </div>
      <ol className={b.dias}>
        <li className={b.feito}>Dia 1</li>
        <li className={b.feito}>Dia 2</li>
        <li className={b.feito}>Dia 3</li>
        <li className={b.agora}>Dia 4: ler agora</li>
        <li>Dia 5</li>
        <li>Dia 6</li>
      </ol>
    </>
  ),
  chat: (
    <>
      <p className={b.telaTitulo}>Chat</p>
      <div className={b.conversa}>
        <p className={b.pergunta}>Por que o Salmo 23 chama Deus de pastor?</p>
        <p className={b.resposta}>
          Davi cuidou de ovelhas antes de ser rei (1 Samuel 16:11). O pastor
          guia, alimenta e protege o rebanho. Ele usa essa imagem para falar do
          cuidado de Deus.
        </p>
      </div>
      <p className={b.campo}>Digite sua dúvida...</p>
    </>
  ),
};

const passagens = [
  {
    imagem: marVermelho,
    alt: "Moisés com o cajado entre duas paredes de água, com o povo atravessando atrás dele",
    titulo: "O mar se abre",
    referencia: "Êxodo 14",
    pergunta: "Para onde o povo estava indo?",
  },
  {
    imagem: davi,
    alt: "O jovem Davi, com a funda na mão, encara o gigante Golias",
    titulo: "Davi e Golias",
    referencia: "1 Samuel 17",
    pergunta: "Por que Davi recusou a armadura?",
  },
  {
    imagem: jonas,
    alt: "Jonas de joelhos, orando dentro do grande peixe",
    titulo: "Jonas e o grande peixe",
    referencia: "Jonas 1 e 2",
    pergunta: "Do que Jonas estava fugindo?",
  },
  {
    imagem: daniel,
    alt: "Daniel orando tranquilo entre leões mansos",
    titulo: "Daniel na cova dos leões",
    referencia: "Daniel 6",
    pergunta: "Quem mandou Daniel para lá?",
  },
];

const duvidas = [
  [
    "O aplicativo é gratuito?",
    "Baixar é gratuito. Há compras opcionais dentro do aplicativo.",
  ],
  [
    "A inteligência artificial pode errar?",
    "Pode. Use a resposta como ponto de partida, confira a passagem no texto e converse com quem acompanha a sua caminhada de fé.",
  ],
  [
    "Em quais aparelhos funciona?",
    "Em celulares Android, pela Play Store, e em iPhone e iPad com iOS 15.1 ou mais recente, pela App Store.",
  ],
  [
    "Não achei pelo nome na App Store. É outro aplicativo?",
    "É o mesmo. Na App Store ele aparece como Bible AI - Daily Verse.",
  ],
];

export default function TutorBiblia() {
  return (
    <Pagina>
      <div className={b.ceu}>
        <Cabecalho
          links={[
            { href: "#recursos", nome: "Recursos" },
            { href: "#passagens", nome: "Passagens" },
            { href: "#baixar", nome: "Baixar" },
          ]}
        />
        <div className={`${s.largura} ${b.abertura}`}>
          <div className={b.aberturaTexto}>
            <p className={b.nome}>Tutor Bíblia</p>
            <h1 className={s.h1}>
              Estude a Bíblia com paz, clareza e constância.
            </h1>
            <p className={b.chamada}>
              Versículo diário, plano de estudo e chat com IA para tirar dúvidas
              com explicações simples e organizadas.
            </p>
            <BotoesLoja />
          </div>
        </div>
        <Foto
          versoes={arca}
          celular={arcaCelular}
          sizes="100vw"
          alt="Noé na proa da arca com leões, girafas e elefantes, soltando uma pomba sob o arco-íris"
          className={b.arca}
          prioridade
        />
      </div>

      <main>
        <section id="recursos" className={`${s.largura} ${b.recursos}`}>
          <h2 className={s.h2}>O que você encontra no aplicativo</h2>
          <div className={b.demo}>
            <fieldset className={b.lista}>
              <legend className={s.soLeitor}>Escolha um recurso</legend>
              {recursos.map((recurso, i) => (
                <label key={recurso.id} className={b.recurso}>
                  <input
                    type="radio"
                    name="recurso"
                    value={recurso.id}
                    defaultChecked={i === 0}
                    className={s.radio}
                  />
                  <strong>{recurso.titulo}</strong>
                  <span>{recurso.texto}</span>
                </label>
              ))}
            </fieldset>
            <div>
              <div className={b.celular}>
                {recursos.map((recurso) => (
                  <div key={recurso.id} className={b.tela} data-tela={recurso.id}>
                    {telas[recurso.id]}
                  </div>
                ))}
                <p className={b.abas} aria-hidden="true">
                  {recursos.map((recurso) => (
                    <span key={recurso.id} data-aba={recurso.id}>
                      {recurso.aba}
                    </span>
                  ))}
                </p>
              </div>
              <p className={s.legendaFora}>
                Exemplo ilustrativo. As telas do aplicativo podem ser
                diferentes.
              </p>
            </div>
          </div>
        </section>

        <section id="passagens" className={b.passagens}>
          <div className={s.largura}>
            <div className={s.projetosTopo}>
              <h2 className={s.h2}>Histórias que rendem boas perguntas</h2>
              <p>Leia a passagem e leve a sua dúvida para o chat.</p>
            </div>
            <ul className={b.grade}>
              {passagens.map((passagem) => (
                <li key={passagem.titulo}>
                  <Foto
                    versoes={passagem.imagem}
                    sizes="(max-width: 940px) calc(100vw - 48px), 576px"
                    alt={passagem.alt}
                  />
                  <div>
                    <h3>{passagem.titulo}</h3>
                    <p className={b.referencia}>{passagem.referencia}</p>
                    <p>{passagem.pergunta}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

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

        <section id="baixar" className={`${s.largura} ${s.contato}`}>
          <div className={`${s.contatoCaixa} ${b.baixar}`}>
            <div className={s.contatoTexto}>
              <h2 className={s.h2Grande}>Baixe o Tutor Bíblia</h2>
              <p>
                Disponível para Android e iOS. Está no computador? Abra a loja
                pelo celular.
              </p>
              <BotoesLoja />
            </div>
            <Foto
              versoes={paes}
              sizes="(max-width: 860px) calc(100vw - 48px), 560px"
              alt="Cesto com cinco pães e dois peixes na grama, com a multidão ao fundo"
              className={b.paes}
            />
          </div>
        </section>
      </main>
    </Pagina>
  );
}
